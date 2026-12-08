// DEMO: a portfolio sample. SÁN, the clothes and the prices are made up; the garments are drawn as vectors (any colour), no photos.
import type { Kind } from './Garment';
export const SHOP = { name: 'SÁN', demo: true, phone: null as string | null, url: 'https://manszhyyy.github.io/V-deo/boutique/' };
export type Lang = 'ru' | 'kk';
export type Item = { id: string; kind: Kind; name: { ru: string; kk: string }; price: number; colors: [string, string, { ru: string; kk: string }][]; ru: string; kk: string };
const N = (ru: string, kk: string) => ({ ru, kk });
export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
export const ITEMS: Item[] = [
  { id: 'trench', kind: 'trench', name: N('Тренч', 'Тренч'), price: 42900, colors: [['beige', '#cdb48c', N('Бежевый', 'Беж')], ['olive', '#6f7348', N('Олива', 'Зәйтүн')], ['black', '#1e1e22', N('Чёрный', 'Қара')]], ru: 'Классический тренч с поясом. На весну и осень.', kk: 'Белбеуі бар классикалық тренч. Көктем мен күзге.' },
  { id: 'dress', kind: 'dress', name: N('Платье миди', 'Миди көйлек'), price: 24900, colors: [['red', '#c8262e', N('Красный', 'Қызыл')], ['black', '#1e1e22', N('Чёрный', 'Қара')], ['sage', '#9fb39a', N('Шалфей', 'Шалфей')]], ru: 'Струящееся платье миди с мягким силуэтом.', kk: 'Жұмсақ силуэтті ағылған миди көйлек.' },
  { id: 'blouse', kind: 'blouse', name: N('Блуза из шёлка', 'Жібек блуза'), price: 18900, colors: [['milk', '#f1ece2', N('Молочный', 'Сүтті')], ['sky', '#a9c4e0', N('Голубой', 'Көгілдір')], ['rose', '#e8b4b8', N('Пудровый', 'Ұнтақ')]], ru: 'Лёгкая блуза: в офис и на вечер.', kk: 'Жеңіл блуза: кеңсеге де, кешке де.' },
  { id: 'vest', kind: 'vest', name: N('Жилет', 'Жилет'), price: 15900, colors: [['red', '#b8232b', N('Красный', 'Қызыл')], ['black', '#1e1e22', N('Чёрный', 'Қара')], ['cream', '#e9dfcc', N('Кремовый', 'Кремді')]], ru: 'Трикотажный жилет — главный акцент образа.', kk: 'Трикотаж жилет — бейненің басты екпіні.' },
  { id: 'coat', kind: 'coat', name: N('Пальто', 'Пальто'), price: 54900, colors: [['camel', '#b07d4f', N('Кэмел', 'Кэмел')], ['grey', '#8d8f94', N('Серый', 'Сұр')], ['navy', '#25324f', N('Тёмно-синий', 'Қою көк')]], ru: 'Тёплое пальто из шерсти, длина ниже колена.', kk: 'Жүннен тігілген жылы пальто, тізеден төмен.' },
  { id: 'skirt', kind: 'skirt', name: N('Юбка плиссе', 'Плиссе юбка'), price: 16900, colors: [['green', '#2f6b4f', N('Изумруд', 'Зүмірет')], ['milk', '#f1ece2', N('Молочный', 'Сүтті')], ['black', '#1e1e22', N('Чёрный', 'Қара')]], ru: 'Плиссированная юбка миди, красиво двигается при ходьбе.', kk: 'Плиссе миди юбка, жүргенде әдемі қозғалады.' },
  { id: 'cardigan', kind: 'cardigan', name: N('Кардиган', 'Кардиган'), price: 19900, colors: [['oat', '#d8c7a8', N('Овсяный', 'Сұлы')], ['choco', '#5a3a2a', N('Шоколад', 'Шоколад')], ['lilac', '#b9a6cf', N('Лаванда', 'Лаванда')]], ru: 'Мягкий кардиган крупной вязки.', kk: 'Ірі тоқылған жұмсақ кардиган.' },
  { id: 'top', kind: 'top', name: N('Топ', 'Топ'), price: 8900, colors: [['white', '#f7f5f0', N('Белый', 'Ақ')], ['black', '#1e1e22', N('Чёрный', 'Қара')], ['peach', '#f0b493', N('Персик', 'Шабдалы')]], ru: 'Базовый топ на каждый день.', kk: 'Күнделікті базалық топ.' },
];
export const byId = (id: string) => ITEMS.find(i => i.id === id);
export const fmt = (n: number) => n.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₸';
const ru = {
  skip: 'Перейти к содержанию', langLabel: 'Язык сайта', demo: 'Демо-сайт', bag: 'Корзина',
  kick: 'Новая коллекция · Астана', hint: 'Наведите или нажмите на вещь', back: 'Назад к вешалке', color: 'Цвет', size: 'Размер', add: 'В корзину', added: 'Добавлено', pick: 'Выберите размер',
  cartUI: { title: 'Корзина', empty: 'Пока пусто — выберите вещь на вешалке', total: 'Итого', send: 'Заказать в WhatsApp', clear: 'Очистить', close: 'Закрыть', hi: 'Здравствуйте! Хочу заказать в SÁN:', pay: 'Оплачу через Kaspi.' },
  info: [['Примерка', 'Привезём 2–3 размера на выбор'], ['Доставка', 'По Астане в день заказа'], ['Kaspi', 'Оплата удобным способом']],
  footer: 'Демо-сайт для портфолио. Бренд SÁN, вещи и цены вымышлены.',
};
const kk: typeof ru = {
  skip: 'Мазмұнға өту', langLabel: 'Сайт тілі', demo: 'Демо-сайт', bag: 'Себет',
  kick: 'Жаңа коллекция · Астана', hint: 'Затты меңзеңіз немесе басыңыз', back: 'Ілгішке оралу', color: 'Түсі', size: 'Өлшемі', add: 'Себетке', added: 'Қосылды', pick: 'Өлшемді таңдаңыз',
  cartUI: { title: 'Себет', empty: 'Әзірге бос — ілгіштен зат таңдаңыз', total: 'Барлығы', send: 'WhatsApp-та тапсырыс беру', clear: 'Тазалау', close: 'Жабу', hi: 'Сәлеметсіз бе! SÁN-нан тапсырыс бергім келеді:', pay: 'Kaspi арқылы төлеймін.' },
  info: [['Киіп көру', '2–3 өлшемді таңдауға әкелеміз'], ['Жеткізу', 'Астана бойынша сол күні'], ['Kaspi', 'Ыңғайлы төлем']],
  footer: 'Портфолиоға арналған демо-сайт. SÁN бренді, заттар мен бағалар ойдан шығарылған.',
};
export const T = { ru, kk };
