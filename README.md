# Zealakit Overlay

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) · [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) · [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) · [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) · [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) · [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) · [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) · [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) · [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

Headless overlay primitives for building popovers, tooltips, dialogs, and context menus in Vanilla TypeScript, React, Vue, and Svelte.

Status: **`1.2.1` — stable release.**

> **Note**
> Overlay is a focused, headless set of primitives for Popover, Tooltip, Dialog, and ContextMenu. It ships no CSS and renders no styled markup, so you keep full control of the visuals. Select, Combobox, DatePicker, DropdownMenu, Menubar, and command palette are not implemented.
>
> Overlay is not a replacement for a full UI library or design system. Use it when you need accessible overlay primitives without adopting a large kit, or when your current library's overlays are hard to restyle.

## Highlights

- **Headless core (`@zealakit/overlay`)** — framework-agnostic kernel for positioning, layers, focus, and DOM control.
- **First-class framework adapters** — compound components, hooks, composables, and controllers for Vanilla TS, React 18/19, Vue 3.5+, and Svelte 5.20+.
- **SSR-safe & zero runtime dependencies** — importing any package never touches browser globals, and `@zealakit/ui-engine` is shared as a peer dependency.

## Quick Install

```bash
# Headless core only
pnpm add @zealakit/overlay @zealakit/ui-engine

# Framework adapters (3-piece install: core + adapter + engine)
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine
```

## Packages

- [`@zealakit/overlay`](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) — Framework-agnostic positioning, layers, focus, and DOM-controller kernel.
- [`@zealakit/overlay-vanilla`](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) — Vanilla JS / TS declarative `data-*` markup and imperative controllers.
- [`@zealakit/overlay-react`](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) — React 18 / 19 compound components and low-level hooks.
- [`@zealakit/overlay-vue`](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) — Vue 3.5+ compound components and composables.
- [`@zealakit/overlay-svelte`](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) — Svelte 5.20+ compound components, controllers, and actions.

## Examples & Agent Skills

- [Runnable Examples](https://github.com/zealakit/overlay/blob/main/examples) — Vanilla, React, Vue, Svelte, Next.js, and Astro integration projects.
- Agent Skills: [React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) · [Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) · [Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) · [Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md)

---

### 👉 [Read full documentation](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md)

---

## License

MIT © Zealakit
