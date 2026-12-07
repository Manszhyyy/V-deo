// Everything a real shop would change: name, contacts, models, prices, texts (RU / KZ).
// DEMO: a portfolio sample. QADAM, the model and the prices are made up; the photos are generated (no real brand).
export type Lang = 'ru' | 'kk';

export const SHOP = {
  name: 'QADAM',
  demo: true,
  phone: null as string | null, // e.g. '77001234567' — orders go straight to this WhatsApp
  instagram: null as string | null,
  url: 'https://manszhyyy.github.io/V-deo/shoes/',
};
export const IMG = (n: string) => `./img/${n}.webp`;
export const CUT = (n: string) => `./img/cut-${n}.webp`; // shoes cut out of their backdrop
export const OBJ = (n: string) => `./img/o-${n}.webp`; // 3D decor shapes, cut out

export type Color = {
  id: string; name: string; img: string; price: number;
  bg: string; floor: string; ink: string; giant: string; dark?: boolean; decor: [string, string]; fit?: number; // fit = width share on the podium for tall shoes
  ru: string; kk: string;
};
export const MODEL = 'QADAM';
// four different models; each brings its own stage colour. decor = which 3D shapes float around it
export const COLORS: Color[] = [
  { id: 'retro', name: 'RETRO 90', img: 'retro', price: 39900, bg: '#cfe0c8', floor: '#dbe9d5', ink: '#173322', giant: '#b9d1b0', decor: ['ring', 'blob'],
    ru: 'Массивная ретро-подошва, замша и сетка. Мягко и стильно каждый день.', kk: 'Қалың ретро табан, замша мен тор. Күн сайын жұмсақ әрі стильді.' },
  { id: 'court', name: 'COURT HI', img: 'court', price: 46900, bg: '#1f1f24', floor: '#2a2a30', ink: '#fff4f0', giant: '#2c2c33', dark: true, decor: ['sphere', 'ring'], fit: .86,
    ru: 'Высокие баскетбольные из кожи. Держат голеностоп, смотрятся дерзко.', kk: 'Былғарыдан жасалған биік баскетбол кроссовкасы. Тобықты ұстайды, батыл көрінеді.' },
  { id: 'skate', name: 'SKATE LOW', img: 'skate', price: 34900, bg: '#d39a64', floor: '#dca878', ink: '#2a1607', giant: '#c4884f', decor: ['blob', 'ring'],
    ru: 'Низкие скейтовые: чёрная замша и светлая резиновая подошва. Классика.', kk: 'Аласа скейт кроссовкасы: қара замша және ашық резеңке табан. Классика.' },
  { id: 'run', name: 'SWIFT RUN', img: 'run', price: 42900, bg: '#dff25a', floor: '#e8f77f', ink: '#0b1d4a', giant: '#cfe33c', decor: ['sphere', 'blob'],
    ru: 'Лёгкие беговые: дышащий верх и пружинящая пена. Для бега и города.', kk: 'Жеңіл жүгіру кроссовкасы: дем алатын беті және серпімді көбік. Жүгіру мен қалаға.' },
];
export const SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
export const WEAR_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
// the whole catalogue: the four stage models + more shoes + clothing and thermal wear. img → ./img/cut-<img>.webp
export type Cat = 'shoes' | 'wear' | 'thermal';
export type Product = { id: string; cat: Cat; name: string; img: string; price: number; bg: string; sizes: (number | string)[]; ru: string; kk: string; tall?: boolean };
const S = (id: string, name: string, price: number, bg: string, ru: string, kk: string): Product => ({ id, cat: 'shoes', name, img: id, price, bg, sizes: SIZES, ru, kk });
const Wr = (id: string, cat: Cat, name: string, price: number, bg: string, ru: string, kk: string): Product => ({ id, cat, name, img: id, price, bg, sizes: WEAR_SIZES, ru, kk, tall: true });
export const PRODUCTS: Product[] = [
  ...COLORS.map(c => ({ id: c.id, cat: 'shoes' as Cat, name: c.name, img: c.img, price: c.price, bg: c.bg, sizes: SIZES, ru: c.ru, kk: c.kk })),
  S('s-white', 'CLEAN WHITE', 32900, '#ecebe7', 'Белые кожаные — к любой одежде', 'Ақ былғары — кез келген киімге'),
  S('s-grey', 'DAD GREY', 38900, '#dcdcd8', 'Массивные серые на толстой подошве', 'Қалың табанды сұр кроссовка'),
  S('s-black', 'ALL BLACK', 36900, '#d9d8d4', 'Полностью чёрные, лёгкий трикотаж', 'Толық қара, жеңіл трикотаж'),
  S('s-trail', 'TRAIL', 44900, '#e3d9c9', 'Для прогулок и природы, цепкая подошва', 'Серуен мен табиғатқа, табаны тайғанамайды'),
  S('s-pink', 'SOFT PINK', 33900, '#f3dfe3', 'Нежные розовые, лёгкие и мягкие', 'Нәзік қызғылт, жеңіл әрі жұмсақ'),
  S('s-navy', 'NAVY HIGH', 29900, '#d8deea', 'Высокие кеды из канвы', 'Кенептен жасалған биік кед'),
  Wr('c-hoodie', 'wear', 'HOODIE BLACK', 19900, '#e4e3df', 'Оверсайз худи из плотного хлопка', 'Тығыз мақтадан оверсайз худи'),
  Wr('c-tee', 'wear', 'TEE WHITE', 7900, '#ecebe7', 'Базовая белая футболка оверсайз', 'Негізгі ақ оверсайз футболка'),
  Wr('c-joggers', 'wear', 'JOGGERS', 14900, '#e1e0dc', 'Чёрные джоггеры на манжетах', 'Манжетті қара джоггер'),
  Wr('c-tracksuit', 'wear', 'TRACKSUIT NAVY', 29900, '#dde2ea', 'Спортивный костюм: олимпийка и штаны', 'Спорт костюмі: олимпийка мен шалбар'),
  Wr('c-shorts', 'wear', 'SHORTS GREY', 8900, '#e6e5e1', 'Спортивные шорты для зала и бега', 'Зал мен жүгіруге арналған шорт'),
  Wr('c-puffer', 'wear', 'PUFFER', 39900, '#dedcd8', 'Короткий пуховик на зиму', 'Қысқа қысқы пуховик'),
  Wr('c-set', 'wear', 'SET GREY', 24900, '#dfe2e6', 'Костюм: худи и штаны', 'Костюм: худи мен шалбар'),
  Wr('c-thermal', 'thermal', 'THERMAL', 12900, '#e6e4df', 'Термобельё: кофта и леггинсы', 'Термокиім: кофта мен леггинс'),
];
export const byId = (id: string) => PRODUCTS.find(c => c.id === id);
export const sizeLabel = (p: Product, s: number | string) => (p.cat === 'shoes' ? `EU ${s}` : `${s}`);
// EU / RU / foot length (cm) — the usual approximate chart
export const CHART: [number, number, number][] = [[36, 35, 23], [37, 36, 23.5], [38, 37, 24.5], [39, 38, 25], [40, 39, 25.5], [41, 40, 26.5], [42, 41, 27], [43, 42, 27.5], [44, 43, 28.5], [45, 44, 29]];
export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';

const ru = {
  skip: 'Перейти к содержанию', langLabel: 'Язык сайта', demo: 'Демо-сайт', cart: 'Корзина', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню',
  nav: { colors: 'Модели', lineup: 'Каталог', sizes: 'Размеры', order: 'Заказ' },
  hero: { kick: 'Кроссовки и одежда · Астана', l1: 'Каждый шаг —', l2: 'твой.', lead: 'Кроссовки, худи, костюмы и термобельё. Выберите вещь и размер — заказ уйдёт в WhatsApp за минуту.',
    cta1: 'Выбрать модель', cta2: 'Заказать в WhatsApp', scroll: 'Листайте' },
  feats: [['Лёгкая подошва', 'Мягко пружинит на каждом шаге'], ['Дышащий верх', 'Ноге не жарко даже летом'], ['Мягкая стелька', 'Удобно с первого дня']],
  card: { size: 'Размер (EU)', pick: 'Сначала выберите размер', add: 'В корзину', added: 'В корзине', chart: 'Таблица размеров', hint: '← Листайте пальцем вправо-влево →', goto: 'Модель', prev: 'Предыдущая модель', next: 'Следующая модель' },
  lineup: { kick: 'Коллекция', title: 'Четыре модели. Выбери свою.', look: 'Смотреть' },
  sizes: { kick: 'Размеры', title: 'Найдите свой размер', text: 'Измерьте стопу от пятки до большого пальца и сравните с таблицей. Если вы между размерами — берите больший.',
    eu: 'EU', ru: 'RU', cm: 'Длина стопы, см', note: 'Размеры примерные: это демо-магазин.' },
  bag: { kick: 'Заказ', title: 'Готово. Осталось написать.', text: 'Всё, что вы выбрали, сразу печатается в чек. Отправьте его в WhatsApp одним нажатием — магазин подтвердит размер и доставку.',
    open: 'Открыть корзину', wa: 'Написать в WhatsApp', tg: 'Поделиться в Telegram', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована' },
  cartUI: { title: 'Корзина', empty: 'Пока пусто — выберите товар и размер 👟', total: 'Итого', send: 'Отправить в WhatsApp', clear: 'Очистить', close: 'Закрыть корзину',
    more: 'Добавить ещё', less: 'Убрать одну', hi: 'Здравствуйте! Хочу заказать в QADAM:', size: 'размер' },
  catalog: { kick: 'Каталог', title: 'Выбирай своё', all: 'Всё', shoes: 'Кроссовки', wear: 'Одежда', thermal: 'Термобельё', pick: 'Выберите размер', add: 'В корзину', close: 'Закрыть', count: 'товаров' },
  tag: { top: 'NEW DROP', from: 'от', hint: 'потяни бирку' },
  receipt: { title: 'Ваш чек', date: 'Дата', empty: 'Добавьте товары — они появятся в чеке', total: 'ИТОГО', thanks: 'Спасибо за заказ!', send: 'Отправить чек в WhatsApp', pcs: 'шт', order: 'Заказ', sample: 'Это пример. Добавьте товары — и чек напечатается заново', show: 'Показать чек', go: 'В каталог' },
  product: { back: 'Назад', size: 'Размер', add: 'Добавить в корзину', pick: 'Сначала выберите размер', more: 'Посмотрите ещё', table: 'Таблица размеров', open: 'Открыть', delivery: 'Доставка по Астане и Казахстану · заказ в WhatsApp' },
  toast: 'Добавлено в корзину',
  footer: 'Демо-сайт для портфолио. Бренд QADAM, модели и цены вымышлены, фото сгенерированы.',
};
type Dict = typeof ru;
const kk: Dict = {
  skip: 'Мазмұнға өту', langLabel: 'Сайт тілі', demo: 'Демо-сайт', cart: 'Себет', openMenu: 'Мәзірді ашу', closeMenu: 'Мәзірді жабу',
  nav: { colors: 'Модельдер', lineup: 'Каталог', sizes: 'Өлшемдер', order: 'Тапсырыс' },
  hero: { kick: 'Кроссовкалар мен киім · Астана', l1: 'Әр қадам —', l2: 'сенікі.', lead: 'Кроссовкалар, худи, костюмдер және термокиім. Затты және өлшемді таңдаңыз — тапсырыс бір минутта WhatsApp-қа кетеді.',
    cta1: 'Модель таңдау', cta2: 'WhatsApp арқылы тапсырыс', scroll: 'Төмен' },
  feats: [['Жеңіл табан', 'Әр қадамда жұмсақ серіппелейді'], ['Дем алатын беті', 'Жазда да аяқ ысымайды'], ['Жұмсақ ұлтарақ', 'Бірінші күннен ыңғайлы']],
  card: { size: 'Өлшемі (EU)', pick: 'Алдымен өлшемді таңдаңыз', add: 'Себетке', added: 'Себетте', chart: 'Өлшемдер кестесі', hint: '← Саусақпен оңға-солға парақтаңыз →', goto: 'Модель', prev: 'Алдыңғы модель', next: 'Келесі модель' },
  lineup: { kick: 'Коллекция', title: 'Төрт модель. Өзіңдікін таңда.', look: 'Көру' },
  sizes: { kick: 'Өлшемдер', title: 'Өз өлшеміңізді табыңыз', text: 'Табаныңызды өкшеден бас бармаққа дейін өлшеп, кестемен салыстырыңыз. Екі өлшемнің арасында болсаңыз — үлкенін алыңыз.',
    eu: 'EU', ru: 'RU', cm: 'Табан ұзындығы, см', note: 'Өлшемдер шамамен: бұл демо-дүкен.' },
  bag: { kick: 'Тапсырыс', title: 'Дайын. Тек жазу қалды.', text: 'Таңдағаныңыздың бәрі бірден чекке басылады. Оны WhatsApp-қа бір басумен жіберіңіз — дүкен өлшем мен жеткізуді растайды.',
    open: 'Себетті ашу', wa: 'WhatsApp-қа жазу', tg: 'Telegram-да бөлісу', copy: 'Сілтемені көшіру', copied: 'Сілтеме көшірілді' },
  cartUI: { title: 'Себет', empty: 'Әзірге бос — тауар мен өлшемді таңдаңыз 👟', total: 'Барлығы', send: 'WhatsApp-қа жіберу', clear: 'Тазалау', close: 'Себетті жабу',
    more: 'Тағы біреу қосу', less: 'Біреуін алып тастау', hi: 'Сәлеметсіз бе! QADAM-нан тапсырыс бергім келеді:', size: 'өлшемі' },
  catalog: { kick: 'Каталог', title: 'Өзіңдікін таңда', all: 'Барлығы', shoes: 'Кроссовкалар', wear: 'Киім', thermal: 'Термокиім', pick: 'Өлшемді таңдаңыз', add: 'Себетке', close: 'Жабу', count: 'тауар' },
  tag: { top: 'NEW DROP', from: 'бастап', hint: 'биркаға тарт' },
  receipt: { title: 'Сіздің чегіңіз', date: 'Күні', empty: 'Тауар қосыңыз — олар чекте пайда болады', total: 'БАРЛЫҒЫ', thanks: 'Тапсырысыңызға рахмет!', send: 'Чекті WhatsApp-қа жіберу', pcs: 'дана', order: 'Тапсырыс', sample: 'Бұл үлгі. Тауар қосыңыз — чек қайта басылады', show: 'Чекті көрсету', go: 'Каталогқа' },
  product: { back: 'Артқа', size: 'Өлшем', add: 'Себетке қосу', pick: 'Алдымен өлшемді таңдаңыз', more: 'Тағы қараңыз', table: 'Өлшемдер кестесі', open: 'Ашу', delivery: 'Астана мен Қазақстан бойынша жеткізу · тапсырыс WhatsApp-та' },
  toast: 'Себетке қосылды',
  footer: 'Портфолиоға арналған демо-сайт. QADAM бренді, модель мен бағалар ойдан шығарылған, фотолар генерацияланған.',
};
export const T: Record<Lang, Dict> = { ru, kk };
