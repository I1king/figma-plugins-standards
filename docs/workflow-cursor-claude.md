# Cursor и Claude: что куда класть и что заполнять

Практическая схема: **какие файлы из репозитория** соответствуют **Rules в Cursor**, чем заняты **Skills / Subagents**, и как **собрать Project в Claude** под те же договорённости.

---

## 1. Файлы в репозитории (источник правды)

Эти файлы лежат в [figma-plugins-standards](https://github.com/I1king/figma-plugins-standards) — их копируют в **корень каждого репозитория плагина**.

| Файл / папка | Роль |
|--------------|------|
| **`AGENTS.md`** | Короткий текстовый конституционный свод: FigUI3, ссылки на макеты, навигация, иконки. Удобно **вставлять в Claude** целиком. |
| **`.cursor/rules/figui3-plugin-ui.mdc`** | Правила: только FigUI3, bootstrap `fig.css`/`fig.js`, `fig-*`, события, тема. |
| **`.cursor/rules/figma-plugin-shell-layout.mdc`** | Оболочка окна: flex, скролл, размеры, статус и брендинг внизу. |
| **`.cursor/rules/figma-plugin-labels-sections.mdc`** | Лейблы над контролами, секции, типографика, серая ссылка брендинга. |
| **`.cursor/rules/figma-plugin-navigation.mdc`** | Стек экранов, назад, табы vs вложенность. |
| **`.cursor/rules/figma-plugin-icons.mdc`** | Иконки: SVG, `currentColor`, `aria-label`. |
| **`.cursor/rules/figma-plugin-agent-safety.mdc`** | **`alwaysApply: true`** — не переписывать чужой `manifest.json` и зависимости при «применении стандартов». |

В каждом `.mdc` в начале YAML: `description`, `globs` (к каким файлам правило применяется в Cursor), иногда `alwaysApply`.

**Не давайте агенту только ссылку на GitHub** с задачей «изучи репозиторий и примени к плагину» — см. **[`safe-agent-existing-plugin.md`](safe-agent-existing-plugin.md)**. Готовый **универсальный промпт** для любого плагина — **[`universal-refactor-playbook.md`](universal-refactor-playbook.md)**.

---

## 2. Cursor → Rules, Skills, Subagents

### Rules (правила агента)

**Откуда берутся правила команды**

- Основной способ: папка **`.cursor/rules/*.mdc`** в **открытой** папке проекта. Cursor сам подхватывает их — **отдельно ничего не нужно «вбивать» в UI**, если репозиторий уже склонирован с этой папкой.

**Когда заходить в Settings → Rules, Skills, Subagents**

- Убедиться, что в списке **Project / AGENTS** (или аналог) видны правила с теми же именами, что файлы (`figui3-plugin-ui`, `figma-plugin-shell-layout`, …). Если проект открыт не из корня репо — правил может не быть.
- **+ New Rule** вручную нужен только если:
  - хотите **дополнительное** правило только у себя (User rules), или
  - временный черновик без коммита в Git.

**Что заполнить при ручном создании правила (если всё же создаёте дубликат)**

- **Description:** коротко, например: «FigUI3 only for plugin UI».
- **Globs:** например `**/*.{tsx,ts,jsx,js,html,css}` — как в `.mdc` команды (можно скопировать из файла в репозитории).
- **Always apply:** обычно выкл., если правило только для UI-файлов.

**Итог:** для команды достаточно **файлов `.mdc` в Git**; экран Rules — для проверки и опциональных личных дополнений.

### Skills

- **Skills** в этом меню — это **готовые навыки из плагинов Cursor** (например Figma: `figma-use`, `figma-implement-design`). Их **не пишут** в вашем репозитории плагина и **не заменяют** `.mdc` про FigUI3.
- Рекомендация: включить **«Include third-party Plugins, Skills…»**, если нужны сценарии Figma MCP / дизайн в файле.
- **Про UI кода плагина** решают именно **`.cursor/rules/*.mdc` + `AGENTS.md`**, не Skills.

### Subagents

- По умолчанию пусто. **Не обязательно** для вашего процесса.
- Имеет смысл позже, если захотите отдельного агента под длинные задачи — не блокирует работу команды.

### Commands

- Пользовательские команды с **`/`** — опционально (например `/review-figui3`). Можно не трогать.

---

## 3. Claude.ai / Claude — Project под ваш стек

У Claude **нет** папки `.cursor` на диске, пока вы её не приложите. Настройка **Project** = **текст инструкции + файлы в знаниях**.

### Шаг A. Создать Project

- Имя, например: **Figma plugins — FigUI3**.
- Тип: обычный проект с чатами внутри него.

### Шаг B. Поле Instructions (или «Custom instructions» / «Project instructions»)

Вставьте **короткий закреп** (ниже) или **полный текст `AGENTS.md`** из репозитория — что уместнее по лимиту поля.

**Короткий шаблон (если длинный AGENTS не влезает):**

```text
UI плагинов Figma только на библиотеке FigUI3 (@rogieking/figui3): компоненты fig-*, импорт fig.css и fig.js до рендера. Не использовать @create-figma-plugin/ui, Material, MUI для примитивов. Вложенные экраны — стек (назад = pop), табы только для соседних разделов. Иконки — inline SVG, currentColor, aria-label на icon-only кнопках. Детали в приложённых файлах правил и AGENTS.md.
```

### Шаг C. Knowledge / файлы проекта (загрузить в проект)

Минимум:

1. **`AGENTS.md`** из репозитория-эталона (или из своего плагина, если уже скопировали).

Рекомендуемо добавить **все** основные `.mdc` из `.cursor/rules/` (можно переименовать в `.md` при загрузке, если интерфейс не принимает `.mdc`):

2. `figui3-plugin-ui.mdc`  
3. `figma-plugin-shell-layout.mdc`  
4. `figma-plugin-labels-sections.mdc`  
5. `figma-plugin-navigation.mdc`  
6. `figma-plugin-icons.mdc`  

Опционально для обсуждения кода:

7. Фрагменты кода плагина: `manifest.json` (валидный по [доке Figma](https://www.figma.com/plugin-docs/manifest/)), main с `figma.showUI`, главный файл UI (`ui.tsx` / `index.html`). Размеры окна — не из произвольного JSON; см. `docs/figma-manifest.md`.

**Если лимит на количество файлов:** соберите один файл **`team-rules-bundle.md`** — склейте вручную содержимое `AGENTS.md` и нужных `.mdc` (без YAML-шапок `.mdc` или с ними — не критично) и загрузите **одним** документом.

### Шаг D. Как писать в чате проекта

- Указывайте: «соблюдай FigUI3 и файлы в проекте».
- Прикладывайте новые файлы к сообщению, если меняли код вне проекта.

---

## 4. Сводка: Cursor vs Claude

| | **Cursor** | **Claude Project** |
|---|------------|-------------------|
| Где живут правила команды | **`.cursor/rules/*.mdc`** в репозитории + открытая папка | Загруженные **`AGENTS.md`** и **`.mdc`** (или один bundle) |
| Нужно ли что-то вручную в UI | Обычно **нет**, если `.cursor` в репо | **Да:** Instructions + Knowledge |
| Skills в Cursor | Плагины (Figma и т.д.), не ваши UI-правила | — |
| Subagents | Опционально | — |

---

## 5. Чеклист для репозитория плагина (и Cursor, и Claude)

- [ ] В **корне** репозитория лежат **`.cursor/rules/`** (все актуальные `.mdc`, включая `figma-plugin-labels-sections.mdc`) и желательно **`AGENTS.md`**.
- [ ] В Cursor открыта **именно эта папка** (File → Open Folder → корень репо).
- [ ] В Claude создан Project с **Instructions** + загруженными **AGENTS + правилами** (или bundle).

---

## Связанные файлы в этом репозитории

- [`AGENTS.md`](../AGENTS.md)  
- [`README.md`](../README.md)  
