# Плагины Figma — договорённости команды

**Важно:** не просите агента в Cursor «изучи по ссылке репозиторий стандартов и примени ко всему плагину» — так часто **переписывают манифест и зависимости**, плагин перестаёт запускаться. Нужно открыть **папку плагина** и копировать только **`.cursor/rules`**, задачи — **точечно**. Подробно: [`docs/safe-agent-existing-plugin.md`](docs/safe-agent-existing-plugin.md).

Если агент **откатил FigUI3** на нативные кнопки из‑за «конфликта с iframe» — это **не автоматически** соответствие стандартам: целевой вариант — **`fig-*`**. Исключение только по согласованию с командой и с записью в README плагина; см. [`docs/figui3-iframe-troubleshooting.md`](docs/figui3-iframe-troubleshooting.md).

**Рефакторинг любого плагина без сложных промптов:** готовый текст для Cursor — [`docs/universal-refactor-playbook.md`](docs/universal-refactor-playbook.md).

Полная инструкция по репозиторию, чеклист для коллег и **рефакторинг существующих плагинов** — в [`README.md`](README.md).

**Как работать с ИИ (Cursor / Claude), настройки и промпты для нетехнических коллег** — в [`docs/workflow-cursor-claude.md`](docs/workflow-cursor-claude.md).

- **UI:** только [FigUI3](https://github.com/rogie/figui3) (`@rogieking/figui3`). Правила для Cursor лежат в `.cursor/rules/` — копируйте папку `.cursor` в корень каждого репозитория плагина, чтобы агент и разработчики придерживались одного стандарта.
- **Макеты размеров и шаблонов:** [Example в Figma](https://www.figma.com/design/m7hH17zn14IXaAkco4exaH/Example?node-id=1-908) — секция с шаблонами (XS 260, S 300, M 360, L 640, XL 960+sides). **Размер окна UI** в официальном API задаётся в **`figma.showUI(__html__, { width, height, themeColors: true })`** в main-коде, а не полями `width`/`height` внутри `manifest.json` (в манифесте `ui` — путь к HTML). Ориентиры px: `examples/ui-window-sizes.json` (это **не** манифест). Подробно: [`docs/figma-manifest.md`](docs/figma-manifest.md). Доп. ссылки — в **`figma-links.local.md`** (шаблон `figma-links.local.md.example`, файл **не в git**).
- **Навигация «внутрь / назад»:** не в библиотеке — стек экранов или роутер в приложении; см. `.cursor/rules/figma-plugin-navigation.mdc`. Примеры со стеком из **трёх экранов:** ваниль — `examples/plugin-shell/`; **React + Vite + FigUI3** — `examples/plugin-ui-react/` (`npm install`, `npm run dev`).
- **Иконки:** inline SVG + `currentColor`, см. `.cursor/rules/figma-plugin-icons.mdc` и кнопку «Назад» в `examples/plugin-shell/index.html`.

---

**Агенты (Cursor и др.):** при доработке UI плагина **сверяйся** с этим файлом и с правилами **`.cursor/rules/figui3-plugin-ui.mdc`**, **`.cursor/rules/figma-plugin-shell-layout.mdc`**, **`.cursor/rules/figma-plugin-labels-sections.mdc`** (лейблы над контролами, секции, без ALL CAPS, серая нижняя ссылка `banka-ui.dev` с отступами 24/8). **Не** подменять `manifest.json` целиком; **не** менять `package.json`/`main` без явной задачи; чисто UI — не трогать логику `postMessage` и экспорта.
