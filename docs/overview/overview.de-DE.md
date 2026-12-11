# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-Overlay-Primitive für Popovers, Tooltips, Dialogs und Context Menus in Vanilla TypeScript, React, Vue und Svelte.

- **Core (`@zealakit/overlay`)** — framework-unabhängiger Kernel für Positionierung, Layer, Fokus und den DOM-Controller, veröffentlicht auf npm und direkt (headless) oder über Adapter nutzbar.
- **Adapter** — React-Komponenten, Vue-Composables, Svelte-Controller und -Actions sowie Vanilla-Controller.
- **SSR-sicher** — der Import eines Pakets greift niemals auf globale Browser-Objekte zu.

Overlay übernimmt ausschließlich Positionierung, Layering, Schließen, Fokus und Barrierefreiheits-Attribute. Es liefert weder Styles noch Themes oder Formular-Controls mit.

> **Note**
> Overlay ist ein fokussierter, headless Satz von Primitiven für Popover, Tooltip, Dialog und ContextMenu. Es enthält kein CSS und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Erscheinungsbild behalten. Select, Combobox, DatePicker, DropdownMenu, Menubar und command palette sind nicht implementiert.
>
> Overlay ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutzen Sie es, wenn Sie barrierefreie Overlay-Primitive ohne ein großes Kit benötigen oder wenn sich Overlays Ihrer aktuellen Bibliothek schwer umstylen lassen.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Headless Core (framework-unabhängig) | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md) |

Installieren Sie `@zealakit/overlay`, `@zealakit/ui-engine` und den Adapter Ihres Frameworks (oder `@zealakit/overlay` + `@zealakit/ui-engine` für Headless-Nutzung). Ihre Anwendung stellt bereits die Framework-Runtime bereit. Zwischen Adaptern wird keine Runtime geteilt.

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

Jedes Paket deklariert `@zealakit/ui-engine` (und Adapter deklarieren `@zealakit/overlay`) als **Peer**: Installieren Sie es einmal pro App, sodass jedes Zealakit-Paket denselben Layer-Stack, denselben Fokus-Stack und dieselbe Live-Region nutzt. Overlay selbst hat keine Laufzeitabhängigkeiten und bündelt die Engine niemals.

## Examples

Der Ordner [`examples/`](https://github.com/zealakit/overlay/blob/main/examples) enthält lauffähige Integrationsprojekte für Vanilla, React, Vue, Svelte, Next.js und Astro. Sie importieren die kompilierten Workspace-Pakete, bauen Sie daher zuerst.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

Fügen Sie den Integrations-Skill für Ihr Framework zum Skills-Verzeichnis Ihres Agenten hinzu:

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — Komponenten, kontrollierter Zustand, Styling und Next.js-Regeln.
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — Komponenten, `v-model`-Zustand, Composables und Nuxt-Regeln.
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — Komponenten, `bind:open`-Zustand, Controller und SvelteKit-Regeln.
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — `data-*`-Markup, Controller und Lifecycle-Regeln.

## License

MIT © Zealakit
