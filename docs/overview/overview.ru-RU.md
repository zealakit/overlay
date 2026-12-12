# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-примитивы оверлеев для создания popover, tooltip, dialog и context menu на Vanilla TypeScript, React, Vue и Svelte.

- **Core (`@zealakit/overlay`)** — независимое от фреймворка ядро для позиционирования, слоёв, фокуса и DOM-контроллера, опубликованное в npm и готовое к прямому использованию (headless) или через адаптеры.
- **Адаптеры** — компоненты React, composables Vue, контроллеры и actions Svelte, а также контроллеры Vanilla.
- **Безопасность SSR** — импорт пакета никогда не обращается к глобальным объектам браузера.

Overlay отвечает только за позиционирование, управление слоями, закрытие, фокус и атрибуты доступности. Он не включает стили, темы или элементы форм.

> **Note**
> Overlay — это сфокусированный набор headless-примитивов для Popover, Tooltip, Dialog и ContextMenu. Он не содержит CSS и не рендерит стилизованную разметку, поэтому вы полностью контролируете внешний вид. Select, Combobox, DatePicker, DropdownMenu, Menubar и command palette не реализованы.
>
> Overlay не заменяет полноценную UI-библиотеку или дизайн-систему. Используйте его, когда вам нужны доступные примитивы оверлеев без подключения большого UI-кита, или когда оверлеи в текущей библиотеке сложно перестилизовать.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Headless-ядро (без привязки к фреймворку) | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) |

Установите `@zealakit/overlay`, `@zealakit/ui-engine` и адаптер для вашего фреймворка (или только `@zealakit/overlay` + `@zealakit/ui-engine` для headless-использования). Ваше приложение уже предоставляет runtime фреймворка. Адаптеры не делят runtime между собой.

## Installation

```bash
# Headless core only
pnpm add @zealakit/overlay @zealakit/ui-engine

# Framework adapters (3-piece install: core + adapter + engine)
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Каждый пакет объявляет `@zealakit/ui-engine` (а адаптеры объявляют `@zealakit/overlay`) как **peer**-зависимость: устанавливайте их один раз на приложение, чтобы все пакеты Zealakit разделяли один стек слоёв, один стек фокусов и один live region. Сам Overlay не имеет runtime-зависимостей и никогда не включает движок в бандл.

## Examples

Каталог [`examples/`](https://github.com/zealakit/overlay/blob/main/examples) содержит готовые к запуску примеры интеграции для Vanilla, React, Vue, Svelte, Next.js и Astro. Они импортируют собранные пакеты рабочего пространства, поэтому сначала выполните сборку.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

Добавьте навык интеграции для вашего фреймворка в каталог навыков вашего агента:

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — компоненты, controlled-состояние, стилизация и правила Next.js.
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — компоненты, состояние `v-model`, composables и правила Nuxt.
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — компоненты, состояние `bind:open`, контроллеры и правила SvelteKit.
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — разметка `data-*`, контроллеры и правила жизненного цикла.

## License

MIT © Zealakit
