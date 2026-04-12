# Figma plugins — единый UI (FigUI3) для команды

Репозиторий-**эталон**: правила для Cursor, договорённости и **рабочие примеры** интерфейса плагинов на [FigUI3](https://github.com/rogie/figui3). Его можно клонировать как основу или копировать отдельные части в проекты плагинов.

### Уже есть рабочий плагин — не ломайте его агентом

**Не** кидайте в чат Cursor **одну ссылку** на этот репо с задачей «изучи и примени ко всему проекту» — агент может переписать **`manifest.json`**, **`package.json`** и получить конфликты библиотек; плагин перестанет запускаться.

**Делайте так:** откройте **папку плагина** в Cursor → скопируйте в неё **`/.cursor`** из стандартов → пишите **узкие** задачи («замени кнопки на экране X на FigUI3, **не меняй** манифест»). Подробнее: **[`docs/safe-agent-existing-plugin.md`](docs/safe-agent-existing-plugin.md)**. В правилах репозитория есть **`.cursor/rules/figma-plugin-agent-safety.mdc`** (`alwaysApply: true`), чтобы агент сдерживался.

## Что здесь лежит

| Путь | Назначение |
|------|------------|
| `.cursor/rules/*.mdc` | Правила агента: FigUI3, оболочка окна, **лейблы и секции** (`figma-plugin-labels-sections.mdc`), навигация, иконки, **безопасность при правках** (`figma-plugin-agent-safety.mdc`). **Скопируйте папку `.cursor` в корень репозитория плагина**, чтобы Cursor подсказывал тот же стиль. |
| `AGENTS.md` | Краткая памятка для людей и для ИИ (можно дублировать в другие инструменты). |
| `examples/ui-window-sizes.json` | Ориентиры **width/height** для **`figma.showUI`** (не для подстановки в `manifest.json`). |
| [`docs/figma-manifest.md`](docs/figma-manifest.md) | Почему манифест ругается, если подставить не тот JSON; как связаны manifest и размер окна. |
| [`docs/figui3-iframe-troubleshooting.md`](docs/figui3-iframe-troubleshooting.md) | Если агент говорит «FigUI3 конфликтует с песочницей» и откатывает на `<button>` — что проверить и как считать исключение. |
| `examples/manifest.example.json` | Минимальный **валидный** пример `manifest.json` для Figma. |
| `examples/plugin-shell/` | Ванильный HTML + стек из трёх экранов, без сборщика. |
| `examples/plugin-ui-react/` | React + Vite + FigUI3 — тот же стек, для продакшен-подхода. |
| [`docs/workflow-cursor-claude.md`](docs/workflow-cursor-claude.md) | **Cursor и Claude:** куда нажимать, что открыть, как задавать агенту задачи, что положить в проект плагина (для нетехнических коллег). |
| [`docs/safe-agent-existing-plugin.md`](docs/safe-agent-existing-plugin.md) | **Почему нельзя «ссылкой на репо» переписать весь плагин** и как откатиться. |
| [`docs/universal-refactor-playbook.md`](docs/universal-refactor-playbook.md) | **Универсальный промпт и план по шагам** — коллегам не нужно писать техничные запросы вручную. |
| [`figma-links.local.md.example`](figma-links.local.md.example) | Опционально: доп. ссылки в **`figma-links.local.md`** (не в git). Публичный макет команды — [Example в Figma](https://www.figma.com/design/m7hH17zn14IXaAkco4exaH/Example?node-id=1-908). |

## Что передать коллегам (чеклист)

1. **Ссылка на этот репозиторий** (после публикации в GitHub/GitLab — см. ниже).
2. **Коротко:** UI плагинов делаем на **FigUI3**; вложенные экраны — **стек** (примеры в `examples/`); размеры окна (XS/S/M/L/XL) — из макета + `examples/ui-window-sizes.json` → в коде **`figma.showUI`**, см. [`docs/figma-manifest.md`](docs/figma-manifest.md).
3. **В Cursor:** открыть **папку проекта**, где лежит скопированный **`.cursor/rules/`** (или клонировать репо и работать из него). Правила из настроек «Rules, Skills, Subagents» должны **совпадать** с файлами `.mdc` в проекте — так агент стабильно следует договорённостям.
4. **Не разработчикам:** достаточно открыть проект в Cursor и описывать задачу в чате; при необходимости приложить `AGENTS.md` в другой ИИ — смысл тот же.
5. **Макеты в Figma:** [Example — шаблоны размеров](https://www.figma.com/design/m7hH17zn14IXaAkco4exaH/Example?node-id=1-908); при необходимости — ещё ссылки в **`figma-links.local.md`** (см. `figma-links.local.md.example`).
6. **Коллегам без опыта с IDE:** отдельная инструкция — **[`docs/workflow-cursor-claude.md`](docs/workflow-cursor-claude.md)** (Cursor, Claude.ai, промпты, чеклист папки `.cursor`).

## Новый плагин (рекомендуемый порядок)

1. Создать репозиторий из **шаблона** (рекомендуется: «Use this template» с этого репо) **или** скопировать в пустой проект папки `.cursor` и при желании `AGENTS.md`.
2. Подключить `@rogieking/figui3` и повторить bootstrap из `examples/plugin-ui-react/src/main.tsx` (или ваниль из `examples/plugin-shell/app.js`).
3. Размер окна: числа из **`examples/ui-window-sizes.json`** передать в **`figma.showUI(..., { width, height, themeColors: true })`** в main; манифест — валидный `manifest.json` (см. `examples/manifest.example.json`), не подставлять туда `ui-window-sizes.json`.
4. Разрабатывать UI, опираясь на примеры и `.cursor/rules/`.

## Рефакторинг уже существующих плагинов

Делать **по шагам и по экранам**, не переписывать всё за раз.

1. **Подготовка:** скопировать в корень репозитория плагина папку **`.cursor`** из этого репо. Зафиксировать текущие `width`/`height` в **`figma.showUI`** (и скрин основных экранов — эталон «до»).
2. **Инфраструктура:** `npm i @rogieking/figui3`; один раз подключить `fig.css` и динамический `import("@rogieking/figui3/fig.js")` до первого рендера (см. `examples/plugin-ui-react/src/main.tsx`). Вынести **оболочку окна** (flex-колонка, скролл только в «теле») — см. `.cursor/rules/figma-plugin-shell-layout.mdc`. Внутри пока может остаться старая вёрстка.
3. **Замена UI:** по одному экрану или секции — менять старые кнопки/инпуты на **`fig-*`**. Новые экраны — сразу только FigUI3; не смешивать две дизайн-системы на одном экране.
4. **Навигация и иконки:** вложенные экраны — стек или ваш текущий state, но единая шапка «назад + заголовок»; иконки — inline SVG и `currentColor` — см. `.cursor/rules/figma-plugin-navigation.mdc` и `figma-plugin-icons.mdc`.
5. **Create Figma Plugin:** main и `postMessage` не трогать ради внешнего вида; меняется только слой UI.
6. **Проверка:** после шага открыть плагин в Figma — размер окна, скролл, «назад», светлая/тёмная тема.

## Запуск примеров локально

**React:**

```bash
cd examples/plugin-ui-react
npm install
npm run dev
```

**Ваниль:** поднять статический сервер в `examples/plugin-shell` (нужен HTTP, не `file://`), например `npx serve .` в этой папке.

## Публикация этого репозитория

На машине с Git выполните в корне папки `Skills`:

```bash
git init
git add .
git commit -m "Initial: FigUI3 team standards and examples"
```

Дальше создайте **пустой** репозиторий на GitHub/GitLab, добавьте `remote` и `git push -u origin main` (или `master` — как принято у вас).

После публикации **коллегам достаточно одной ссылки** на репо + пункта 2–3 из чеклиста выше.
