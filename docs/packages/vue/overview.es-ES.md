# @zealakit/overlay-vue

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Componentes headless Popover, Tooltip, Dialog y ContextMenu para Vue. Ofrece componentes compuestos, posicionamiento reactivo, cierre por capas, gestión del foco y composables de bajo nivel. Tú controlas el estilo visual.

Estiliza las partes con `class`, `style` y los hooks `data-*` mostrados abajo. El contenido permanece en el DOM como `hidden` mientras está cerrado y el controlador gestiona `hidden`, así que nunca lo enlaces manualmente; con `animation`, el contenido permanece visible hasta que termina la salida.

> **Note**
> Overlay es un conjunto enfocado de primitivas headless para Popover, Tooltip, Dialog y ContextMenu. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de lo visual. Select, Combobox, DatePicker, DropdownMenu, Menubar y command palette no están implementados.
>
> Overlay no sustituye a una biblioteca de UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de overlay accesibles sin adoptar un kit grande, o cuando los overlays de tu biblioteca actual sean difíciles de reestilizar.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine

# or npm, yarn, ...
```

Dependencias peer: `vue` `^3.5.0` (una aplicación Vue ya la proporciona), además de `@zealakit/overlay` y `@zealakit/ui-engine`. Solo ESM. Los componentes son funciones render puras, así que no se necesita ningún paso de compilación adicional.

## Popover

### Quick start

```vue
<script setup lang="ts">
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@zealakit/overlay-vue";
</script>

<template>
  <Popover placement="bottom-start" :offset="8">
    <PopoverTrigger>Edit profile</PopoverTrigger>
    <PopoverContent>
      <PopoverHeader>
        <PopoverTitle>Edit profile</PopoverTitle>
        <PopoverDescription>Update your profile information.</PopoverDescription>
      </PopoverHeader>
      <PopoverClose>Close</PopoverClose>
    </PopoverContent>
  </Popover>
</template>
```

### `Popover` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Lado más `-start` o `-end` opcional. |
| `offset` / `alignOffset` | `number` | `0` | Separación en el eje principal y desplazamiento en el eje transversal en píxeles. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Manejo de colisiones y reposicionamiento al hacer scroll y redimensionar. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cierra con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona el contenedor, `false` renderiza en su lugar. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `arrow` | `boolean` | `false` | Posiciona la parte de la flecha. Renderiza el componente de flecha dentro de content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longitud del borde de la flecha y separación desde los bordes del popup, en píxeles. |
| `trapFocus` | `boolean` | `false` | Contiene el foco mientras esta capa esté arriba del todo. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Dónde cae el foco al abrir; ninguno por defecto. |
| `restoreFocus` | `boolean` | `true` | Devuelve el foco al trigger al cerrar desde dentro. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Emitido en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El slot por defecto recibe `{ open }`. |

> Dentro de un Dialog modal, un Popover o Tooltip hace portal dentro del contenido del Dialog en lugar de `document.body`, para que la trampa de foco del Dialog lo incluya. Los estilos y el `overflow` del Dialog también se le aplican. Un destino explícito, o desactivar el portal, se respeta.

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al elemento. Establece `type="button"`, `aria-expanded` y, mientras está abierto, `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al `div` de content. No se añade `role` ni trampa de foco; `PopoverTitle` y `PopoverDescription` conectan `aria-labelledby` y `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` y `PopoverArrow` aceptan `as` y reenvían los atributos restantes. `PopoverClose` cierra el popover.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <Popover v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <PopoverTrigger>Edit profile</PopoverTrigger>
    <PopoverContent>Update your profile information.</PopoverContent>
  </Popover>
</template>
```

### Animation configuration

```vue
<Popover arrow :arrow-size="10" :animation="{ type: 'expand', duration: 220 }">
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
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` crece desde el borde del ancla; `custom` se infiere cuando se pasa `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Dirección del desplazamiento; `auto` sigue el placement resuelto. |
| `duration` | `number` | `160` | Milisegundos. |
| `delay` | `number` | `0` | Milisegundos. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` o cualquier función de tiempo CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Clases CSS o keyframes de Web Animations (array o función). |
| `...` | — | — | Pasa `true` para usar los valores por defecto. La salida reproduce la entrada al revés; con reduced motion solo conserva la opacidad. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Cada parte renderiza una etiqueta por defecto sensata. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## Tooltip

### Quick start

```vue
<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@zealakit/overlay-vue";
</script>

<template>
  <Tooltip placement="top" :delay="500">
    <TooltipTrigger>Edit profile</TooltipTrigger>
    <TooltipContent>Update your profile information.</TooltipContent>
  </Tooltip>
</template>
```

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Lado más `-start` o `-end` opcional. |
| `offset` / `alignOffset` | `number` | `0` | Separación en el eje principal y desplazamiento en el eje transversal en píxeles. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Manejo de colisiones y reposicionamiento al hacer scroll y redimensionar. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cierra con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona el contenedor, `false` renderiza en su lugar. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `arrow` | `boolean` | `false` | Posiciona la parte de la flecha. Renderiza el componente de flecha dentro de content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longitud del borde de la flecha y separación desde los bordes del popup, en píxeles. |
| `delay` | `number` | `500` | Retardo de apertura al pasar el cursor en milisegundos. |
| `closeDelay` | `number` | `100` | Retardo antes de cerrar tras salir el puntero o el foco. |
| `hoverableContent` | `boolean` | `true` | Mantiene abierto mientras el puntero está sobre content. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Emitido en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El slot por defecto recibe `{ open }`. |

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al elemento. Mientras está abierto recibe `aria-describedby`; hacer clic cierra pero nunca abre. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al `div` de content con `role="tooltip"`. El contenido no es enfocable. |

El hover abre tras `delay`, el foco abre de inmediato, y Escape o una pulsación fuera cierran. El hover táctil se ignora. `TooltipArrow` acepta `as` y reenvía los atributos restantes.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <Tooltip v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <TooltipTrigger>Edit profile</TooltipTrigger>
    <TooltipContent>Update your profile information.</TooltipContent>
  </Tooltip>
</template>
```

### Animation configuration

`Tooltip` acepta la misma opción `animation` que Popover: pasa `true` o una configuración como `{ duration: 160 }`. Consulta las [opciones de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md#popover).

### `as`

Cada parte renderiza una etiqueta por defecto sensata. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## Dialog

### Quick start

```vue
<script setup lang="ts">
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@zealakit/overlay-vue";
</script>

<template>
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
</template>
```

### `Dialog` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | — | Los diálogos no se anclan. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cierra con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona el contenedor, `false` renderiza en su lugar. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, contención de foco, fondo inerte, bloqueo de scroll. |
| `lockScroll` | `boolean` | `modal` | Bloquea el scroll del documento mientras está abierto. |
| `trapFocus` | `boolean` | `modal` | Contiene el foco mientras esta capa esté arriba del todo. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` cuando es modal | Dónde cae el foco al abrir; `null` mantiene el foco en su sitio. |
| `restoreFocus` | `boolean` | `true` | Restaura el foco al cerrar. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Emitido en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El slot por defecto recibe `{ open }`. |

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al elemento. Establece `aria-haspopup="dialog"`, `aria-expanded` y `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al `div` de content con `role="dialog"`. Añade `DialogTitle` o `aria-label` para un nombre accesible. |

`DialogBackdrop` envuelve el viewport y content, por lo que el backdrop, el viewport y content hacen portal y alternan como una unidad. `DialogHeader` y `DialogFooter` son envoltorios de diseño; `DialogTitle` y `DialogDescription` conectan `aria-labelledby` y `aria-describedby`; `DialogClose` cierra el diálogo. Todos aceptan `as`.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <Dialog v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <DialogTrigger>Edit profile</DialogTrigger>
    <DialogContent>Update your profile information.</DialogContent>
  </Dialog>
</template>
```

### Animation configuration

`Dialog` acepta la misma opción `animation` que Popover: pasa `true` o una configuración como `{ duration: 160 }`. Consulta las [opciones de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md#popover).

### `as`

Cada parte renderiza una etiqueta por defecto sensata. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## ContextMenu

### Quick start

```vue
<script setup lang="ts">
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@zealakit/overlay-vue";
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem @select="console.log('edit')">Edit</ContextMenuItem>
      <ContextMenuSeparator />
      <ContextMenuItem disabled>Delete</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
```

### `ContextMenu` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. Usa `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora el trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Lado más `-start` o `-end` opcional. |
| `offset` / `alignOffset` | `number` | `0` | Separación en el eje principal y desplazamiento en el eje transversal en píxeles. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Manejo de colisiones y reposicionamiento al hacer scroll y redimensionar. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Cierra con Escape o con una pulsación primaria fuera. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` hace portal a `document.body`, un elemento selecciona el contenedor, `false` renderiza en su lugar. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Emitido en cada cambio; `reason` es `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` o `programmatic`. El slot por defecto recibe `{ open }`. |

La raíz no renderiza ningún elemento. Posee el estado y lo comparte con sus partes, por lo que usar una parte fuera de su raíz lanza un error claro.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Etiqueta a renderizar. Usa un elemento enfocable. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al elemento. Establece `tabindex="0"`; el clic derecho, la tecla Context Menu y Shift+F10 abren el menú. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Etiqueta a renderizar. |
| `...attrs` | `HTMLAttributes` | — | Reenviado al `div` de content con `role="menu"`. Las teclas de flecha, Home, End y typeahead mueven el foco; el menú no atrapa el foco. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Se omite en la navegación por teclado y nunca se activa. |
| `closeOnSelect` | `boolean` | `true` | Pasa `false` para mantener el menú abierto tras seleccionar. |
| `as` | `string \| Component` | `"div"` | Etiqueta a renderizar. |
| `@select` | `(event: MouseEvent) => void` | — | Llamado al hacer clic o activar con el teclado. El elemento renderiza `role="menuitem"`, `aria-disabled` y `data-disabled`; los demás atributos se reenvían. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` y `ContextMenuShortcut` son estructurales. Submenús, elementos checkbox y radio no forman parte de este paquete; usa React para ellos.

### Controlled usage

```vue
<script setup lang="ts">
import { ref } from "vue";
const open = ref(false);
</script>

<template>
  <ContextMenu v-model:open="open" @open-change="(next, reason) => console.log(next, reason)">
    <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
    <ContextMenuContent>Update your profile information.</ContextMenuContent>
  </ContextMenu>
</template>
```

### Animation configuration

`ContextMenu` acepta la misma opción `animation` que Popover: pasa `true` o una configuración como `{ duration: 160 }`. Consulta las [opciones de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md#popover).

### `as`

Cada parte renderiza una etiqueta por defecto sensata. Pasa `as` para cambiarla, por ejemplo `as="span"` para envolver un botón deshabilitado en un elemento enfocable. La parte conserva sus ids, atributos ARIA y refs.

## Composables

Los componentes están construidos sobre estos composables. Úsalos directamente cuando necesites tu propio marcado.

| Export | Purpose |
| --- | --- |
| `usePopover(options)` / `useTooltip(options)` / `useDialog(options)` / `useContextMenu(options)` | Composables controladores sobre template refs. |
| `useOverlayComponent(kind, options)` | La forma genérica de los cuatro composables. |
| `usePositioner(options)` | Posicionador reactivo que devuelve un resultado `shallowRef`. |
| `useLayer(options)` | Registra una capa mientras está montada; capas anidadas mediante `parent`. |
| `useOverlay(options)` | Estado abierto no controlado compuesto a partir de `usePositioner` y `useLayer`. |
| `useEscapeKey(handler, options?)` | Listener de Escape con `enabled` y `target`. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitivas de foco reexportadas desde core. |

```vue
<script setup lang="ts">
import { ref } from "vue";
import { usePopover } from "@zealakit/overlay-vue";

const trigger = ref<HTMLElement | null>(null);
const content = ref<HTMLElement | null>(null);
const { isOpen, close } = usePopover({ trigger, content, placement: "bottom-start" });
</script>

<template>
  <button ref="trigger" type="button">Edit profile</button>
  <div ref="content">
    Update your profile information.
    <button type="button" @click="close()">Close</button>
  </div>
</template>
```

Cada opción acepta un `ref` o getter (`MaybeRefOrGetter`) salvo los callbacks. El valor devuelto tiene `isOpen` (`Ref<boolean>`), `controller`, `contentId`, `open()`, `close()`, `toggle()`, `setOpen()`, `update()` y `dispose()`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Elemento que ancla e invoca el overlay. |
| `content` | `HTMLElement` | **required** | Elemento flotante de tu propiedad. El controlador alterna `hidden` y `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Elemento backdrop del Dialog. |
| `open` | `boolean` | — | Visibilidad controlada; refleja el estado externo con `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora los triggers. |
| `onOpenChange` | `(open, reason) => void` | — | Llamado en cada cambio del usuario o programático. |
| `onSelect` | `(item, event) => void` | — | Solo ContextMenu: se activó un elemento. |
| `portal` | `Element \| null` | — | Mueve content (y backdrop) aquí mientras está abierto. |
| `stack` | `LayerStack` | per-document | Comparte una pila de capas explícita. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre para overlays anidados. |
| `boundaries` | `(Element \| null)[]` | — | Elementos adicionales que cuentan como interiores. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip usa `top` por defecto. Dialog no se ancla. |
| `offset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `flip` | `boolean` | `true` | Voltea al lado opuesto cuando no hay espacio. |
| `shift` | `boolean` | `true` | Desplaza a lo largo del eje transversal para mantenerse visible. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Reposiciona al hacer scroll, redimensionar y cambiar el diseño. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Solo Popover y Tooltip; tú posees el elemento de la flecha. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivado salvo que se pase `true` o una configuración. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento content. |
| `dismissOnEscape` | `boolean` | `true` | Cierra con Escape (solo la capa superior). |
| `dismissOnOutsidePress` | `boolean` | `true` | Cierra con una pulsación primaria fuera. |
| `modal` | `boolean` | `true` | Solo Dialog: fondo inerte, contención de foco, bloqueo de scroll. |
| `lockScroll` | `boolean` | `true` | Solo Dialog, mientras `modal` esté activo. |
| `trapFocus` | `boolean` | `modal` | Dialog sigue a `modal`; Popover usa `false` por defecto. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: contenedor cuando es modal. ContextMenu: primer elemento. Popover: ninguno. |
| `finalFocus` | `Element \| null` | — | Dónde vuelve el foco al cerrar; por defecto el trigger. |
| `restoreFocus` | `boolean` | `true` | Restaura el foco al cerrar. |
| `delay` | `number` | `500` | Solo Tooltip: retardo de apertura en milisegundos. |
| `closeDelay` | `number` | `100` | Solo Tooltip: retardo de cierre en milisegundos. |
| `hoverableContent` | `boolean` | `true` | Solo Tooltip: mantiene abierto mientras el puntero está sobre content. |
| `labelledBy` / `describedBy` | `string` | — | Solo Dialog: ids para `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover y Dialog: alterna al hacer clic en el trigger. |
| `...` | — | — | No se reenvían otros atributos; establécelos en tus propios elementos. |

## Lifecycle

- No se ejecuta trabajo del DOM durante el render o la configuración SSR; los controladores se crean en `onMounted`.
- Cada composable se limpia en `onScopeDispose`; fuera de un scope, llama al `dispose()` devuelto.
- `dispose()` es idempotente, así que una segunda llamada o un remontaje no hacen nada adicional.
- Los overlays anidados comparten una pila de capas con conteo de referencias por documento, por lo que Escape cierra primero el superior.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` o `"closed"`. |
| `data-open` / `data-closed` | Content | Banderas de presencia para selectores CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Posición resuelta tras flip y shift. |
| `data-animating` | Content | `"enter"` o `"exit"` mientras se ejecuta una animación. |
| `--overlay-transform-origin` | Content | Origen en el borde del ancla para animaciones basadas en clases. |
| `--overlay-arrow-*` | Panel or ancestor | Fondo de la flecha, grosor del borde y color del borde. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Nuxt

Importar el paquete es seguro en el servidor, y el contenido del overlay solo se vuelve interactivo tras el montaje. Envuelve los componentes que crean controladores manualmente en `<ClientOnly>`.

## Agent Skill

Añade la [skill de Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) al directorio skills de tu agente para que siga las reglas de componentes, estilos y accesibilidad de este paquete.

## License

MIT © Zealakit
