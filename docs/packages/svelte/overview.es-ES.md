# @zealakit/overlay-svelte

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Componentes headless Popover, Tooltip, Dialog y ContextMenu para Svelte 5.20 o superior. Ofrece componentes compuestos, posicionamiento, cierre por capas, gestión del foco y controladores y acciones de bajo nivel. Tú controlas el estilo visual.

Estiliza las partes con `class`, `style` y los hooks `data-*` siguientes. El contenido permanece en el DOM como `hidden` mientras está cerrado y el controlador gestiona `hidden`, así que nunca lo enlaces manualmente; con `animation`, el contenido permanece visible hasta que termina la salida.

> **Note**
> Overlay es un conjunto enfocado de primitivas headless para Popover, Tooltip, Dialog y ContextMenu. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total sobre lo visual. Select, Combobox, DatePicker, DropdownMenu, Menubar y la paleta de comandos no están implementados.
>
> Overlay no reemplaza a una biblioteca de UI o sistema de diseño completo. Úsalo cuando necesites primitivas de overlay accesibles sin adoptar un kit grande, o cuando los overlays de tu biblioteca actual sean difíciles de reestilizar.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Dependencias peer: `svelte` `^5.20.0` (una aplicación Svelte ya lo proporciona), además de `@zealakit/overlay` y `@zealakit/ui-engine`. Solo Svelte 5; solo ESM. Los componentes, controladores y acciones comparten un único punto de entrada, `@zealakit/overlay-svelte`. Los componentes se distribuyen como archivos `.svelte`, así que usa Vite con `@sveltejs/vite-plugin-svelte` (SvelteKit ya lo incluye).

## Popover

### Quick start

```svelte
<script lang="ts">
  import {
    Popover,
    PopoverClose,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<Popover placement="bottom-start" offset={8}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Edit profile</PopoverTitle>
      <PopoverDescription>Update your profile information.</PopoverDescription>
    </PopoverHeader>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>
```

### `Popover` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Lado más `-start` o `-end` opcional. |
| `offset` / `alignOffset` | `number` | `0` | Separación en el eje principal y desplazamiento en el eje transversal en píxeles. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Manejo de colisiones y reposicionamiento al hacer scroll y redimensionar. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona un contenedor, `false` renderiza en el sitio. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `arrow` | `boolean` | `false` | Posicionar la parte de la flecha. Renderiza el componente de flecha dentro del content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longitud del lado de la flecha y separación respecto a los bordes del popup en píxeles. |
| `trapFocus` | `boolean` | `false` | Contener el foco mientras esta capa sea la superior. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Dónde cae el foco al abrir; ninguno por defecto. |
| `restoreFocus` | `boolean` | `true` | Devolver el foco al trigger al cerrar desde dentro. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Se llama en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El snippet children recibe `{ open }`; no se reenvían otras props. |

> Dentro de un Dialog modal, un Popover o Tooltip hace portal al contenido del Dialog en lugar de `document.body`, para que el atrapado de foco del Dialog lo incluya. Los estilos y el `overflow` del Dialog también se le aplican. Un destino explícito, o desactivar el portal, se respeta.

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al elemento. Establece `type="button"`, `aria-expanded` y, mientras está abierto, `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al `div` de content. No se añade `role` ni trampa de foco; `PopoverTitle` y `PopoverDescription` conectan `aria-labelledby` y `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` y `PopoverArrow` aceptan `as` y reenvían los atributos restantes. `PopoverClose` cierra el popover.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Popover bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>Update your profile information.</PopoverContent>
</Popover>
```

### Animation configuration

```svelte
<Popover arrow arrowSize={10} animation={{ type: "expand", duration: 220 }}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>
    Update your profile information.
    <PopoverArrow />
  </PopoverContent>
</Popover>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Pasa `false` para desactivar la animación. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` crece desde el borde del ancla; `custom` se infiere cuando se establece `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Dirección del desplazamiento; `auto` sigue el placement resuelto. |
| `duration` | `number` | `160` | Milisegundos. |
| `delay` | `number` | `0` | Milisegundos. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` o cualquier función de temporización CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Clases CSS o keyframes de Web Animations (array o función). |
| `...` | — | — | Pasa `true` para los valores por defecto. La salida reproduce la entrada al revés; con movimiento reducido solo se mantiene la opacidad. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Cada parte renderiza una etiqueta predeterminada razonable. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## Tooltip

### Quick start

```svelte
<script lang="ts">
  import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<Tooltip placement="top" delay={500}>
  <TooltipTrigger>Edit profile</TooltipTrigger>
  <TooltipContent>Update your profile information.</TooltipContent>
</Tooltip>
```

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Lado más `-start` o `-end` opcional. |
| `offset` / `alignOffset` | `number` | `0` | Separación en el eje principal y desplazamiento en el eje transversal en píxeles. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Manejo de colisiones y reposicionamiento al hacer scroll y redimensionar. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona un contenedor, `false` renderiza en el sitio. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `arrow` | `boolean` | `false` | Posicionar la parte de la flecha. Renderiza el componente de flecha dentro del content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longitud del lado de la flecha y separación respecto a los bordes del popup en píxeles. |
| `delay` | `number` | `500` | Retardo de apertura al pasar el puntero en milisegundos. |
| `closeDelay` | `number` | `100` | Retardo antes de cerrar tras salir el puntero o el foco. |
| `hoverableContent` | `boolean` | `true` | Mantener abierto mientras el puntero está sobre el content. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Se llama en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El snippet children recibe `{ open }`; no se reenvían otras props. |

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al elemento. Mientras está abierto recibe `aria-describedby`; hacer clic cierra pero nunca abre. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al `div` de content con `role="tooltip"`. El contenido no es enfocable. |

El hover abre tras `delay`, el foco abre de inmediato y Escape o una pulsación externa cierran. El hover táctil se ignora. `TooltipArrow` acepta `as` y reenvía los atributos restantes.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Tooltip bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <TooltipTrigger>Edit profile</TooltipTrigger>
  <TooltipContent>Update your profile information.</TooltipContent>
</Tooltip>
```

### Animation configuration

`Tooltip` acepta la misma opción `animation` que Popover: pasa `true` o una configuración como `{ duration: 160 }`. Consulta las [opciones de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md#popover).

### `as`

Cada parte renderiza una etiqueta predeterminada razonable. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## Dialog

### Quick start

```svelte
<script lang="ts">
  import {
    Dialog,
    DialogBackdrop,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<Dialog>
  <DialogTrigger>Edit profile</DialogTrigger>
  <DialogBackdrop>
    <div data-dialog-backdrop></div>
    <div data-dialog-viewport>
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Update your profile information.</DialogDescription>
        <DialogClose>Cancel</DialogClose>
      </DialogContent>
    </div>
  </DialogBackdrop>
</Dialog>
```

### `Dialog` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | — | Los diálogos no están anclados. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona un contenedor, `false` renderiza en el sitio. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, contención de foco, fondo inerte, bloqueo de scroll. |
| `lockScroll` | `boolean` | `modal` | Bloquear el scroll del documento mientras está abierto. |
| `trapFocus` | `boolean` | `modal` | Contener el foco mientras esta capa sea la superior. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` cuando es modal | Dónde cae el foco al abrir; `null` mantiene el foco en su sitio. |
| `restoreFocus` | `boolean` | `true` | Restaurar el foco al cerrar. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Se llama en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El snippet children recibe `{ open }`; no se reenvían otras props. |

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al elemento. Establece `aria-haspopup="dialog"`, `aria-expanded` y `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al `div` de content con `role="dialog"`. Añade un `DialogTitle` o `aria-label` para un nombre accesible. |

`DialogBackdrop` envuelve el viewport y el content, de modo que el backdrop, el viewport y el content hacen portal y alternan como una sola unidad. `DialogHeader` y `DialogFooter` son envoltorios de diseño; `DialogTitle` y `DialogDescription` conectan `aria-labelledby` y `aria-describedby`; `DialogClose` cierra el diálogo. Todos aceptan `as`.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<Dialog bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <DialogTrigger>Edit profile</DialogTrigger>
  <DialogContent>Update your profile information.</DialogContent>
</Dialog>
```

### Animation configuration

`Dialog` acepta la misma opción `animation` que Popover: pasa `true` o una configuración como `{ duration: 160 }`. Consulta las [opciones de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md#popover).

### `as`

Cada parte renderiza una etiqueta predeterminada razonable. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## ContextMenu

### Quick start

```svelte
<script lang="ts">
  import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
  } from "@zealakit/overlay-svelte";
</script>

<ContextMenu>
  <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onselect={() => console.log("edit")}>Edit</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem disabled>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

### `ContextMenu` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Lado más `-start` o `-end` opcional. |
| `offset` / `alignOffset` | `number` | `0` | Separación en el eje principal y desplazamiento en el eje transversal en píxeles. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Manejo de colisiones y reposicionamiento al hacer scroll y redimensionar. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona un contenedor, `false` renderiza en el sitio. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Se llama en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El snippet children recibe `{ open }`; no se reenvían otras props. |

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al elemento. Establece `tabindex="0"`; clic derecho, la tecla Context Menu y Shift+F10 abren el menú. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviados al `div` de content con `role="menu"`. Las teclas de flecha, Home, End y typeahead mueven el foco; el menú no atrapa el foco. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Se omite en la navegación por teclado y nunca se activa. |
| `closeOnSelect` | `boolean` | `true` | Establece `false` para mantener el menú abierto tras seleccionar. |
| `as` | `string` | `"div"` | Etiqueta a renderizar. |
| `onselect` | `(event: MouseEvent) => void` | — | Se llama al hacer clic o activar con teclado. El elemento renderiza `role="menuitem"`, `aria-disabled` y `data-disabled`; otros atributos se reenvían. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` y `ContextMenuShortcut` son estructurales. Los submenús, elementos de casilla y elementos de radio no forman parte de este paquete; usa React para ellos.

### Controlled usage

```svelte
<script lang="ts">
  let open = $state(false);
</script>

<ContextMenu bind:open onOpenChange={(next, reason) => console.log(next, reason)}>
  <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
  <ContextMenuContent>Update your profile information.</ContextMenuContent>
</ContextMenu>
```

### Animation configuration

`ContextMenu` acepta la misma opción `animation` que Popover: pasa `true` o una configuración como `{ duration: 160 }`. Consulta las [opciones de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md#popover).

### `as`

Cada parte renderiza una etiqueta predeterminada razonable. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## Controllers and actions

Los componentes se basan en estas API de bajo nivel. Úsalas directamente cuando necesites tu propio marcado.

| Export | Purpose |
| --- | --- |
| `createPopover(options)` / `createTooltip(options)` / `createDialog(options)` / `createContextMenu(options)` | Controladores sobre el controlador de overlay compartido. |
| `createPositioner(options)` | Store legible de la última posición más `update`, `setOptions`, `dispose`. |
| `createLayer(options)` | Store legible `{ id, isTopmost, handle }`. |
| `use:floating` | Posiciona un nodo respecto a `reference`. |
| `use:layer` | Registra un nodo en la pila de capas. |
| `use:overlay` | Composición abierto/cerrado de `floating` y `layer`. |
| `use:outsideInteraction` / `use:escapeKey` / `use:portal` | Acciones independientes para pulsación externa, Escape y portal. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitivas de foco reexportadas desde el núcleo. |

```svelte
<script lang="ts">
  import { onDestroy, onMount } from "svelte";
  import { createPopover, type PopoverController } from "@zealakit/overlay-svelte";

  let trigger: HTMLButtonElement;
  let content: HTMLDivElement;
  let popover: PopoverController | undefined;

  onMount(() => {
    popover = createPopover({ trigger, content, placement: "bottom-start" });
  });
  onDestroy(() => popover?.destroy());
</script>

<button bind:this={trigger} type="button">Edit profile</button>
<div bind:this={content}>Update your profile information.</div>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Elemento que ancla e invoca el overlay. |
| `content` | `HTMLElement` | **required** | Elemento flotante de tu propiedad. El controlador alterna `hidden` y `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Elemento backdrop de Dialog. |
| `open` | `boolean` | — | Visibilidad controlada; refleja el estado externo con `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora los triggers. |
| `onOpenChange` | `(open, reason) => void` | — | Se llama en cada cambio de usuario o programático. |
| `onSelect` | `(item, event) => void` | — | Solo ContextMenu: se activó un elemento. |
| `portal` | `Element \| null` | — | Mueve el content (y el backdrop) aquí mientras está abierto. |
| `stack` | `LayerStack` | per-document | Comparte una pila de capas explícita. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre para overlays anidados. |
| `boundaries` | `(Element \| null)[]` | — | Elementos adicionales que cuentan como dentro. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip usa `top` por defecto. Dialog no está anclado. |
| `offset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `flip` | `boolean` | `true` | Voltear al lado opuesto cuando no hay espacio. |
| `shift` | `boolean` | `true` | Desplazar a lo largo del eje transversal para mantenerse visible. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Reposicionar al hacer scroll, redimensionar y cambiar el diseño. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Solo Popover y Tooltip; tú posees el elemento flecha. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` | `boolean` | `true` | Cerrar con Escape (solo la capa superior). |
| `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con una pulsación primaria fuera. |
| `modal` | `boolean` | `true` | Solo Dialog: fondo inerte, contención de foco, bloqueo de scroll. |
| `lockScroll` | `boolean` | `true` | Solo Dialog, mientras es `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog sigue a `modal`; Popover es `false` por defecto. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: contenedor cuando es modal. ContextMenu: primer elemento. Popover: ninguno. |
| `finalFocus` | `Element \| null` | — | Dónde regresa el foco al cerrar; por defecto el trigger. |
| `restoreFocus` | `boolean` | `true` | Restaurar el foco al cerrar. |
| `delay` | `number` | `500` | Solo Tooltip: retardo de apertura en milisegundos. |
| `closeDelay` | `number` | `100` | Solo Tooltip: retardo de cierre en milisegundos. |
| `hoverableContent` | `boolean` | `true` | Solo Tooltip: mantener abierto mientras el puntero está sobre el content. |
| `labelledBy` / `describedBy` | `string` | — | Solo Dialog: ids para `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover y Dialog: alternar al hacer clic en el trigger. |
| `...` | — | — | No se reenvían otros atributos; establécelos en tus propios elementos. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Visibilidad actual (solo lectura). |
| `contentId` | `string` | — | Id asignado al elemento content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Cambiar visibilidad y llamar a `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: abrir en `{ x, y }`; `null` ancla al trigger. |
| `setOpen(open)` | `void` | — | Reflejar el estado controlado sin llamar a `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Actualizar opciones tras la creación. |
| `update()` | `Promise<PositionerResult \| null>` | — | Volver a medir; resuelve `null` mientras está cerrado. |
| `subscribe(listener)` | `() => void` | — | Se llama de inmediato y en cada cambio con `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotente; elimina listeners y restaura atributos. |

## Lifecycle

- Los componentes crean su controlador tras el montaje y lo destruyen con el componente; no se ejecuta nada durante SSR.
- Crea controladores manuales en `onMount` y llama a `destroy()` en `onDestroy`. Es idempotente, por lo que una llamada repetida o doble inicialización no hace nada.
- Las acciones solo se ejecutan en el navegador y se limpian cuando el nodo se destruye.
- Las capas comparten una pila con conteo de referencias por documento.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` o `"closed"`. |
| `data-open` / `data-closed` | Content | Banderas de presencia para selectores CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Placement resuelto tras flip y shift. |
| `data-animating` | Content | `"enter"` o `"exit"` mientras se ejecuta una animación. |
| `--overlay-transform-origin` | Content | Origen en el borde del ancla para animaciones basadas en clases. |
| `--overlay-arrow-*` | Panel o ancestro | Fondo, ancho de borde y color de borde de la flecha. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## SvelteKit

No existe un punto de entrada específico para SvelteKit. Importar el paquete es seguro en el servidor y los componentes renderizan su marcado durante SSR con el contenido `hidden`.

## Agent Skill

Añade el [Overlay Svelte skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) al directorio de skills de tu agente para que siga las reglas de componentes, estilos y accesibilidad de este paquete.

## License

MIT © Zealakit
