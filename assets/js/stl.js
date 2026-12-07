/* ===== Калькулятор STL: парсинг геометрії + розрахунок ціни ===== */

let STL_GEO = null;   // { volumeCm3, bbox:{x,y,z}, grams, hours }
let STL_NAME = '';

function fmtTime(h) {
  const H = Math.floor(h);
  const M = Math.round((h - H) * 60);
  if (H && M) return `${H} год ${M} хв`;
  if (H) return `${H} год`;
  return `${Math.max(1, M)} хв`;
}

function parseBinarySTL(dv, n) {
  let vol = 0;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50 + 12;
    const ax = dv.getFloat32(o, true), ay = dv.getFloat32(o + 4, true), az = dv.getFloat32(o + 8, true);
    const bx = dv.getFloat32(o + 12, true), by = dv.getFloat32(o + 16, true), bz = dv.getFloat32(o + 20, true);
    const cx = dv.getFloat32(o + 24, true), cy = dv.getFloat32(o + 28, true), cz = dv.getFloat32(o + 32, true);

    vol += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6;

    for (const [x, y, z] of [[ax, ay, az], [bx, by, bz], [cx, cy, cz]]) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }
  }
  return {
    volumeMm3: Math.abs(vol),
    bbox: { x: maxX - minX, y: maxY - minY, z: maxZ - minZ },
    triangles: n,
  };
}

function parseAsciiSTL(text) {
  const re = /vertex\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g;
  const v = [];
  let m;
  while ((m = re.exec(text))) v.push([+m[1], +m[2], +m[3]]);
  return geometryFromTriangles(v);
}

function parseOBJ(text) {
  const verts = [];
  const tris = [];
  for (const line of text.split('\n')) {
    const t = line.trim();
    if (t.startsWith('v ')) {
      const p = t.split(/\s+/);
      verts.push([+p[1], +p[2], +p[3]]);
    } else if (t.startsWith('f ')) {
      const idx = t.split(/\s+/).slice(1).map(s => parseInt(s.split('/')[0], 10) - 1);
      for (let i = 1; i < idx.length - 1; i++) {
        tris.push(verts[idx[0]], verts[idx[i]], verts[idx[i + 1]]);
      }
    }
  }
  return geometryFromTriangles(tris);
}

function geometryFromTriangles(v) {
  let vol = 0;
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i + 2 < v.length; i += 3) {
    const [ax, ay, az] = v[i], [bx, by, bz] = v[i + 1], [cx, cy, cz] = v[i + 2];
    vol += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6;
    for (const [x, y, z] of [v[i], v[i + 1], v[i + 2]]) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
      if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
    }
  }
  return {
    volumeMm3: Math.abs(vol),
    bbox: { x: maxX - minX, y: maxY - minY, z: maxZ - minZ },
    triangles: Math.floor(v.length / 3),
  };
}

function parseModel(buffer, fileName) {
  const ext = (fileName.split('.').pop() || '').toLowerCase();
  const dv = new DataView(buffer);

  if (ext === 'obj') {
    return parseOBJ(new TextDecoder().decode(buffer));
  }

  if (ext === 'stl' || ext === '') {
    if (buffer.byteLength >= 84) {
      const n = dv.getUint32(80, true);
      if (n > 0 && 84 + n * 50 === buffer.byteLength) return parseBinarySTL(dv, n);
    }
    const txt = new TextDecoder().decode(buffer);
    if (/vertex\s/i.test(txt)) return parseAsciiSTL(txt);
    if (buffer.byteLength >= 84) {
      const n = dv.getUint32(80, true);
      if (n > 0 && 84 + n * 50 <= buffer.byteLength) return parseBinarySTL(dv, n);
    }
  }
  throw new Error('Не вдалося прочитати файл. Підтримуються .STL та .OBJ');
}

function calcPrice(geo, material, infill) {
  const density = SHOP.density[material] || 1.24;
  const ratio = 0.30 + 0.70 * infill;           // стінки + заповнення
  const grams = Math.max(1, geo.volumeCm3 * density * ratio);
  const hours = Math.max(0.4, grams / 18);      // середня продуктивність A1

  const plastic = grams * (SHOP.plasticPricePerKg / 1000) * SHOP.wasteFactor;
  const machine = hours * SHOP.machinePerHour;
  const extras = SHOP.packaging + SHOP.labor;

  let price = plastic * SHOP.markup + machine + extras;
  price = Math.max(price, SHOP.minOrder);
  price = Math.ceil(price / 10) * 10;

  return { grams, hours, plastic, machine, extras, price, density, ratio };
}

function initStl() {
  const dz = document.getElementById('dropzone');
  if (!dz) return;

  const input = document.getElementById('fileInput');
  const fileInfo = document.getElementById('fileInfo');
  const fiName = document.getElementById('fiName');
  const fiSub = document.getElementById('fiSub');
  const fiRemove = document.getElementById('fiRemove');
  const empty = document.getElementById('calcEmpty');
  const results = document.getElementById('calcResults');
  const materialSel = document.getElementById('materialSelect');
  const infillSel = document.getElementById('infillSelect');
  const addBtn = document.getElementById('addStlBtn');

  let geo = null;

  function render() {
    if (!geo) return;
    const material = materialSel.value;
    const infill = parseFloat(infillSel.value);
    const r = calcPrice(geo, material, infill);

    document.getElementById('rVolume').textContent = `${geo.volumeCm3.toFixed(1)} см³`;
    document.getElementById('rSize').textContent =
      `${geo.bbox.x.toFixed(0)} × ${geo.bbox.y.toFixed(0)} × ${geo.bbox.z.toFixed(0)} мм`;
    document.getElementById('rWeight').textContent = `${Math.round(r.grams)} г`;
    document.getElementById('rTime').textContent = fmtTime(r.hours);
    document.getElementById('rPlastic').textContent = money(r.plastic * SHOP.markup);
    document.getElementById('rMachine').textContent = money(r.machine + r.extras);
    document.getElementById('rPrice').textContent = money(r.price);

    const maxDim = Math.max(geo.bbox.x, geo.bbox.y, geo.bbox.z);
    document.getElementById('rMeter').style.width = Math.min(100, (maxDim / SHOP.buildVolume.x) * 100) + '%';

    const notice = document.getElementById('rNotice');
    const bv = SHOP.buildVolume;
    const tooBig = geo.bbox.x > bv.x || geo.bbox.y > bv.y || geo.bbox.z > bv.z;
    if (tooBig) {
      notice.className = 'calc-notice warn';
      notice.textContent = 'Модель більша за робочу зону 256 мм. Напишіть нам — розділимо на частини або підберемо інший спосіб.';
      addBtn.disabled = true;
    } else {
      notice.className = 'calc-notice ok';
      notice.textContent = 'Модель влазить у Bambu Lab A1 ✓ Готовність 1–2 дні.';
      addBtn.disabled = false;
    }
    addBtn.dataset.price = r.price;
    addBtn.dataset.grams = Math.round(r.grams);
    addBtn.dataset.hours = r.hours.toFixed(2);
  }

  function load(file) {
    if (!file) return;
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!['stl', 'obj', '3mf'].includes(ext)) { toast('Потрібен файл .STL або .OBJ'); return; }
    if (ext === '3mf') { toast('3MF поки не підтримується — надішліть STL'); return; }
    if (file.size > 100 * 1024 * 1024) { toast('Файл більший за 100 МБ'); return; }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = parseModel(reader.result, file.name);
        if (!isFinite(parsed.volumeMm3) || parsed.volumeMm3 <= 0 || !isFinite(parsed.bbox.x)) {
          throw new Error('Порожня або пошкоджена модель');
        }
        STL_NAME = file.name;
        geo = {
          volumeCm3: parsed.volumeMm3 / 1000,
          bbox: parsed.bbox,
          triangles: parsed.triangles,
        };
        STL_GEO = geo;

        fiName.textContent = file.name;
        const sizeStr = file.size < 1024 * 1024
          ? `${Math.max(1, Math.round(file.size / 1024))} КБ`
          : `${(file.size / 1024 / 1024).toFixed(2)} МБ`;
        fiSub.textContent = `${sizeStr} · ${parsed.triangles.toLocaleString('uk-UA')} трикутників`;
        fileInfo.classList.remove('hidden');
        dz.classList.add('hidden');
        empty.classList.add('hidden');
        results.classList.remove('hidden');
        render();
      } catch (err) {
        toast(err.message || 'Не вдалося прочитати модель');
      }
    };
    reader.readAsArrayBuffer(file);
  }

  dz.addEventListener('click', () => input.click());
  input.addEventListener('change', () => load(input.files[0]));

  ['dragenter', 'dragover'].forEach(ev => dz.addEventListener(ev, (e) => {
    e.preventDefault(); dz.classList.add('drag');
  }));
  ['dragleave', 'drop'].forEach(ev => dz.addEventListener(ev, (e) => {
    e.preventDefault(); dz.classList.remove('drag');
  }));
  dz.addEventListener('drop', (e) => {
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    load(f);
  });

  fiRemove.addEventListener('click', () => {
    geo = null; STL_GEO = null; STL_NAME = '';
    input.value = '';
    fileInfo.classList.add('hidden');
    dz.classList.remove('hidden');
    results.classList.add('hidden');
    empty.classList.remove('hidden');
    addBtn.disabled = true;
  });

  materialSel.addEventListener('change', render);
  infillSel.addEventListener('change', render);

  addBtn.addEventListener('click', () => {
    if (!geo) return;
    const price = +addBtn.dataset.price;
    const grams = +addBtn.dataset.grams;
    const hours = +addBtn.dataset.hours;
    const p = {
      id: 'custom-' + Date.now(),
      title: 'Друк за STL: ' + (STL_NAME || 'модель'),
      cat: 'korysne',
      price,
      weight: grams,
      time: hours,
      size: `${geo.bbox.x.toFixed(0)} × ${geo.bbox.y.toFixed(0)} × ${geo.bbox.z.toFixed(0)} мм`,
      icon: 'upload',
      badge: 'Ваш файл',
      desc: 'Індивідуальний друк за завантаженою моделлю.',
    };
    // зберігаємо, щоб товар пережив перехід на сторінку оформлення
    try {
      const saved = JSON.parse(localStorage.getItem('mst_custom_products')) || [];
      saved.push(p);
      localStorage.setItem('mst_custom_products', JSON.stringify(saved.slice(-20)));
    } catch (e) {}
    PRODUCTS.push(p);
    addToCart(p.id);
    setTimeout(() => { location.href = 'checkout.html'; }, 350);
  });
}

window.initStl = initStl;
