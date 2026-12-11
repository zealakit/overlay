# Zealakit Overlay

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless overlay primitives for building popovers, tooltips, dialogs, and context menus in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.2.1` — stable release.**

> **Note**
> Overlay is a focused, headless set of primitives for Popover, Tooltip, Dialog, and ContextMenu. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Select, Combobox, DatePicker, DropdownMenu, Menubar, and command palette are not implemented.
>
> Overlay is not a replacement for a full UI library or design system. Use it when you need accessible overlay primitives without adopting a large kit, or when your current library's overlays are hard to restyle.

## Installation

```bash
# Headless core only
pnpm add @zealakit/overlay @zealakit/ui-engine

# Framework adapters (3-piece install: core + adapter + engine)
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine
```

## Documentation

- **Full Overview:**
  - [English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)
- **Core (`@zealakit/overlay`):**
  - [English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)
- **Vanilla (`@zealakit/overlay-vanilla`):**
  - [English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)
- **React (`@zealakit/overlay-react`):**
  - [English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)
- **Vue (`@zealakit/overlay-vue`):**
  - [English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)
- **Svelte (`@zealakit/overlay-svelte`):**
  - [English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md)
  - [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md)
  - [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md)
  - [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md)
  - [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md)
  - [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md)
  - [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md)
  - [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md)
  - [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

## License

MIT © Zealakit
