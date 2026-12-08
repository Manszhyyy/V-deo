// DEMO: a portfolio sample. SÁN, the clothes and the prices are made up; the photos are generated product shots (no real brand), cut out of their backdrop.
export const SHOP = { name: 'SÁN', demo: true, phone: null as string | null, url: 'https://manszhyyy.github.io/V-deo/boutique/', insta: null as string | null };
export type Lang = 'ru' | 'kk';
export type Cat = 'top' | 'outer' | 'suit' | 'bottom';
// colours: [key, tint or null (= the photo as is), name]; a tint dyes the garment (works on light fabrics)
export type Item = { id: string; img: string; cat: Cat; name: { ru: string; kk: string }; price: number; rail: boolean; clip?: boolean;
  colors: [string, string | null, { ru: string; kk: string }][]; ru: string; kk: string; fit: { ru: string; kk: string }; care: { ru: string; kk: string } };
const N = (ru: string, kk: string) => ({ ru, kk });
const COTTON = N('Хлопок 100%. Стирка при 30°, не отбеливать.', 'Мақта 100%. 30° жуу, ағартпау.');
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
export const ITEMS: Item[] = [
  { id: 'hoodie', img: 'cut-c-hoodie.webp', cat: 'top', name: N('Худи оверсайз', 'Оверсайз худи'), price: 19900, rail: true, colors: [['black', null, N('Чёрный', 'Қара')]],
    ru: 'Плотное худи свободного кроя с глубоким капюшоном и карманом-кенгуру.', kk: 'Терең күләпарасы мен кенгуру қалтасы бар еркін пішімді тығыз худи.', fit: N('Оверсайз — берите свой размер', 'Оверсайз — өз өлшеміңізді алыңыз'), care: COTTON },
  { id: 'puffer', img: 'cut-c-puffer.webp', cat: 'outer', name: N('Пуховик короткий', 'Қысқа пуховик'), price: 39900, rail: true, colors: [['black', null, N('Чёрный', 'Қара')]],
    ru: 'Тёплый короткий пуховик до −25°. Высокий воротник, молния до подбородка.', kk: '−25°-қа дейін жылы қысқа пуховик. Биік жаға.', fit: N('Прямой крой', 'Тік пішім'), care: N('Деликатная стирка при 30°.', '30° нәзік жуу.') },
  { id: 'tee', img: 'cut-c-tee.webp', cat: 'top', name: N('Футболка базовая', 'Базалық футболка'), price: 7900, rail: true,
    colors: [['white', null, N('Белый', 'Ақ')], ['sand', '#d8c09a', N('Песочный', 'Құм')], ['sage', '#a8bfa0', N('Шалфей', 'Шалфей')], ['sky', '#a9c4e0', N('Голубой', 'Көгілдір')]],
    ru: 'Футболка из плотного хлопка, не просвечивает и держит форму.', kk: 'Тығыз мақтадан футболка, мөлдірмейді, пішінін сақтайды.', fit: N('Свободный крой', 'Еркін пішім'), care: COTTON },
  { id: 'set', img: 'cut-c-set.webp', cat: 'suit', name: N('Костюм: худи + брюки', 'Костюм: худи + шалбар'), price: 24900, rail: true,
    colors: [['grey', null, N('Серый', 'Сұр')], ['camel', '#c9a37a', N('Кэмел', 'Кэмел')], ['blue', '#8fa8c8', N('Синий', 'Көк')]],
    ru: 'Тёплый костюм из футера: худи и брюки на манжетах.', kk: 'Футерден жылы костюм: худи мен манжетті шалбар.', fit: N('Свободный крой', 'Еркін пішім'), care: COTTON },
  { id: 'shorts', img: 'cut-c-shorts.webp', cat: 'bottom', name: N('Шорты спортивные', 'Спорт шорты'), price: 8900, rail: true, clip: true,
    colors: [['grey', null, N('Серый', 'Сұр')], ['olive', '#9aa070', N('Олива', 'Зәйтүн')], ['sand', '#d2b88e', N('Песочный', 'Құм')]],
    ru: 'Лёгкие шорты на резинке со шнурком — для зала и лета.', kk: 'Бауы бар жеңіл шорты — зал мен жазға.', fit: N('Стандартный крой', 'Стандарт пішім'), care: COTTON },
  { id: 'thermal', img: 'cut-c-thermal.webp', cat: 'top', name: N('Термобельё', 'Термокиім'), price: 12900, rail: true, colors: [['black', null, N('Чёрный', 'Қара')]],
    ru: 'Комплект: кофта и легинсы. Тепло под любой одеждой зимой.', kk: 'Жиынтық: кофта мен леггинс. Қыста кез келген киімнің астына жылы.', fit: N('Облегающий крой', 'Денеге жабысатын пішім'), care: N('Стирка при 30°, без сушилки.', '30° жуу, кептіргішсіз.') },
  { id: 'tracksuit', img: 'cut-c-tracksuit.webp', cat: 'suit', name: N('Спортивный костюм', 'Спорт костюмі'), price: 29900, rail: true, colors: [['navy', null, N('Тёмно-синий', 'Қою көк')]],
    ru: 'Олимпийка на молнии и брюки. Классика, которая не выходит из моды.', kk: 'Сыдырмалы олимпийка мен шалбар. Ескірмейтін классика.', fit: N('Прямой крой', 'Тік пішім'), care: COTTON },
  { id: 'joggers', img: 'cut-c-joggers.webp', cat: 'bottom', name: N('Джоггеры', 'Джоггерлер'), price: 14900, rail: false, colors: [['black', null, N('Чёрный', 'Қара')]],
    ru: 'Брюки-джоггеры на манжетах, удобно и в зал, и в город.', kk: 'Манжетті джоггер шалбар, залға да, қалаға да ыңғайлы.', fit: N('Зауженный книзу', 'Төменге қарай тарылған'), care: COTTON },
];
export const byId = (id: string) => ITEMS.find(i => i.id === id);
export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';
export const CHART: [string, string, string, string][] = [['XS', '42', '82–86', '64–68'], ['S', '44', '86–90', '68–72'], ['M', '46', '90–94', '72–76'], ['L', '48', '94–98', '76–80'], ['XL', '50', '98–102', '80–84']];

const ru = {
  skip: 'Перейти к содержанию', langLabel: 'Язык сайта', demo: 'Демо-сайт', bag: 'Корзина', menu: 'Меню',
  nav: { home: 'Главная', catalog: 'Каталог', about: 'О нас', checkout: 'Корзина' },
  kick: 'Новая коллекция · Астана', hint: 'Наведите или нажмите на вещь', all: 'Смотреть весь каталог',
  home: { newTitle: 'Новинки недели', catsTitle: 'Категории', aboutTitle: 'Одежда, в которой удобно жить', aboutText: 'Базовые вещи из плотных тканей: худи, костюмы, футболки и верхняя одежда. Привезём на примерку по Астане — оплата только за то, что подошло.' },
  cats: { all: 'Все', top: 'Верх', outer: 'Куртки', suit: 'Костюмы', bottom: 'Низ' },
  sort: { label: 'Сортировка', pop: 'Популярные', cheap: 'Сначала дешевле', exp: 'Сначала дороже' },
  item: { back: 'Назад', color: 'Цвет', size: 'Размер', chart: 'Таблица размеров', add: 'В корзину', added: 'Добавлено', pick: 'Выберите размер', fit: 'Посадка', care: 'Уход', with: 'С этим носят', chartCols: ['Размер', 'RU', 'Грудь, см', 'Талия, см'] },
  checkout: { title: 'Оформление заказа', empty: 'Корзина пуста — загляните в каталог', name: 'Имя', phone: 'Телефон', delivery: 'Получение', pickup: 'Самовывоз', courier: 'Курьер по Астане', address: 'Адрес доставки', note: 'Комментарий', send: 'Отправить заказ в WhatsApp', total: 'Итого', clear: 'Очистить', fill: 'Заполните имя и телефон', pay: 'Оплата через Kaspi после подтверждения' },
  cartUI: { hi: 'Здравствуйте! Хочу заказать в SÁN:', total: 'Итого', pay: 'Оплачу через Kaspi.' },
  about: { title: 'О магазине', text: 'SÁN — магазин базовой одежды в Астане. Подбираем вещи, которые носятся годами: плотный хлопок, аккуратные швы, спокойные цвета.', hours: 'Часы работы', hoursV: 'Каждый день 10:00–20:00', addr: 'Адрес', addrV: 'Астана (адрес появится у реального магазина)', contact: 'Связаться', write: 'Написать в WhatsApp' },
  tag: { top: 'NEW COLLECTION', from: 'от', hint: 'потяните этикетку' },
  receipt: { title: 'Ваш чек', total: 'ИТОГО', thanks: 'Спасибо за заказ', pcs: 'шт' },
  info: [['Примерка', 'Привезём 2–3 размера на выбор'], ['Доставка', 'По Астане в день заказа'], ['Kaspi', 'Оплата удобным способом']],
  footer: 'Демо-сайт для портфолио. Бренд SÁN, вещи и цены вымышлены, фото сгенерированы.',
};
const kk: typeof ru = {
  skip: 'Мазмұнға өту', langLabel: 'Сайт тілі', demo: 'Демо-сайт', bag: 'Себет', menu: 'Мәзір',
  nav: { home: 'Басты', catalog: 'Каталог', about: 'Біз туралы', checkout: 'Себет' },
  kick: 'Жаңа коллекция · Астана', hint: 'Затты меңзеңіз немесе басыңыз', all: 'Бүкіл каталогты көру',
  home: { newTitle: 'Апта жаңалықтары', catsTitle: 'Санаттар', aboutTitle: 'Өмір сүруге ыңғайлы киім', aboutText: 'Тығыз маталардан базалық заттар: худи, костюмдер, футболкалар және сырт киім. Астана бойынша киіп көруге әкелеміз — тек жарағанына төлейсіз.' },
  cats: { all: 'Барлығы', top: 'Үсті', outer: 'Күртелер', suit: 'Костюмдер', bottom: 'Асты' },
  sort: { label: 'Сұрыптау', pop: 'Танымал', cheap: 'Арзанынан', exp: 'Қымбатынан' },
  item: { back: 'Артқа', color: 'Түсі', size: 'Өлшемі', chart: 'Өлшемдер кестесі', add: 'Себетке', added: 'Қосылды', pick: 'Өлшемді таңдаңыз', fit: 'Отыруы', care: 'Күтім', with: 'Мұнымен киеді', chartCols: ['Өлшем', 'RU', 'Кеуде, см', 'Бел, см'] },
  checkout: { title: 'Тапсырысты рәсімдеу', empty: 'Себет бос — каталогқа қараңыз', name: 'Аты', phone: 'Телефон', delivery: 'Алу тәсілі', pickup: 'Өзі алып кету', courier: 'Астана бойынша курьер', address: 'Жеткізу мекенжайы', note: 'Пікір', send: 'Тапсырысты WhatsApp-қа жіберу', total: 'Барлығы', clear: 'Тазалау', fill: 'Атыңыз бен телефонды толтырыңыз', pay: 'Растағаннан кейін Kaspi арқылы төлем' },
  cartUI: { hi: 'Сәлеметсіз бе! SÁN-нан тапсырыс бергім келеді:', total: 'Барлығы', pay: 'Kaspi арқылы төлеймін.' },
  about: { title: 'Дүкен туралы', text: 'SÁN — Астанадағы базалық киім дүкені. Жылдар бойы киілетін заттарды таңдаймыз: тығыз мақта, ұқыпты тігіс, байсалды түстер.', hours: 'Жұмыс уақыты', hoursV: 'Күн сайын 10:00–20:00', addr: 'Мекенжай', addrV: 'Астана (нақты дүкенде мекенжай болады)', contact: 'Байланыс', write: 'WhatsApp-қа жазу' },
  tag: { top: 'NEW COLLECTION', from: 'бастап', hint: 'этикетканы тартыңыз' },
  receipt: { title: 'Сіздің чегіңіз', total: 'БАРЛЫҒЫ', thanks: 'Тапсырысыңызға рахмет', pcs: 'дана' },
  info: [['Киіп көру', '2–3 өлшемді таңдауға әкелеміз'], ['Жеткізу', 'Астана бойынша сол күні'], ['Kaspi', 'Ыңғайлы төлем']],
  footer: 'Портфолиоға арналған демо-сайт. SÁN бренді, заттар мен бағалар ойдан шығарылған, суреттер жасалған.',
};
export const T = { ru, kk };
