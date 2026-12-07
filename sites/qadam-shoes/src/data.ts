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
export const OBJ = (n: string) => `./img/o-${n}.webp`; // fruit / ice decor, cut out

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
  { id: 'court', name: 'COURT HI', img: 'court', price: 46900, bg: '#9e1b2a', floor: '#8c1825', ink: '#fff1ee', giant: '#b52434', dark: true, decor: ['sphere', 'ring'], fit: .66,
    ru: 'Высокие баскетбольные из кожи. Держат голеностоп, смотрятся дерзко.', kk: 'Былғарыдан жасалған биік баскетбол кроссовкасы. Тобықты ұстайды, батыл көрінеді.' },
  { id: 'skate', name: 'SKATE LOW', img: 'skate', price: 34900, bg: '#d39a64', floor: '#dca878', ink: '#2a1607', giant: '#c4884f', decor: ['blob', 'pill'],
    ru: 'Низкие скейтовые: чёрная замша и светлая резиновая подошва. Классика.', kk: 'Аласа скейт кроссовкасы: қара замша және ашық резеңке табан. Классика.' },
  { id: 'run', name: 'SWIFT RUN', img: 'run', price: 42900, bg: '#dff25a', floor: '#e8f77f', ink: '#0b1d4a', giant: '#cfe33c', decor: ['pill', 'sphere'],
    ru: 'Лёгкие беговые: дышащий верх и пружинящая пена. Для бега и города.', kk: 'Жеңіл жүгіру кроссовкасы: дем алатын беті және серпімді көбік. Жүгіру мен қалаға.' },
];
export const byId = (id: string) => COLORS.find(c => c.id === id);
export const SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
// EU / RU / foot length (cm) — the usual approximate chart
export const CHART: [number, number, number][] = [[36, 35, 23], [37, 36, 23.5], [38, 37, 24.5], [39, 38, 25], [40, 39, 25.5], [41, 40, 26.5], [42, 41, 27], [43, 42, 27.5], [44, 43, 28.5], [45, 44, 29]];
export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';

const ru = {
  skip: 'Перейти к содержанию', langLabel: 'Язык сайта', demo: 'Демо-сайт', cart: 'Корзина', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню',
  nav: { colors: 'Модели', lineup: 'Коллекция', sizes: 'Размеры', order: 'Заказ' },
  hero: { kick: 'Кроссовки · Астана', l1: 'Каждый шаг —', l2: 'твой.', lead: 'Четыре модели на каждый день: ретро, баскетбольные, скейтовые и беговые. Выберите пару и размер — заказ уйдёт в WhatsApp за минуту.',
    cta1: 'Выбрать модель', cta2: 'Заказать в WhatsApp', scroll: 'Листайте' },
  feats: [['Лёгкая подошва', 'Мягко пружинит на каждом шаге'], ['Дышащий верх', 'Ноге не жарко даже летом'], ['Мягкая стелька', 'Удобно с первого дня']],
  card: { size: 'Размер (EU)', pick: 'Сначала выберите размер', add: 'В корзину', added: 'В корзине', chart: 'Таблица размеров', hint: 'Покрутите кроссовок ↔ · фигуры можно двигать', goto: 'Модель' },
  lineup: { kick: 'Коллекция', title: 'Четыре модели. Выбери свою.', look: 'Смотреть' },
  sizes: { kick: 'Размеры', title: 'Найдите свой размер', text: 'Измерьте стопу от пятки до большого пальца и сравните с таблицей. Если вы между размерами — берите больший.',
    eu: 'EU', ru: 'RU', cm: 'Длина стопы, см', note: 'Размеры примерные: это демо-магазин.' },
  bag: { kick: 'Заказ', title: 'Готово. Осталось написать.', text: 'Соберите пару в корзину и отправьте заказ в WhatsApp одним нажатием. Магазин подтвердит размер и доставку.',
    open: 'Открыть корзину', wa: 'Написать в WhatsApp', tg: 'Поделиться в Telegram', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована' },
  cartUI: { title: 'Корзина', empty: 'Пока пусто — выберите модель и размер 👟', total: 'Итого', send: 'Отправить в WhatsApp', clear: 'Очистить', close: 'Закрыть корзину',
    more: 'Добавить ещё', less: 'Убрать одну', hi: 'Здравствуйте! Хочу заказать в QADAM:', size: 'размер' },
  toast: 'Добавлено в корзину',
  footer: 'Демо-сайт для портфолио. Бренд QADAM, модели и цены вымышлены, фото сгенерированы.',
};
type Dict = typeof ru;
const kk: Dict = {
  skip: 'Мазмұнға өту', langLabel: 'Сайт тілі', demo: 'Демо-сайт', cart: 'Себет', openMenu: 'Мәзірді ашу', closeMenu: 'Мәзірді жабу',
  nav: { colors: 'Модельдер', lineup: 'Коллекция', sizes: 'Өлшемдер', order: 'Тапсырыс' },
  hero: { kick: 'Кроссовкалар · Астана', l1: 'Әр қадам —', l2: 'сенікі.', lead: 'Күнделікті киюге төрт модель: ретро, баскетбол, скейт және жүгіру. Жұп пен өлшемді таңдаңыз — тапсырыс бір минутта WhatsApp-қа кетеді.',
    cta1: 'Модель таңдау', cta2: 'WhatsApp арқылы тапсырыс', scroll: 'Төмен' },
  feats: [['Жеңіл табан', 'Әр қадамда жұмсақ серіппелейді'], ['Дем алатын беті', 'Жазда да аяқ ысымайды'], ['Жұмсақ ұлтарақ', 'Бірінші күннен ыңғайлы']],
  card: { size: 'Өлшемі (EU)', pick: 'Алдымен өлшемді таңдаңыз', add: 'Себетке', added: 'Себетте', chart: 'Өлшемдер кестесі', hint: 'Кроссовканы бұраңыз ↔ · пішіндерді жылжытуға болады', goto: 'Модель' },
  lineup: { kick: 'Коллекция', title: 'Төрт модель. Өзіңдікін таңда.', look: 'Көру' },
  sizes: { kick: 'Өлшемдер', title: 'Өз өлшеміңізді табыңыз', text: 'Табаныңызды өкшеден бас бармаққа дейін өлшеп, кестемен салыстырыңыз. Екі өлшемнің арасында болсаңыз — үлкенін алыңыз.',
    eu: 'EU', ru: 'RU', cm: 'Табан ұзындығы, см', note: 'Өлшемдер шамамен: бұл демо-дүкен.' },
  bag: { kick: 'Тапсырыс', title: 'Дайын. Тек жазу қалды.', text: 'Жұпты себетке салып, тапсырысты WhatsApp-қа бір басумен жіберіңіз. Дүкен өлшем мен жеткізуді растайды.',
    open: 'Себетті ашу', wa: 'WhatsApp-қа жазу', tg: 'Telegram-да бөлісу', copy: 'Сілтемені көшіру', copied: 'Сілтеме көшірілді' },
  cartUI: { title: 'Себет', empty: 'Әзірге бос — модель мен өлшемді таңдаңыз 👟', total: 'Барлығы', send: 'WhatsApp-қа жіберу', clear: 'Тазалау', close: 'Себетті жабу',
    more: 'Тағы біреу қосу', less: 'Біреуін алып тастау', hi: 'Сәлеметсіз бе! QADAM-нан тапсырыс бергім келеді:', size: 'өлшемі' },
  toast: 'Себетке қосылды',
  footer: 'Портфолиоға арналған демо-сайт. QADAM бренді, модель мен бағалар ойдан шығарылған, фотолар генерацияланған.',
};
export const T: Record<Lang, Dict> = { ru, kk };
