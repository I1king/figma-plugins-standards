# Плагины Figma — договорённости команды

Полная инструкция по репозиторию, чеклист для коллег и **рефакторинг существующих плагинов** — в [`README.md`](README.md).

**Как работать с ИИ (Cursor / Claude), настройки и промпты для нетехнических коллег** — в [`docs/workflow-cursor-claude.md`](docs/workflow-cursor-claude.md).

- **UI:** только [FigUI3](https://github.com/rogie/figui3) (`@rogieking/figui3`). Правила для Cursor лежат в `.cursor/rules/` — копируйте папку `.cursor` в корень каждого репозитория плагина, чтобы агент и разработчики придерживались одного стандарта.
- **Макеты размеров и шаблонов:** [файл «Плагинаторная» в Figma](https://www.figma.com/design/1Gnnaq8BhHvfm4lT2JPv26/%D0%9F%D0%BB%D0%B0%D0%B3%D0%B8%D0%BD%D0%B0%D1%82%D0%BE%D1%80%D0%BD%D0%B0%D1%8F?node-id=947-514) — секция с шаблонами; при изменении размеров обновляйте `manifest` (`width`/`height` у `ui`) в коде. Ориентиры px: `examples/manifest-snippets.json`.
- **Навигация «внутрь / назад»:** не в библиотеке — стек экранов или роутер в приложении; см. `.cursor/rules/figma-plugin-navigation.mdc`. Примеры со стеком из **трёх экранов:** ваниль — `examples/plugin-shell/`; **React + Vite + FigUI3** — `examples/plugin-ui-react/` (`npm install`, `npm run dev`).
- **Иконки:** inline SVG + `currentColor`, см. `.cursor/rules/figma-plugin-icons.mdc` и кнопку «Назад» в `examples/plugin-shell/index.html`.
