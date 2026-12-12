# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Primitives d'overlay headless pour construire des popovers, tooltips, dialogs et context menus en Vanilla TypeScript, React, Vue et Svelte.

- **Core (`@zealakit/overlay`)** — noyau indépendant du framework pour le positionnement, les couches, le focus et le contrôleur DOM, publié sur npm et utilisable directement (headless) ou via des adaptateurs.
- **Adaptateurs** — composants React, composables Vue, contrôleurs et actions Svelte, et contrôleurs Vanilla.
- **Sûr pour le SSR** — l'importation d'un package ne touche jamais aux variables globales du navigateur.

Overlay gère uniquement le positionnement, la superposition, la fermeture, le focus et les attributs d'accessibilité. Il ne fournit ni styles, ni thèmes, ni contrôles de formulaire.

> **Note**
> Overlay est un ensemble ciblé et headless de primitives pour Popover, Tooltip, Dialog et ContextMenu. Il n'inclut aucun CSS et ne rend aucun balisage stylé, vous gardez donc un contrôle total sur le visuel. Select, Combobox, DatePicker, DropdownMenu, Menubar et command palette ne sont pas implémentés.
>
> Overlay ne remplace pas une bibliothèque d'UI complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives d'overlay accessibles sans adopter un gros kit, ou lorsque les overlays de votre bibliothèque actuelle sont difficiles à restyler.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Noyau headless (indépendant du framework) | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) |

Installez `@zealakit/overlay`, `@zealakit/ui-engine` et l'adaptateur de votre framework (ou `@zealakit/overlay` + `@zealakit/ui-engine` pour un usage headless). Votre application fournit déjà le runtime du framework. Aucun runtime n'est partagé entre les adaptateurs.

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

Chaque package déclare `@zealakit/ui-engine` (et les adaptateurs déclarent `@zealakit/overlay`) comme **peer** : installez-les une fois par application afin que tous les packages Zealakit partagent une même pile de couches, une pile de focus et une live region. Overlay lui-même n'a aucune dépendance runtime et ne bundle jamais le moteur.

## Examples

Le dossier [`examples/`](https://github.com/zealakit/overlay/blob/main/examples) contient des projets d'intégration exécutables pour Vanilla, React, Vue, Svelte, Next.js et Astro. Ils importent les packages compilés du workspace, compilez donc d'abord.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

Ajoutez la skill d'intégration de votre framework au répertoire skills de votre agent :

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — composants, état contrôlé, styles et règles Next.js.
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — composants, état `v-model`, composables et règles Nuxt.
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — composants, état `bind:open`, contrôleurs et règles SvelteKit.
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — balisage `data-*`, contrôleurs et règles de cycle de vie.

## License

MIT © Zealakit
