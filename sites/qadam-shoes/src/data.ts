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
  bg: string; floor: string; ink: string; giant: string; dark?: boolean; decor: [string, string];
  ru: string; kk: string;
};
export const MODEL = 'QADAM 01';
export const COLORS: Color[] = [
  { id: 'sand', name: 'SAND', img: 'sand', price: 42900, bg: '#fad5a7', floor: '#fad6aa', ink: '#3b2414', giant: '#efb879', decor: ['peach', 'peach2'],
    ru: 'Тёплый песочный нубук и кремовая кожа. Подходит ко всему.', kk: 'Жылы құм түсті нубук пен кремді былғары. Барлығына жарасады.' },
  { id: 'crimson', name: 'CRIMSON', img: 'crimson', price: 42900, bg: '#871a26', floor: '#811e29', ink: '#fff1ee', giant: '#a3222f', dark: true, decor: ['cherry', 'cherry2'],
    ru: 'Насыщенный красный замш. Для тех, кого видно издалека.', kk: 'Қанық қызыл замша. Алыстан көрінгісі келетіндерге.' },
  { id: 'night', name: 'NIGHT', img: 'night', price: 44900, bg: '#1f2024', floor: '#2a2b30', ink: '#f2f2f2', giant: '#2c2d33', dark: true, decor: ['berry', 'berry2'],
    ru: 'Матовая чёрная кожа и графитовый замш. Строго и смело.', kk: 'Күңгірт қара былғары және графит замша. Қатаң әрі батыл.' },
  { id: 'glacier', name: 'GLACIER', img: 'glacier', price: 42900, bg: '#b1dff0', floor: '#d3f4fc', ink: '#0f2d3a', giant: '#9dd2e6', decor: ['ice', 'ice2'],
    ru: 'Ледяная голубая сетка и белая кожа. Лёгкие, как воздух.', kk: 'Мұздай көгілдір тор және ақ былғары. Ауадай жеңіл.' },
];
export const byId = (id: string) => COLORS.find(c => c.id === id);
export const SIZES = [36, 37, 38, 39, 40, 41, 42, 43, 44, 45];
// EU / RU / foot length (cm) — the usual approximate chart
export const CHART: [number, number, number][] = [[36, 35, 23], [37, 36, 23.5], [38, 37, 24.5], [39, 38, 25], [40, 39, 25.5], [41, 40, 26.5], [42, 41, 27], [43, 42, 27.5], [44, 43, 28.5], [45, 44, 29]];
export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';

const ru = {
  skip: 'Перейти к содержанию', langLabel: 'Язык сайта', demo: 'Демо-сайт', cart: 'Корзина', openMenu: 'Открыть меню', closeMenu: 'Закрыть меню',
  nav: { colors: 'Расцветки', lineup: 'Коллекция', sizes: 'Размеры', order: 'Заказ' },
  hero: { kick: 'Кроссовки · Астана', l1: 'Каждый шаг —', l2: 'твой.', lead: 'QADAM 01 — лёгкие кроссовки на каждый день. Четыре расцветки, мягкая подошва и заказ в WhatsApp за минуту.',
    cta1: 'Выбрать расцветку', cta2: 'Заказать в WhatsApp', scroll: 'Листайте' },
  feats: [['Лёгкая подошва', 'Мягко пружинит на каждом шаге'], ['Дышащий верх', 'Ноге не жарко даже летом'], ['Мягкая стелька', 'Удобно с первого дня']],
  card: { size: 'Размер (EU)', pick: 'Сначала выберите размер', add: 'В корзину', added: 'В корзине', chart: 'Таблица размеров', hint: 'Покрутите кроссовок ↔ · фрукты можно двигать', goto: 'Расцветка' },
  lineup: { kick: 'Коллекция', title: 'Четыре характера. Одна пара.', look: 'Смотреть' },
  sizes: { kick: 'Размеры', title: 'Найдите свой размер', text: 'Измерьте стопу от пятки до большого пальца и сравните с таблицей. Если вы между размерами — берите больший.',
    eu: 'EU', ru: 'RU', cm: 'Длина стопы, см', note: 'Размеры примерные: это демо-магазин.' },
  bag: { kick: 'Заказ', title: 'Готово. Осталось написать.', text: 'Соберите пару в корзину и отправьте заказ в WhatsApp одним нажатием. Магазин подтвердит размер и доставку.',
    open: 'Открыть корзину', wa: 'Написать в WhatsApp', tg: 'Поделиться в Telegram', copy: 'Скопировать ссылку', copied: 'Ссылка скопирована' },
  cartUI: { title: 'Корзина', empty: 'Пока пусто — выберите расцветку и размер 👟', total: 'Итого', send: 'Отправить в WhatsApp', clear: 'Очистить', close: 'Закрыть корзину',
    more: 'Добавить ещё', less: 'Убрать одну', hi: 'Здравствуйте! Хочу заказать в QADAM:', size: 'размер' },
  toast: 'Добавлено в корзину',
  footer: 'Демо-сайт для портфолио. Бренд QADAM, модель и цены вымышлены, фото сгенерированы.',
};
type Dict = typeof ru;
const kk: Dict = {
  skip: 'Мазмұнға өту', langLabel: 'Сайт тілі', demo: 'Демо-сайт', cart: 'Себет', openMenu: 'Мәзірді ашу', closeMenu: 'Мәзірді жабу',
  nav: { colors: 'Түстер', lineup: 'Коллекция', sizes: 'Өлшемдер', order: 'Тапсырыс' },
  hero: { kick: 'Кроссовкалар · Астана', l1: 'Әр қадам —', l2: 'сенікі.', lead: 'QADAM 01 — күнделікті киюге арналған жеңіл кроссовкалар. Төрт түс, жұмсақ табан және WhatsApp арқылы бір минутта тапсырыс.',
    cta1: 'Түсін таңдау', cta2: 'WhatsApp арқылы тапсырыс', scroll: 'Төмен' },
  feats: [['Жеңіл табан', 'Әр қадамда жұмсақ серіппелейді'], ['Дем алатын беті', 'Жазда да аяқ ысымайды'], ['Жұмсақ ұлтарақ', 'Бірінші күннен ыңғайлы']],
  card: { size: 'Өлшемі (EU)', pick: 'Алдымен өлшемді таңдаңыз', add: 'Себетке', added: 'Себетте', chart: 'Өлшемдер кестесі', hint: 'Кроссовканы бұраңыз ↔ · жемістерді жылжытуға болады', goto: 'Түс' },
  lineup: { kick: 'Коллекция', title: 'Төрт мінез. Бір жұп.', look: 'Көру' },
  sizes: { kick: 'Өлшемдер', title: 'Өз өлшеміңізді табыңыз', text: 'Табаныңызды өкшеден бас бармаққа дейін өлшеп, кестемен салыстырыңыз. Екі өлшемнің арасында болсаңыз — үлкенін алыңыз.',
    eu: 'EU', ru: 'RU', cm: 'Табан ұзындығы, см', note: 'Өлшемдер шамамен: бұл демо-дүкен.' },
  bag: { kick: 'Тапсырыс', title: 'Дайын. Тек жазу қалды.', text: 'Жұпты себетке салып, тапсырысты WhatsApp-қа бір басумен жіберіңіз. Дүкен өлшем мен жеткізуді растайды.',
    open: 'Себетті ашу', wa: 'WhatsApp-қа жазу', tg: 'Telegram-да бөлісу', copy: 'Сілтемені көшіру', copied: 'Сілтеме көшірілді' },
  cartUI: { title: 'Себет', empty: 'Әзірге бос — түс пен өлшемді таңдаңыз 👟', total: 'Барлығы', send: 'WhatsApp-қа жіберу', clear: 'Тазалау', close: 'Себетті жабу',
    more: 'Тағы біреу қосу', less: 'Біреуін алып тастау', hi: 'Сәлеметсіз бе! QADAM-нан тапсырыс бергім келеді:', size: 'өлшемі' },
  toast: 'Себетке қосылды',
  footer: 'Портфолиоға арналған демо-сайт. QADAM бренді, модель мен бағалар ойдан шығарылған, фотолар генерацияланған.',
};
export const T: Record<Lang, Dict> = { ru, kk };
