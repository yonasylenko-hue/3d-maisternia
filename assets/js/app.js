/* ===== 3D-МАЙСТЕРНЯ — логіка прототипу ===== */

const IMG_V = '?v=2';

const ICONS = {
  sparkle: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',
  goat: '<path d="M8.2 9.6C6.2 8.6 5 6.2 6 4.3c1.5 1.4 2.6 2.2 3.8 2.9"/><path d="M15.8 9.6c2-.9 3.2-3.4 2.2-5.3-1.5 1.4-2.6 2.2-3.8 2.9"/><path d="M7.9 11.2C5.7 11.4 3.8 12.4 3.6 14.3c1.9.7 3.6.2 4.6-1"/><path d="M16.1 11.2c2.2.2 4.1 1.2 4.3 3.1-1.9.7-3.6.2-4.6-1"/><ellipse cx="12" cy="13.2" rx="4.1" ry="5"/><path d="M10.4 12.4h.01M13.6 12.4h.01"/><path d="M12 18.3v1.9M10.7 20.4l1.3 1.1 1.3-1.1"/>',
  ball: '<circle cx="12" cy="14" r="6"/><path d="M10 8V6h4v2M12 6V3.5"/><path d="M6.4 10.6C9 12.1 15 12.1 17.6 10.6M6.4 17.4C9 15.9 15 15.9 17.6 17.4"/>',
  snowflake: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17"/><path d="M12 6l2-2M12 6l-2-2M12 18l2 2M12 18l-2 2M6.6 9.5l-2.6-.7M6.6 9.5l-.7-2.6M17.4 14.5l2.6.7M17.4 14.5l.7 2.6M17.4 9.5l2.6-.7M17.4 9.5l.7-2.6M6.6 14.5l-2.6.7M6.6 14.5l-.7 2.6"/>',
  gift: '<rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M3 10h18M12 10v10"/><path d="M12 10C10 5.5 6.5 6.5 7 8.5c.3 1.2 2.5 1.5 5 1.5zM12 10c2-4.5 5.5-3.5 5-1.5-.3 1.2-2.5 1.5-5 1.5z"/>',
  key: '<circle cx="8" cy="8" r="4"/><path d="M11 11l8 8M15.5 15.5l2-2M18.5 18.5l2-2"/>',
  phone: '<rect x="7" y="2.5" width="10" height="16" rx="2" transform="rotate(-12 12 10.5)"/><path d="M4.5 21h15"/>',
  box: '<path d="M3 8l9-4 9 4-9 4-9-4z"/><path d="M3 8v8l9 4 9-4V8"/><path d="M12 12v8"/>',
  house: '<path d="M3.5 11L12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-4.5h4V20"/>',
  tree: '<path d="M12 2l4 6h-2.4l3.4 5h-3l3 5H7l3-5H7l3.4-5H8l4-6z"/><path d="M12 18v4"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>',
  tag: '<path d="M3 12V4h8l9 9-8 8-9-9z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  star: '<path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  truck: '<path d="M2 6h11v10H2zM13 9h4.5l3.5 3.5V16h-8z"/><circle cx="6" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>',
  shield: '<path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.5 12h11l2-8H6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  layer: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  ruble: '<path d="M9 4h5a4 4 0 010 8H9V4zM9 12v8M6 16h8"/>',
  shieldcheck: '<path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
};

function icon(name, cls = '') {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sparkle}</svg>`;
}

const money = (n) => `${Math.round(n).toLocaleString('uk-UA')} ₴`;
const catLabel = (key) => (CATEGORIES.find(c => c.key === key) || {}).label || '';

/* ---------- cart ---------- */
const CART_KEY = 'mst_cart_v1';
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
}
function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartBadge(); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function addToCart(id, qty = 1) {
  const cart = getCart();
  const found = cart.find(i => i.id === id);
  if (found) found.qty += qty; else cart.push({ id, qty });
  saveCart(cart);
  toast(`Додано в кошик: ${(PRODUCTS.find(p => p.id === id) || {}).title || ''}`);
}
function updateCartBadge() {
  document.querySelectorAll('[data-cart-count]').forEach(el => {
    const n = cartCount();
    el.textContent = n;
    el.style.display = n ? 'grid' : 'none';
  });
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translate(-50%, 0)'; });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translate(-50%, 16px)'; }, 2600);
}

/* ---------- header / footer ---------- */
function renderHeader() {
  const page = document.body.dataset.page || '';
  const nav = [
    ['index.html', 'Головна', 'home'],
    ['catalog.html', 'Каталог', 'catalog'],
    ['catalog.html?cat=yalynkovi', 'Новий рік 2027', 'ny'],
    ['druk-stl.html', 'Друк за STL', 'stl'],
    ['delivery.html', 'Доставка', 'delivery'],
  ];
  const links = nav.map(([href, label, key]) =>
    `<a href="${href}" class="${page === key ? 'active' : ''}">${label}</a>`).join('');
  document.getElementById('header').innerHTML = `
  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="index.html">
        <span class="logo-mark">3D</span>
        <span>МАЙСТЕРНЯ<small>Друк · НР 2027</small></span>
      </a>
      <nav class="nav" id="nav">${links}</nav>
      <div class="header-actions">
        <a class="icon-btn" href="catalog.html" aria-label="Каталог">${icon('search')}</a>
        <a class="icon-btn" href="checkout.html" aria-label="Кошик">
          ${icon('cart')}<span class="cart-count" data-cart-count style="display:none">0</span>
        </a>
        <button class="icon-btn burger" id="burger" aria-label="Меню">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
    </div>
  </header>`;
  document.getElementById('burger').onclick = () => document.getElementById('nav').classList.toggle('open');
}

function renderFooter() {
  document.getElementById('footer').innerHTML = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="footer-brand">3D-МАЙСТЕРНЯ</div>
          <div class="footer-tagline">Bambu Lab A1 · НР 2027</div>
          <p>Авторські моделі, іменні речі та друк за вашим STL. Ручна робота, швидко і з гарантією.</p>
          <div class="pay-icons"><span>Visa</span><span>Mastercard</span><span>Google Pay</span><span>Apple Pay</span></div>
        </div>
        <div class="footer-col">
          <h4>Магазин</h4>
          <a href="catalog.html">Каталог</a>
          <a href="catalog.html?cat=yalynkovi">Новий рік 2027</a>
          <a href="druk-stl.html">Друк за STL</a>
          <a href="catalog.html?cat=podarunky">Подарункові набори</a>
        </div>
        <div class="footer-col">
          <h4>Допомога</h4>
          <a href="delivery.html">Доставка і оплата</a>
          <a href="delivery.html#garantia">Гарантія і повернення</a>
          <a href="delivery.html#oferta">Публічна оферта</a>
          <a href="delivery.html#contacts">Контакти</a>
        </div>
        <div class="footer-col">
          <h4>Контакти</h4>
          <a href="tel:+380000000000">+380 00 000 00 00</a>
          <a href="https://t.me/">Telegram</a>
          <a href="https://instagram.com/">Instagram</a>
          <p>Пн–Сб, 10:00–19:00</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 3D-МАЙСТЕРНЯ · прототип, ціни демонстраційні</span>
        <span>Зроблено в Україні</span>
      </div>
    </div>
  </footer>`;
}

/* ---------- product card ---------- */
function productCard(p) {
  return `
  <article class="card">
    <a class="card-media" href="product.html?id=${p.id}">
      ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
      ${p.img ? `<img src="assets/img/${p.img}${IMG_V}" alt="${p.title}" loading="lazy">` : icon(p.icon)}
    </a>
    <div class="card-body">
      <span class="card-cat">${catLabel(p.cat)}</span>
      <a class="card-title" href="product.html?id=${p.id}">${p.title}</a>
      <div class="card-meta">${p.weight} г · ~${p.time} год друку</div>
      <div class="card-foot">
        <div class="price">${money(p.price)}</div>
        <button class="add-btn" data-add="${p.id}" aria-label="Додати в кошик">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </div>
    </div>
  </article>`;
}

/* ---------- home ---------- */
function initHome() {
  const cg = document.getElementById('catsGrid');
  if (cg) {
    const models = (n) => {
      const a = n % 10, b = n % 100;
      if (a === 1 && b !== 11) return `${n} модель`;
      if (a >= 2 && a <= 4 && !(b >= 12 && b <= 14)) return `${n} моделі`;
      return `${n} моделей`;
    };
    cg.innerHTML = CATEGORIES.filter(c => c.key !== 'all').map((c, i) =>
      `<a class="cat-row" href="catalog.html?cat=${c.key}">
         <span class="cat-num">${String(i + 1).padStart(2, '0')}</span>
         <span class="cat-name">${c.label}</span>
         <span class="cat-count">${models(PRODUCTS.filter(p => p.cat === c.key).length)}</span>
         <span class="cat-arrow">→</span>
       </a>`).join('');
  }

  const fg = document.getElementById('featuredGrid');
  if (fg) fg.innerHTML = FEATURED.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean).map(productCard).join('');

  const snow = document.getElementById('snow');
  if (snow) {
    const frag = [];
    for (let i = 0; i < 34; i++) {
      const s = 1.2 + Math.random() * 3.2;
      frag.push(`<i style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;opacity:${.16 + Math.random() * .4};animation-duration:${10 + Math.random() * 14}s;animation-delay:-${Math.random() * 24}s"></i>`);
    }
    snow.innerHTML = frag.join('');
  }
}

/* ---------- catalog ---------- */
function initCatalog() {
  const params = new URLSearchParams(location.search);
  let active = params.get('cat') || 'all';
  const f = document.getElementById('filters');
  const g = document.getElementById('catalogGrid');
  const th = document.getElementById('catalogTitle');
  if (!f || !g) return;

  if (!CATEGORIES.some(c => c.key === active)) active = 'all';
  f.innerHTML = CATEGORIES.map(c =>
    `<button class="chip ${c.key === active ? 'active' : ''}" data-cat="${c.key}">${c.label}</button>`).join('');

  function draw() {
    const list = active === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.cat === active);
    g.innerHTML = list.map(productCard).join('');
    const c = CATEGORIES.find(x => x.key === active);
    if (th) th.textContent = active === 'all' ? 'Усі товари' : c.label;
    f.querySelectorAll('.chip').forEach(b => b.classList.toggle('active', b.dataset.cat === active));
  }
  f.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    active = b.dataset.cat;
    history.replaceState(null, '', active === 'all' ? 'catalog.html' : `catalog.html?cat=${active}`);
    draw();
  });
  draw();
}

/* ---------- product page ---------- */
function initProduct() {
  const root = document.getElementById('productRoot');
  if (!root) return;
  const id = new URLSearchParams(location.search).get('id');
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  document.title = `${p.title} — 3D-МАЙСТЕРНЯ`;
  root.innerHTML = `
    <div class="breadcrumbs"><a href="index.html">Головна</a> / <a href="catalog.html">Каталог</a> / <a href="catalog.html?cat=${p.cat}">${catLabel(p.cat)}</a> / ${p.title}</div>
    <div class="product">
      <div class="product-gallery">
        <div class="product-visual">${p.img ? `<img src="assets/img/${p.img}${IMG_V}" alt="${p.title}">` : icon(p.icon)}</div>
        <div class="features" style="grid-template-columns:repeat(3,1fr);margin-top:16px">
          <div class="feature" style="padding:16px">${icon('truck')}<h3 style="font-size:.82rem">Доставка</h3><p style="font-size:.76rem">Нова Пошта 1–2 дні</p></div>
          <div class="feature" style="padding:16px">${icon('shield')}<h3 style="font-size:.82rem">Гарантія</h3><p style="font-size:.76rem">Брак — переробимо</p></div>
          <div class="feature" style="padding:16px">${icon('clock')}<h3 style="font-size:.82rem">Готовність</h3><p style="font-size:.76rem">1–2 дні</p></div>
        </div>
      </div>
      <div class="product-info">
        ${p.badge ? `<span class="eyebrow">${p.badge}</span>` : `<span class="eyebrow">${catLabel(p.cat)}</span>`}
        <h1>${p.title}</h1>
        <p>${p.desc}</p>
        <div class="p-price">${money(p.price)}</div>
        <dl class="p-specs">
          <div><dt>Матеріал</dt><dd>PLA (біо-пластик)</dd></div>
          <div><dt>Вага</dt><dd>~${p.weight} г</dd></div>
          <div><dt>Час друку</dt><dd>~${p.time} год</dd></div>
          <div><dt>Розмір</dt><dd>${p.size}</dd></div>
        </dl>
        <div class="qty-row">
          <div class="qty">
            <button id="qMinus" aria-label="Менше">−</button>
            <input id="qtyInput" value="1" inputmode="numeric" aria-label="Кількість">
            <button id="qPlus" aria-label="Більше">+</button>
          </div>
          <button class="btn btn-primary" id="addBtn" style="flex:1">Додати в кошик</button>
        </div>
        <button class="btn btn-ghost btn-block" id="buyNow">Купити зараз</button>
        <div class="p-note">${icon('check')}<span>Виготовляємо після замовлення. Колір — білий / чорний / зелений / золотий на вибір. Ім'я або дату додамо безкоштовно.</span></div>
      </div>
    </div>`;

  const qty = document.getElementById('qtyInput');
  document.getElementById('qMinus').onclick = () => { qty.value = Math.max(1, +qty.value - 1); };
  document.getElementById('qPlus').onclick = () => { qty.value = Math.min(99, +qty.value + 1); };
  document.getElementById('addBtn').onclick = () => addToCart(p.id, Math.max(1, +qty.value));
  document.getElementById('buyNow').onclick = () => { addToCart(p.id, Math.max(1, +qty.value)); location.href = 'checkout.html'; };
}

/* ---------- checkout ---------- */
function initCheckout() {
  const root = document.getElementById('checkoutRoot');
  if (!root) return;

  let cart = getCart();
  let seeded = false;
  if (!cart.length) { cart = [{ id: 'koza-2027', qty: 1 }]; saveCart(cart); seeded = true; }

  let step = 1;
  let delivery = 'np';
  let payment = 'card';
  let shipping = 70;
  let city = '', branch = '';

  const steps = root.querySelectorAll('.step-ind');
  const panes = root.querySelectorAll('.step-pane');

  function go(n) {
    step = n;
    steps.forEach((s, i) => {
      s.classList.toggle('active', i + 1 === n);
      s.classList.toggle('done', i + 1 < n);
    });
    panes.forEach((p, i) => p.classList.toggle('active', i + 1 === n));
    root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function subtotal() {
    return cart.reduce((s, i) => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
  }

  function renderSummary() {
    const sub = subtotal();
    const free = payment === 'card' && sub >= SHOP.freeShippingFrom;
    const ship = delivery === 'pickup' ? 0 : (free ? 0 : 70);
    shipping = ship;
    const box = document.getElementById('summaryItems');
    box.innerHTML = cart.map(i => {
      const p = PRODUCTS.find(x => x.id === i.id);
      if (!p) return '';
      return `<div class="sum-item">
        <div class="si-thumb">${p.img ? `<img src="assets/img/${p.img}${IMG_V}" alt="">` : icon(p.icon)}</div>
        <div><div class="si-name">${p.title}</div><div class="small muted">${i.qty} шт</div></div>
        <div class="si-price">${money(p.price * i.qty)}</div>
      </div>`;
    }).join('');
    document.getElementById('sumSubtotal').textContent = money(sub);
    document.getElementById('sumShipping').textContent = delivery === 'pickup' ? 'Самовивіз' : (ship === 0 ? 'Безкоштовно' : money(ship));
    document.getElementById('sumTotal').textContent = money(sub + ship);
    const hint = document.getElementById('freeHint');
    if (hint) {
      const left = SHOP.freeShippingFrom - sub;
      if (payment === 'card' && sub < SHOP.freeShippingFrom) {
        hint.textContent = `До безкоштовної доставки — ${money(left)}`;
        hint.classList.add('show');
      } else if (free) {
        hint.textContent = 'Доставка безкоштовна';
        hint.classList.add('show');
      } else {
        hint.classList.remove('show');
      }
    }
  }

  /* city autocomplete */
  const cityInput = document.getElementById('cityInput');
  const cityList = document.getElementById('cityList');
  cityInput.addEventListener('input', () => {
    const v = cityInput.value.trim().toLowerCase();
    if (v.length < 1) { cityList.innerHTML = ''; return; }
    const matches = NP_CITIES.filter(c => c.toLowerCase().includes(v)).slice(0, 8);
    cityList.innerHTML = matches.map(c => `<div data-city="${c}">${c}</div>`).join('');
  });
  cityList.addEventListener('click', (e) => {
    const d = e.target.closest('[data-city]');
    if (!d) return;
    city = d.dataset.city;
    cityInput.value = city;
    cityList.innerHTML = '';
    branchInput.value = '';
    branchInput.disabled = false;
    document.getElementById('branchList').innerHTML = '';
  });

  /* branch autocomplete */
  const branchInput = document.getElementById('branchInput');
  const branchList = document.getElementById('branchList');
  function openBranches() {
    if (!city) { toast('Спочатку виберіть місто'); return; }
    branchList.innerHTML = npBranches(city).map(b => `<div data-branch="${b}">${b}</div>`).join('');
  }
  branchInput.addEventListener('focus', openBranches);
  branchInput.addEventListener('click', openBranches);
  branchInput.addEventListener('input', () => {
    if (!city) return;
    const v = branchInput.value.toLowerCase();
    branchList.innerHTML = npBranches(city).filter(b => b.toLowerCase().includes(v)).slice(0, 12)
      .map(b => `<div data-branch="${b}">${b}</div>`).join('');
  });
  branchList.addEventListener('click', (e) => {
    const d = e.target.closest('[data-branch]');
    if (!d) return;
    branch = d.dataset.branch;
    branchInput.value = branch;
    branchList.innerHTML = '';
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#cityField')) cityList.innerHTML = '';
    if (!e.target.closest('#branchField')) branchList.innerHTML = '';
  });

  /* delivery toggle */
  root.querySelectorAll('[data-delivery]').forEach(el => {
    el.addEventListener('click', () => {
      delivery = el.dataset.delivery;
      root.querySelectorAll('[data-delivery]').forEach(x => x.classList.toggle('selected', x === el));
      document.getElementById('npFields').classList.toggle('hidden', delivery !== 'np');
      renderSummary();
    });
  });

  /* payment toggle */
  root.querySelectorAll('[data-pay]').forEach(el => {
    el.addEventListener('click', () => {
      payment = el.dataset.pay;
      root.querySelectorAll('[data-pay]').forEach(x => x.classList.toggle('selected', x === el));
      renderSummary();
    });
  });

  /* next buttons */
  document.getElementById('toStep2').onclick = () => {
    const name = document.getElementById('contactName').value.trim();
    const phone = document.getElementById('contactPhone').value.replace(/\D/g, '');
    if (name.length < 2) { toast('Вкажіть ім\'я'); return; }
    if (phone.length < 9) { toast('Вкажіть коректний телефон'); return; }
    go(2);
  };
  document.getElementById('toStep3').onclick = () => {
    if (delivery === 'np' && (!city || !branch)) { toast('Виберіть місто та відділення'); return; }
    go(3);
  };
  document.getElementById('back1').onclick = () => go(1);
  document.getElementById('back2').onclick = () => go(2);

  /* place order */
  document.getElementById('placeOrder').onclick = () => {
    const btn = document.getElementById('placeOrder');
    btn.disabled = true;
    btn.textContent = payment === 'card' ? 'Переходимо до оплати…' : 'Оформлюємо…';
    setTimeout(() => {
      const num = 'MST-' + Math.floor(100000 + Math.random() * 899999);
      document.getElementById('orderNum').textContent = num;
      document.getElementById('payNote').textContent = payment === 'card'
        ? 'Оплату підтверджено. Дякуємо!'
        : `Оплата при отриманні: ${money(subtotal() + shipping)}`;
      document.getElementById('successModal').classList.add('show');
      saveCart([]);
    }, 1200);
  };

  renderSummary();
  go(1);
  if (seeded) setTimeout(() => toast('Демо-кошик: додано приклад товару'), 500);
}

/* ---------- global ---------- */
document.addEventListener('DOMContentLoaded', () => {
  /* підтягуємо кастомні STL-товари, збережені калькулятором */
  try {
    const saved = JSON.parse(localStorage.getItem('mst_custom_products')) || [];
    saved.forEach(p => { if (!PRODUCTS.some(x => x.id === p.id)) PRODUCTS.push(p); });
  } catch (e) {}

  renderHeader();
  renderFooter();
  updateCartBadge();

  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'catalog') initCatalog();
  if (page === 'product') initProduct();
  if (page === 'checkout') initCheckout();
  if (page === 'stl' && typeof initStl === 'function') initStl();

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (b) { e.preventDefault(); addToCart(b.dataset.add); }
  });
});
