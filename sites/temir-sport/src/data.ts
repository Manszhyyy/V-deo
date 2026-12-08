// DEMO: a portfolio sample. TEMIR, the products and the prices are made up (no real brand); the jars are drawn in 3D by the site itself.
export const SHOP = {
  name: 'TEMIR',
  demo: true,
  phone: null as string | null, // e.g. '77001234567' — orders go straight to this WhatsApp
  url: 'https://manszhyyy.github.io/V-deo/sport/',
};
export type Lang = 'ru' | 'kk';
export type Cat = 'protein' | 'gainer' | 'amino' | 'health';
export type Goal = 'mass' | 'dry' | 'power' | 'health';
// a product: label colour, ink on the label, lid colour; packs = [label, price]
export type Product = { id: string; name: string; sub: { ru: string; kk: string }; cat: Cat; goals: Goal[]; color: string; ink: string; lid: string;
  flavors: { ru: string; kk: string }[]; packs: [string, number][]; ru: string; kk: string };
const F = (ru: string, kk: string) => ({ ru, kk });
export const PRODUCTS: Product[] = [
  { id: 'whey', name: 'WHEY', sub: F('сывороточный протеин', 'сарысу протеині'), cat: 'protein', goals: ['mass', 'power'], color: '#c8231f', ink: '#fff6e8', lid: '#1a1a1e',
    flavors: [F('Шоколад', 'Шоколад'), F('Ваниль', 'Ваниль'), F('Клубника', 'Құлпынай')], packs: [['900 г', 18900], ['2 кг', 34900]],
    ru: '24 г белка в порции. Для роста мышц и восстановления после тренировки.', kk: 'Бір порцияда 24 г ақуыз. Бұлшықет өсуі мен жаттығудан кейін қалпына келу үшін.' },
  { id: 'isolate', name: 'ISOLATE', sub: F('изолят протеина', 'протеин изоляты'), cat: 'protein', goals: ['dry'], color: '#1f4fa8', ink: '#ffffff', lid: '#f4f1ea',
    flavors: [F('Ваниль', 'Ваниль'), F('Печенье', 'Печенье')], packs: [['900 г', 24900]],
    ru: 'Почти без жира и сахара. Для сушки и рельефа.', kk: 'Майы мен қанты жоқтың қасы. Кептіру мен рельеф үшін.' },
  { id: 'gainer', name: 'MASS', sub: F('гейнер для массы', 'салмаққа арналған гейнер'), cat: 'gainer', goals: ['mass'], color: '#e8a020', ink: '#1a1208', lid: '#1a1a1e',
    flavors: [F('Шоколад', 'Шоколад'), F('Банан', 'Банан')], packs: [['3 кг', 26900]],
    ru: 'Белки и углеводы для тех, кому трудно набрать вес.', kk: 'Салмақ қосу қиын адамдарға ақуыз бен көмірсу.' },
  { id: 'creatine', name: 'CREATINE', sub: F('креатин моногидрат', 'креатин моногидраты'), cat: 'amino', goals: ['power', 'mass'], color: '#f4f1ea', ink: '#141414', lid: '#c8231f',
    flavors: [F('Без вкуса', 'Дәмсіз')], packs: [['300 г', 9900], ['500 г', 14900]],
    ru: 'Больше силы и выносливости. 5 г в день.', kk: 'Күш пен төзімділік артады. Күніне 5 г.' },
  { id: 'bcaa', name: 'BCAA', sub: F('аминокислоты 2:1:1', 'аминқышқылдар 2:1:1'), cat: 'amino', goals: ['dry', 'power'], color: '#2aa86a', ink: '#ffffff', lid: '#1a1a1e',
    flavors: [F('Арбуз', 'Қарбыз'), F('Лимон', 'Лимон')], packs: [['400 г', 11900]],
    ru: 'Защищают мышцы на сушке, легко пьются во время тренировки.', kk: 'Кептіру кезінде бұлшықетті қорғайды, жаттығуда ішуге оңай.' },
  { id: 'pre', name: 'PRE-WORKOUT', sub: F('предтреник', 'жаттығу алдындағы'), cat: 'amino', goals: ['power'], color: '#d8187a', ink: '#ffffff', lid: '#1a1a1e',
    flavors: [F('Кола', 'Кола'), F('Зелёное яблоко', 'Жасыл алма')], packs: [['300 г', 13900]],
    ru: 'Заряд энергии за 20 минут до тренировки.', kk: 'Жаттығудан 20 минут бұрын қуат береді.' },
  { id: 'omega', name: 'OMEGA-3', sub: F('рыбий жир, 120 капсул', 'балық майы, 120 капсула'), cat: 'health', goals: ['health'], color: '#e8c040', ink: '#1a1208', lid: '#1f4fa8',
    flavors: [F('Капсулы', 'Капсула')], packs: [['120 капс.', 7900]],
    ru: 'Для сердца, суставов и концентрации.', kk: 'Жүрекке, буындарға және зейінге.' },
  { id: 'multi', name: 'MULTI', sub: F('витамины, 90 таблеток', 'дәрумендер, 90 таблетка'), cat: 'health', goals: ['health'], color: '#ff7a3a', ink: '#ffffff', lid: '#f4f1ea',
    flavors: [F('Таблетки', 'Таблетка')], packs: [['90 таб.', 6900]],
    ru: 'Витамины и минералы на каждый день.', kk: 'Күнделікті дәрумендер мен минералдар.' },
  { id: 'collagen', name: 'COLLAGEN', sub: F('коллаген + витамин C', 'коллаген + C дәрумені'), cat: 'health', goals: ['health'], color: '#f0a0b0', ink: '#3a1420', lid: '#f4f1ea',
    flavors: [F('Без вкуса', 'Дәмсіз')], packs: [['300 г', 10900]],
    ru: 'Для связок, суставов и кожи.', kk: 'Байламдарға, буындарға және теріге.' },
  { id: 'carnitine', name: 'L-CARNITINE', sub: F('л-карнитин', 'л-карнитин'), cat: 'amino', goals: ['dry'], color: '#6a3ad8', ink: '#ffffff', lid: '#1a1a1e',
    flavors: [F('Ягоды', 'Жидек')], packs: [['300 г', 8900]],
    ru: 'Помогает на кардио и сушке.', kk: 'Кардио мен кептіруде көмектеседі.' },
];
export const byId = (id: string) => PRODUCTS.find(p => p.id === id);
export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';
export const HERO = ['whey', 'creatine', 'isolate', 'pre', 'gainer', 'bcaa', 'omega'];

const ru = {
  skip: 'Перейти к содержанию', langLabel: 'Язык сайта', demo: 'Демо-сайт', cart: 'Корзина',
  nav: { goals: 'Цели', catalog: 'Каталог', order: 'Заказ' },
  hero: { kick: 'Спортивное питание · Астана', title: 'Сила, которую видно', pick: 'Выбрать', drag: '← крути банки →', prev: 'Предыдущий', next: 'Следующий' },
  ring: 'TEMIR · СИЛА · МАССА · ЭНЕРГИЯ · ',
  goals: { kick: 'Подбор за 10 секунд', title: 'Какая у тебя цель?', all: 'Все', mass: 'Масса', dry: 'Сушка', power: 'Сила', health: 'Здоровье' },
  catalog: { kick: 'Каталог', title: 'Всё для зала', flavor: 'Вкус', pack: 'Фасовка', add: 'В корзину', added: 'Добавлено', close: 'Закрыть', from: 'от' },
  why: [['Оригинал', 'Только проверенные поставщики'], ['Доставка', 'По Астане за день'], ['Kaspi', 'Оплата удобным способом'], ['Подскажем', 'Поможем подобрать под цель']],
  cartUI: { title: 'Корзина', empty: 'Пока пусто — выберите товар 💪', total: 'Итого', send: 'Заказать в WhatsApp', clear: 'Очистить', more: 'Добавить', less: 'Убрать', hi: 'Здравствуйте! Хочу заказать в TEMIR:', pay: 'Оплачу через Kaspi.' },
  order: { kick: 'Как заказать', title: 'Три шага до заказа', steps: [['Выбери', 'Товар, вкус и фасовку'], ['Отправь', 'Заказ уйдёт в WhatsApp готовым сообщением'], ['Оплати', 'Через Kaspi — магазин подтвердит и привезёт']] },
  toast: 'Добавлено в корзину',
  footer: 'Демо-сайт для портфолио. Бренд TEMIR и товары вымышлены. БАД не является лекарством.',
};
const kk: typeof ru = {
  skip: 'Мазмұнға өту', langLabel: 'Сайт тілі', demo: 'Демо-сайт', cart: 'Себет',
  nav: { goals: 'Мақсат', catalog: 'Каталог', order: 'Тапсырыс' },
  hero: { kick: 'Спорттық тамақ · Астана', title: 'Көзге көрінетін күш', pick: 'Таңдау', drag: '← банкаларды айналдыр →', prev: 'Алдыңғы', next: 'Келесі' },
  ring: 'TEMIR · КҮШ · САЛМАҚ · ҚУАТ · ',
  goals: { kick: '10 секундта таңдау', title: 'Мақсатың қандай?', all: 'Барлығы', mass: 'Салмақ', dry: 'Кептіру', power: 'Күш', health: 'Денсаулық' },
  catalog: { kick: 'Каталог', title: 'Залға керектің бәрі', flavor: 'Дәмі', pack: 'Көлемі', add: 'Себетке', added: 'Қосылды', close: 'Жабу', from: 'бастап' },
  why: [['Түпнұсқа', 'Тек сенімді жеткізушілер'], ['Жеткізу', 'Астана бойынша бір күнде'], ['Kaspi', 'Ыңғайлы төлем'], ['Кеңес береміз', 'Мақсатқа қарай таңдаймыз']],
  cartUI: { title: 'Себет', empty: 'Әзірге бос — тауар таңдаңыз 💪', total: 'Барлығы', send: 'WhatsApp-та тапсырыс беру', clear: 'Тазалау', more: 'Қосу', less: 'Алып тастау', hi: 'Сәлеметсіз бе! TEMIR-ден тапсырыс бергім келеді:', pay: 'Kaspi арқылы төлеймін.' },
  order: { kick: 'Қалай тапсырыс беру', title: 'Тапсырысқа үш қадам', steps: [['Таңда', 'Тауар, дәм және көлем'], ['Жібер', 'Тапсырыс WhatsApp-қа дайын хабарлама болып кетеді'], ['Төле', 'Kaspi арқылы — дүкен растап, жеткізеді']] },
  toast: 'Себетке қосылды',
  footer: 'Портфолиоға арналған демо-сайт. TEMIR бренді мен тауарлар ойдан шығарылған. ББҚ дәрі емес.',
};
export const T = { ru, kk };
