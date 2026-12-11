# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Primitivas headless de overlay para construir popovers, tooltips, dialogs y context menus en Vanilla TypeScript, React, Vue y Svelte.

- **Core (`@zealakit/overlay`)** — núcleo independiente del framework para posicionamiento, capas, foco y el controlador DOM, publicado en npm y utilizable directamente (headless) o mediante adaptadores.
- **Adaptadores** — componentes de React, composables de Vue, controladores y actions de Svelte, y controladores de Vanilla.
- **Seguro para SSR** — importar un paquete nunca accede a variables globales del navegador.

Overlay solo gestiona el posicionamiento, las capas, el cierre, el foco y los atributos de accesibilidad. No incluye estilos, temas ni controles de formulario.

> **Note**
> Overlay es un conjunto enfocado y headless de primitivas para Popover, Tooltip, Dialog y ContextMenu. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de la apariencia. Select, Combobox, DatePicker, DropdownMenu, Menubar y command palette no están implementados.
>
> Overlay no sustituye a una biblioteca de UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de overlay accesibles sin adoptar un kit grande, o cuando los overlays de tu biblioteca actual sean difíciles de reestilizar.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Núcleo headless (independiente del framework) | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) |

Instala `@zealakit/overlay`, `@zealakit/ui-engine` y el adaptador de tu framework (o `@zealakit/overlay` + `@zealakit/ui-engine` para uso headless). Tu aplicación ya proporciona el runtime del framework. No se comparte ningún runtime entre adaptadores.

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

Cada paquete declara `@zealakit/ui-engine` (y los adaptadores declaran `@zealakit/overlay`) como **peer**: instálalos una vez por aplicación para que todos los paquetes Zealakit compartan una sola pila de capas, una pila de foco y una live region. Overlay en sí no tiene dependencias de runtime y nunca empaqueta el motor.

## Examples

La carpeta [`examples/`](https://github.com/zealakit/overlay/blob/main/examples) contiene proyectos de integración ejecutables para Vanilla, React, Vue, Svelte, Next.js y Astro. Importan los paquetes compilados del workspace, así que compila primero.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

Añade la skill de integración de tu framework al directorio de skills de tu agente:

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — componentes, estado controlado, estilos y reglas de Next.js.
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — componentes, estado `v-model`, composables y reglas de Nuxt.
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — componentes, estado `bind:open`, controladores y reglas de SvelteKit.
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — marcado `data-*`, controladores y reglas del ciclo de vida.

## License

MIT © Zealakit
