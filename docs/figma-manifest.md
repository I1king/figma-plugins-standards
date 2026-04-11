# Manifest Figma и размер окна UI

## Частая ошибка

Файл **`examples/ui-window-sizes.json`** — это **не** `manifest.json`. Его нельзя копировать как манифест: иначе валидатор и Figma будут ругаться на неизвестные поля.

## Как устроен официальный `manifest.json`

По [документации Figma](https://www.figma.com/plugin-docs/manifest/), поле **`ui`** — это:

- **строка** — путь к HTML-файлу UI, **или**
- **объект-карта** строк → путей к нескольким HTML.

В манифесте **нет** полей `width` / `height` у UI — размер окна задаётся **в коде main** при вызове:

```ts
figma.showUI(__html__, { width: 360, height: 210 })
```

(или эквивалент в вашем бандлере).

## Откуда брать числа XS / S / M / L / XL

Ориентиры в пикселях — в **`examples/ui-window-sizes.json`** (под макет Example в Figma). Их передают **во второй аргумент `figma.showUI`**, а не в `manifest.json`.

## Минимальный валидный пример `manifest.json`

См. **`examples/manifest.example.json`** в этом репозитории (подставьте свои `name`, `id`, пути к файлам).

## Create Figma Plugin

Если используете [create-figma-plugin](https://github.com/yuanqing/create-figma-plugin), размер окна может задаваться в **конфиге пакета** / шаблоне проекта — смотрите документацию вашей версии; принцип тот же: не путать с произвольным JSON из `ui-window-sizes.json`.
