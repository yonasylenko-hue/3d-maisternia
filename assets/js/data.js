/* Дані магазину — демо. У WordPress це будуть товари WooCommerce.
   Асортимент зібраний за реальними моделями НР-2027 (Вогняна Коза). */

const CATEGORIES = [
  { key: 'all',             label: 'Усі товари',         icon: 'sparkle' },
  { key: 'figurky',         label: 'Фігурки',            icon: 'goat' },
  { key: 'yalynkovi',       label: 'Ялинкові іграшки',   icon: 'ball' },
  { key: 'podarunky',       label: 'Подарункові набори', icon: 'gift' },
  { key: 'dekor',           label: 'Декор',              icon: 'house' },
  { key: 'personalizovani', label: 'Іменні речі',        icon: 'tag' },
  { key: 'korysne',         label: 'Корисне',            icon: 'box' },
];

const PRODUCTS = [
  {
    id: 'koza-2027', title: 'Фігурка «Коза 2027»', cat: 'figurky', price: 370,
    weight: 85, time: 6.5, size: '12 × 8 × 15 см', icon: 'goat', badge: 'Символ року',
    desc: 'Мила коза з сердечком — символ 2027 року. Щільний друк, ручна шліфовка та матовий лак. Ідеальний подарунок під ялинку або на робочий стіл.'
  },
  {
    id: 'vohnyana-koza', title: 'Фігурка «Вогняна Коза 2027»', cat: 'figurky', price: 500,
    weight: 120, time: 9, size: '18 см', icon: 'goat', badge: 'Ексклюзив',
    desc: 'Стійка фігурка кози на підставці з написом 2027. Огняна коза за східним календарем — найсильніший талісман року. Можна додати ім\'я на підставці.'
  },
  {
    id: 'brelok-vohon', title: 'Брелок «Вогонь 2027»', cat: 'personalizovani', price: 100,
    weight: 8, time: 1.0, size: '6 см', icon: 'key', badge: 'Іменний',
    desc: 'Вогняний брелок-талісман на ключі чи рюкзаку. Вигравимо ім\'я на звороті безкоштовно. Міцний — не ламається в кишені.'
  },
  {
    id: 'brelok-2027', title: 'Брелок «2027»', cat: 'personalizovani', price: 110,
    weight: 12, time: 1.2, size: '6 × 4 см', icon: 'tag', badge: '',
    desc: 'Великий двоколірний брелок з об\'ємними цифрами 2027. Друк у двох кольорах, контрастна рамка. Гарний маленький подарунок колегам.'
  },
  {
    id: 'pidkova', title: 'Підкова «2027» на удачу', cat: 'dekor', price: 280,
    weight: 60, time: 4.5, size: '15 см', icon: 'star', badge: 'Хіт',
    desc: 'Підкова з цифрами 2027 — класичний талісман на удачу. Стійка, з рельєфними деталями. Вішається на стіну або ставиться на полицю.'
  },
  {
    id: 'snizhynka-2027', title: 'Сніжинка «2027»', cat: 'yalynkovi', price: 180,
    weight: 32, time: 2.8, size: '⌀ 10 см', icon: 'snowflake', badge: '',
    desc: 'Ажурна сніжинка з цифрами 2027 у центрі. Тонка, легка, з шовковистою поверхнею. Продається зі стрічкою для підвішування.'
  },
  {
    id: 'hello-2027', title: 'Напис «HELLO 2027»', cat: 'yalynkovi', price: 220,
    weight: 42, time: 3.5, size: '14 см', icon: 'sparkle', badge: '',
    desc: 'Об\'ємний напис HELLO 2027 для ялинки, стіни або фотозони. Легкий, не б\'ється. Можна зробити в будь-якому кольорі.'
  },
  {
    id: 'hnomy-2027', title: 'Набір «Три щасливі гноми 2027»', cat: 'dekor', price: 640,
    weight: 160, time: 12, size: '16 см', icon: 'gift', badge: 'Набір',
    desc: 'Три гноми з підковами, конюшиною та цифрами 2027 на спільній підставці. Святковий декор, який хочеться поставити на видне місце.'
  },
  {
    id: 'spiral-swirl', title: 'Набір куль «Spiral Swirl», 3 шт', cat: 'yalynkovi', price: 570,
    weight: 140, time: 11, size: '⌀ 7 см', icon: 'ball', badge: 'Хіт',
    desc: 'Три спіральні кулі, які друкуються без підтримок і без заповнення. Виглядають дорого, коштують розумно. Готовий набір на ялинку.'
  },
  {
    id: 'vyviska-2027', title: 'Настільна вивіска «З Новим роком 2027»', cat: 'dekor', price: 410,
    weight: 95, time: 7, size: '22 см', icon: 'star', badge: '',
    desc: 'Святкова вивіска на стіл або полицю. Об\'ємні літери, зірки та напис Happy New Year. Створює атмосферу за секунду.'
  },
  {
    id: 'shtampy', title: 'Набір штампів «Новий рік 2027», 4 шт', cat: 'korysne', price: 370,
    weight: 85, time: 6.5, size: '6 × 6 см', icon: 'box', badge: 'DIY',
    desc: 'Чотири штампи з цифрами 2027 для листівок, подарунків і печива. Ручки зручно тримати, відбиток чіткий. Для тих, хто любить робити руками.'
  },
  {
    id: 'ihrashka-koza', title: 'Ялинкова іграшка «Коза 2027»', cat: 'yalynkovi', price: 230,
    weight: 45, time: 3.8, size: '9 см', icon: 'goat', badge: '',
    desc: 'Коза-підвіс на ялинку з бантиком. Легка, безпечна для дітей і тварин. Можна зібрати набір із кількох іграшок.'
  },
  {
    id: 'trafaret-kava', title: 'Трафарет для кави «З Новим роком»', cat: 'korysne', price: 150,
    weight: 22, time: 2, size: '⌀ 9 см', icon: 'moon', badge: '',
    desc: 'Трафарет для какао та кави: посипаєте корицею — і на піні з\'являється святковий напис. Приємна дрібниця для ранку.'
  },
  {
    id: 'pidvis-koza', title: 'Підвіс «Маленька Коза»', cat: 'yalynkovi', price: 130,
    weight: 18, time: 1.8, size: '8 см', icon: 'goat', badge: '',
    desc: 'Мініатюрна козочка-підвіс. Добре виглядає на ялинці, дзеркалі авто або як брелок на сумку.'
  },
  {
    id: 'obidok-2027', title: 'Святковий обідок «2027»', cat: 'personalizovani', price: 170,
    weight: 28, time: 2.6, size: '18 см', icon: 'sparkle', badge: 'Фотозона',
    desc: 'Обідок із цифрами 2027 та зірками — готовий реквізит для фото. Легкий, не тисне, тримається на будь-якому розмірі голови.'
  },
];

/* Фото вирізані з наданих скріншотів — тимчасові плейсхолдери.
   Перед публікацією замінити на власні знімки. */
const PRODUCT_IMAGES = {
  'koza-2027':         'koza-2027.jpg',
  'vohnyana-koza':     'red-goat.jpg',
  'brelok-vohon':      'brelok-vohon.jpg',
  'brelok-2027':       'brelok-2027.jpg',
  'pidkova':           'pidkova.jpg',
  'snizhynka-2027':    'snizhynka-2027.jpg',
  'hello-2027':        'hello-2027.jpg',
  'hnomy-2027':        'hnomy-2027.jpg',
  'spiral-swirl':      'spiral-swirl.jpg',
  'vyviska-2027':      'vyviska-2027-alt.jpg',
  'shtampy':           'shtampy.jpg',
  'ihrashka-koza':     'goat-ornaments.jpg',
  'trafaret-kava':     'trafaret-kava.jpg',
  'pidvis-koza':       'pidvis-koza.jpg',
  'obidok-2027':       'obidok-2027.jpg',
};
PRODUCTS.forEach(p => { p.img = PRODUCT_IMAGES[p.id] || null; });

const FEATURED = ['koza-2027', 'spiral-swirl', 'hnomy-2027', 'vohnyana-koza', 'pidkova', 'brelok-vohon', 'vyviska-2027', 'shtampy'];

/* Демо-дані Нової Пошти (у WordPress — реальний API) */
const NP_CITIES = [
  'Київ', 'Львів', 'Одеса', 'Харків', 'Дніпро', 'Вінниця', 'Івано-Франківськ',
  'Тернопіль', 'Луцьк', 'Рівне', 'Житомир', 'Черкаси', 'Полтава', 'Чернівці',
  'Ужгород', 'Хмельницький', 'Кропивницький', 'Суми', 'Чернігів', 'Запоріжжя'
];

function npBranches(city) {
  if (!city) return [];
  const out = [];
  for (let i = 1; i <= 12; i++) out.push(`Відділення №${i} — ${city}`);
  out.push(`Поштомат №101 — ${city}, ТЦ`);
  out.push(`Поштомат №205 — ${city}, вул. Центральна`);
  return out;
}

/* Налаштування цін (дзеркало адмінки WooCommerce) */
const SHOP = {
  plasticPricePerKg: 700,   // грн за 1 кг
  wasteFactor: 1.15,        // підтримки + брак
  markup: 4,                // мінімальна націнка на пластик
  machinePerHour: 5.35,     // амортизація + електрика
  packaging: 20,
  labor: 40,
  minOrder: 150,
  freeShippingFrom: 1500,
  density: { PLA: 1.24, PETG: 1.27 },
  buildVolume: { x: 256, y: 256, z: 256 },
};
