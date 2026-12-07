# «Дән» — премиальный сайт кофейни (демо для портфолио)

React + TypeScript + Tailwind + Framer Motion + GSAP. Сборка кладёт готовый сайт в `docs/coffee/` (GitHub Pages: https://manszhyyy.github.io/V-deo/coffee/).

- Запуск сборки: `npm install && npm run build`.
- Все данные кафе — в `src/data.ts`: название, телефон WhatsApp, Instagram, адрес, часы, точка на карте, меню (RU/KZ), тексты.
  Для настоящего клиента заполни `CAFE.*` и поставь `demo: false` — пропадут пометки «демо», появятся адрес, часы и метка на карте.
- Фото: Unsplash (общие с примером «Пенка», лежат в `docs/cafe/img/`).
- Без телефона кнопка WhatsApp открывает выбор контакта; с телефоном заказ уходит прямо в кафе.
