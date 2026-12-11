# @zealakit/overlay-vanilla

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Popover, Tooltip, Dialog y ContextMenu headless para TypeScript y JavaScript puro. Ofrece marcado declarativo `data-*`, controladores imperativos, posicionamiento, pila de capas, gestión del foco y atributos ARIA sobre elementos que tú controlas. Tú controlas el estilo visual.

Estiliza el trigger y el contenido con tu propio CSS y los hooks `data-*` indicados abajo. El controlador alterna `hidden` en el contenido, así que mantén las animaciones de salida en `animation` en lugar de depender de `display: none`.

> **Note**
> Overlay es un conjunto enfocado y headless de primitivas para Popover, Tooltip, Dialog y ContextMenu. No incluye CSS ni renderiza marcado con estilos, por lo que mantienes el control total de la apariencia. Select, Combobox, DatePicker, DropdownMenu, Menubar y command palette no están implementados.
>
> Overlay no sustituye a una biblioteca de UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de overlay accesibles sin adoptar un kit grande, o cuando los overlays de tu biblioteca actual sean difíciles de reestilizar.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine

# or npm, yarn, ...
```

Dependencias peer: `@zealakit/overlay` y `@zealakit/ui-engine`. Solo ESM.

## Public API

| Export | Purpose |
| --- | --- |
| `initOverlays(root?)` | Convierte el marcado `[data-overlay]` en controladores; devuelve `{ get, refresh, destroy }`. |
| `createPopover(options)` | Panel anclado no modal con alternancia por clic. |
| `createTooltip(options)` | Tooltip al pasar el cursor y al enfocar, con retardos y `role="tooltip"`. |
| `createDialog(options)` | Diálogo modal o no modal con contención de foco y bloqueo de desplazamiento. |
| `createContextMenu(options)` | Menú de clic derecho y teclado con roving focus y typeahead. |
| `createOverlay(options)` | Popover de bajo nivel activado por clic sobre una referencia y un elemento flotante. |
| `createFloating(options)` | Posicionador principal que escribe `position`, `left`, `top` y `data-placement`. |
| `createLayerStack(options?)` | Registro de capas para un documento: ordenación, anidación, Escape y enrutamiento exterior. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitivas de foco para overlays personalizados. |

## Markup

### Quick start

```html
<div data-overlay="popover" data-placement="bottom-start" data-offset="8">
  <button data-trigger type="button">Edit profile</button>
  <div data-content hidden>
    <h2 data-title>Edit profile</h2>
    <p data-description>Update your profile information.</p>
    <button data-close type="button">Close</button>
  </div>
</div>
```

```ts
import { initOverlays } from "@zealakit/overlay-vanilla";

const overlays = initOverlays();

document.addEventListener("overlay-change", (event) => {
  console.log((event as CustomEvent).detail); // { open, reason }
});
```

### Host attributes

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data-overlay` | `"popover" \| "tooltip" \| "dialog" \| "context-menu"` | **required** | Tipo de overlay que crea el host. |
| `data-placement` | `Placement` | `"bottom-start"` | Tooltip usa `top` por defecto. Dialog no está anclado. |
| `data-offset` / `data-align-offset` / `data-padding` | `number` | `0` | Espaciados y desplazamientos en píxeles. |
| `data-flip` / `data-shift` / `data-auto-update` | `boolean` | `true` | Escribe `false` para desactivar. |
| `data-strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `data-dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento de contenido. |
| `data-dismiss-on-escape` / `data-dismiss-on-outside-press` | `boolean` | `true` | Escribe `false` para desactivar. |
| `data-portal` | `"inline" \| "#selector"` | `document.body` | `inline` mantiene el contenido en su lugar; un selector elige un contenedor. |
| `data-animation` / `data-animation-duration` | `"true" \| "fade" \| "expand"` / `number` | — | Desactivada salvo que se indique. La duración está en milisegundos. |
| `data-arrow-size` | `number` | `8` | Se usa cuando el contenido tiene `[data-arrow]`. |
| `data-delay` / `data-close-delay` / `data-hoverable-content` | `number` / `boolean` | `500` / `100` / `true` | Solo Tooltip. |
| `data-modal` / `data-lock-scroll` / `data-trap-focus` | `boolean` | `true` / `modal` / `modal` | Solo Dialog. |
| `data-initial-focus` / `data-restore-focus` | `"container" \| "first" \| "none"` / `boolean` | `"container"` cuando es modal / `true` | Dónde cae el foco al abrir y si regresa al cerrar. |
| `data-default-open` / `data-disabled` | `boolean` | `false` | Estado inicial y estado deshabilitado. |
| `...` | — | — | Los demás atributos permanecen en el host. El host emite `overlay-change` con `{ open, reason }` y, para menús contextuales, `overlay-select` con `{ item, event }`; ambos burbujean. |

> Dentro de un Dialog modal, un Popover o Tooltip se portalea al contenido del Dialog en lugar de a `document.body`, para que la trampa de foco del Dialog lo incluya. Entonces se le aplican los estilos y el `overflow` del Dialog. Un destino explícito, o desactivar el portal, se respeta.

### Child markers

| Attribute | Where | Purpose |
| --- | --- | --- |
| `[data-trigger]` | Hijo directo del host | Elemento que abre el overlay. Se usa un sustituto oculto si falta. |
| `[data-content]` | Hijo directo del host, o dentro de `[data-backdrop]` | Elemento flotante; añádele `hidden` en el marcado. |
| `[data-backdrop]` | Hijo directo del host | Envoltorio de Dialog. Puede contener el contenido, y entonces ambos se portalean y alternan como una unidad. |
| `[data-arrow]` | Dentro del contenido | Elemento flecha para Popover y Tooltip; posicionado por el controlador. |
| `[data-title]` / `[data-description]` | Dentro del contenido | Obtiene un id y conecta `aria-labelledby` / `aria-describedby` en el contenido. |
| `[data-close]` | Dentro del contenido | Cierra el overlay al que pertenece al hacer clic. |
| `[data-item]` | Dentro del contenido de un context-menu | Se convierte en `role="menuitem"`; añade `data-disabled` para deshabilitar y `data-keep-open` para mantener abierto. |

`initOverlays()` omite los hosts que ya tienen un controlador, así que llamarlo dos veces es seguro. Tras añadir o quitar marcado llama a `refresh()`; llama a `destroy()` cuando la página se desmonte. `get(idOrElement)` devuelve el controlador de un host.

## Usage

### Quick start

```ts
import { createDialog } from "@zealakit/overlay-vanilla";

const dialog = createDialog({
  trigger: document.querySelector<HTMLElement>("#open")!,
  content: document.querySelector<HTMLElement>("#panel")!,
  onOpenChange: (open, reason) => console.log(open, reason),
});

document.querySelector("#close")?.addEventListener("click", () => dialog.close());
```

### Controller options

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Elemento que ancla e invoca el overlay. |
| `content` | `HTMLElement` | **required** | Elemento flotante de tu propiedad. El controlador alterna `hidden` y `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Elemento backdrop del Dialog. |
| `open` | `boolean` | — | Visibilidad controlada; refleja el estado externo con `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora los triggers. |
| `onOpenChange` | `(open, reason) => void` | — | Se llama en cada cambio del usuario o programático. |
| `onSelect` | `(item, event) => void` | — | Solo ContextMenu: se activó un elemento. |
| `portal` | `Element \| null` | — | Mueve el contenido (y el backdrop) aquí mientras está abierto. |
| `stack` | `LayerStack` | per-document | Comparte una pila de capas explícita. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre para overlays anidados. |
| `boundaries` | `(Element \| null)[]` | — | Elementos adicionales que cuentan como interiores. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip usa `top` por defecto. Dialog no está anclado. |
| `offset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `flip` | `boolean` | `true` | Voltear al lado opuesto cuando no hay espacio. |
| `shift` | `boolean` | `true` | Desplazar a lo largo del eje transversal para mantenerse visible. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Reposicionar al desplazarse, redimensionar y cambiar el layout. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Solo Popover y Tooltip; tú eres dueño del elemento flecha. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivada salvo que se pase `true` o una configuración. |
| `dir` | `"ltr" \| "rtl"` | — | Aplicado al elemento de contenido. |
| `dismissOnEscape` | `boolean` | `true` | Cerrar con Escape (solo la capa superior). |
| `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con una pulsación principal fuera. |
| `modal` | `boolean` | `true` | Solo Dialog: fondo inerte, contención de foco, bloqueo de scroll. |
| `lockScroll` | `boolean` | `true` | Solo Dialog, mientras `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog sigue `modal`; Popover usa `false` por defecto. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: contenedor cuando es modal. ContextMenu: primer elemento. Popover: ninguno. |
| `finalFocus` | `Element \| null` | — | Dónde vuelve el foco al cerrar; por defecto al trigger. |
| `restoreFocus` | `boolean` | `true` | Restaurar el foco al cerrar. |
| `delay` | `number` | `500` | Solo Tooltip: retardo de apertura en milisegundos. |
| `closeDelay` | `number` | `100` | Solo Tooltip: retardo de cierre en milisegundos. |
| `hoverableContent` | `boolean` | `true` | Solo Tooltip: mantener abierto mientras el puntero está sobre el contenido. |
| `labelledBy` / `describedBy` | `string` | — | Solo Dialog: ids para `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover y Dialog: alternar al hacer clic en el trigger. |
| `...` | — | — | No se reenvían otros atributos; configúralos en tus propios elementos. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Visibilidad actual (solo lectura). |
| `contentId` | `string` | — | Id asignado al elemento de contenido. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Cambia la visibilidad y llama a `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: abre en `{ x, y }`; `null` ancla al trigger. |
| `setOpen(open)` | `void` | — | Refleja el estado controlado sin llamar a `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Actualiza opciones tras la creación. |
| `update()` | `Promise<PositionerResult \| null>` | — | Recalcula; resuelve a `null` mientras está cerrado. |
| `subscribe(listener)` | `() => void` | — | Se llama de inmediato y en cada cambio con `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotente; elimina listeners y restaura atributos. |

Los controladores son no controlados por defecto. Pasa `open` y llama a `setOpen()` cuando tu propio estado controle la visibilidad; `onOpenChange` sigue informando la intención del usuario.

### Controlled usage

```ts
let open = false;
const popover = createPopover({
  trigger,
  content,
  open,
  onOpenChange: (next) => {
    open = next;
    popover.setOpen(open);
  },
});
```

### Animation configuration

```ts
createPopover({
  trigger,
  content,
  arrow: { element: arrowEl, size: 10, padding: 8 },
  animation: { type: "expand", duration: 220 },
});
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Pon `false` para desactivar la animación. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` crece desde el borde del ancla; `custom` se infiere cuando `custom` está definido. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Dirección del desplazamiento; `auto` sigue la ubicación resuelta. |
| `duration` | `number` | `160` | Milisegundos. |
| `delay` | `number` | `0` | Milisegundos. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` o cualquier función de temporización CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Clases CSS o keyframes de Web Animations (array o función). |
| `...` | — | — | Pasa `true` para los valores por defecto. La salida reproduce la entrada al revés; el movimiento reducido conserva solo la opacidad. |

### `createOverlay`

```ts
const overlay = createOverlay({
  reference: trigger,
  floating: panel,
  placement: "bottom-start",
  portal: document.body,
  onOpenChange: (open, reason) => console.log(open, reason),
});
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reference` | `Element` | **required** | Elemento ancla; hacer clic en él alterna cuando `trigger` es `"click"`. |
| `floating` | `HTMLElement` | **required** | Elemento a posicionar. Permanece oculto mientras está cerrado. |
| `trigger` | `"click" \| "none"` | `"click"` | `none` deja la alternancia a tu código. |
| `placement` / `offset` / `alignOffset` / `flip` / `shift` / `padding` / `boundary` / `strategy` / `autoUpdate` | — | — | Igual que las opciones del controlador arriba; `placement` usa `"bottom"` por defecto. |
| `portal` | `Element \| null` | — | Mueve `floating` aquí mientras está abierto; regresa al cerrar. |
| `stack` / `boundaries` / `defaultOpen` / `dismissOnEscape` / `dismissOnOutsidePress` | — | — | Igual que las opciones del controlador arriba. |
| `onOpenChange` | `(open, reason?) => void` | — | `reason` es un motivo de cierre como `"escape-key"` o `"reference-press"` al cerrar. |

`createOverlay` devuelve `isOpen`, `placement`, `open()`, `close(reason?)`, `toggle()`, `update()`, `subscribe(listener)` y `destroy()`. Es un envoltorio ligero sobre el controlador popover.

## Lifecycle

- Crea los controladores después de que existan los elementos y solo en el navegador; `initOverlays`, `createOverlay` y los controladores no hacen nada o lanzan un error sin DOM.
- Evita la doble inicialización: `initOverlays` omite hosts ya inicializados, y los controladores manuales deben ser uno por trigger, reutilizados con `setOptions()`.
- Llama a `destroy()` cuando los elementos desaparezcan. Es idempotente y restaura atributos, posición del portal y foco.
- Los controladores comparten una pila de capas con conteo de referencias por documento salvo que pases `stack`.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` o `"closed"`. |
| `data-open` / `data-closed` | Content | Indicadores de presencia para selectores CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Ubicación resuelta tras flip y shift. |
| `data-animating` | Content | `"enter"` o `"exit"` mientras se ejecuta una animación. |
| `--overlay-transform-origin` | Content | Origen en el borde del ancla para animación basada en clases. |
| `--overlay-arrow-*` | Panel o ancestro | Fondo, ancho del borde y color del borde de la flecha. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Agent Skill

Añade la [Overlay Vanilla skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) al directorio de skills de tu agente para que siga las reglas de componentes, estilos y accesibilidad de este paquete.

## License

MIT © Zealakit
