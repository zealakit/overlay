# @zealakit/overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Núcleo agnóstico de framework para posicionamiento, capas, foco y controladores DOM de Zealakit Overlay. Publicado en npm como `@zealakit/overlay` para uso headless directo o como peer dependency de los adaptadores de framework.

Core no renderiza nada y no incluye CSS. Los controladores solo escriben `position`, `left`, `top` en línea y atributos `data-*`, por lo que tu CSS controla cada aspecto visual y las animaciones de salida finalizan limpiamente.

> **Note**
> Overlay es un conjunto enfocado de primitivas headless para Popover, Tooltip, Dialog y ContextMenu. No incluye CSS ni renderiza marcado con estilos, así que mantienes el control total de la apariencia. Select, Combobox, DatePicker, DropdownMenu, Menubar y command palette no están implementados.
>
> Overlay no sustituye a una librería de UI completa ni a un design system. Úsalo cuando necesites primitivas de overlay accesibles sin adoptar un kit grande, o cuando los overlays de tu librería actual sean difíciles de reestilizar.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/ui-engine
```

`@zealakit/overlay` tiene cero dependencias en tiempo de ejecución y declara `@zealakit/ui-engine` como peer dependency para que cada paquete Zealakit en la página comparta una misma pila de capas, una pila de foco y una live region.

## Public API

| Export | Purpose |
| --- | --- |
| `createPositioner(options)` | Posicionador con detección de colisiones: `setReference`, `setFloating`, `setOptions`, `update`, `subscribe`, `dispose`. |
| `computePosition`, `resolvePlacementCoordinates`, `parsePlacement`, `DEFAULT_PLACEMENT` | Cálculo síncrono de placement sin manejo de colisiones. |
| `getArrowStyles`, `applyArrowStyles`, `resetArrowStyles`, `snapshotArrowStyles` | Utilidades de geometría de flecha para integraciones personalizadas. |
| `createLayerStack`, `acquireSharedLayerStack`, `createLayerStackRegistry` | Ordenación de capas más un par de listeners Escape/outside por documento. |
| `createLayer` | Máquina de estados abierto/cerrado con suscripción. |
| `createOverlayController` | Controlador DOM compartido para popover, tooltip, dialog y context menu. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitivas de foco. |
| `acquireModalBackground` | Marca los hermanos de body como inert mientras un modal está abierto; se apila por documento. |
| `moveToPortal`, `restorePortal` | Mueve un elemento a un portal destino y lo devuelve a su lugar. |
| `getMenuItems`, `moveMenuFocus`, `focusFirstMenuItem`, `focusLastMenuItem`, `focusMenuTypeahead`, `createTypeaheadBuffer` | Roving focus y typeahead para menús. |
| `lockBodyScroll` | Bloqueo de scroll del body con conteo de referencias. |
| `runOverlayAnimation`, `createFadeKeyframes`, `createExpandKeyframes`, `normalizeAnimationConfig` | Ejecutor de animaciones de entrada/salida y utilidades. |
| `listen`, `isEscapeKey`, `isOutsidePress`, `isPointerOutside`, `isPrimaryPointer`, `isBrowser` | Utilidades de eventos y entorno. |
| `isSamePositionerResult` | Compara resultados del posicionador para omitir actualizaciones redundantes. |

## Usage

### Quick start

```ts
import { createPositioner } from "@zealakit/overlay";

const positioner = createPositioner({
  reference: trigger,
  floating: panel,
  placement: "bottom-start",
  offset: 8,
});

positioner.subscribe(({ x, y, placement, strategy }) => {
  Object.assign(panel.style, { position: strategy, left: `${x}px`, top: `${y}px` });
  panel.dataset.placement = placement;
});

await positioner.update();
positioner.dispose();
```

### `createPositioner` options

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reference` | `ReferenceElement \| null` | — | Elemento ancla o `{ getBoundingClientRect }` virtual. |
| `floating` | `HTMLElement \| null` | — | Elemento a posicionar. |
| `placement` | `Placement` | `"bottom"` | Lado más `-start` o `-end` opcional. |
| `offset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `flip` | `boolean` | `true` | Voltear al lado opuesto al desbordar. |
| `shift` | `boolean` | `true` | Desplazar por el eje transversal para mantenerse visible. |
| `padding` | `number` | `0` | Separación respecto al límite. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Reposicionar al hacer scroll, redimensionar y cambiar el layout. |
| `arrow` | `{ element, padding? } \| null` | `null` | Medir un elemento flecha e informar su desplazamiento. |
| `...` | — | — | El posicionador solo acepta estas opciones y nunca toca el foco, ARIA ni `hidden`. |

`update()` resuelve `null` cuando falta un elemento o está desconectado, o cuando una actualización más reciente lo reemplaza. Los suscriptores solo reciben la medición más reciente.

### Controller options

`createOverlayController({ kind, ... })` recibe `kind` (`"popover" | "tooltip" | "dialog" | "context-menu"`) además de las opciones siguientes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Elemento que ancla e invoca el overlay. |
| `content` | `HTMLElement` | **required** | Elemento flotante de tu propiedad. El controlador alterna `hidden` y `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Elemento backdrop de Dialog. |
| `open` | `boolean` | — | Visibilidad controlada; refleja el estado externo con `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no está controlado. |
| `disabled` | `boolean` | `false` | Cierra el overlay e ignora los triggers. |
| `onOpenChange` | `(open, reason) => void` | — | Se llama en cada cambio del usuario o programático. |
| `onSelect` | `(item, event) => void` | — | Solo ContextMenu: se activó un elemento. |
| `portal` | `Element \| null` | — | Mueve content (y backdrop) aquí mientras está abierto. |
| `stack` | `LayerStack` | per-document | Comparte una pila de capas explícita. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre para overlays anidados. |
| `boundaries` | `(Element \| null)[]` | — | Elementos adicionales que cuentan como interiores. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip usa `top` por defecto. Dialog no está anclado. |
| `offset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `flip` | `boolean` | `true` | Voltear al lado opuesto cuando no hay espacio. |
| `shift` | `boolean` | `true` | Desplazar por el eje transversal para mantenerse visible. |
| `padding` | `number` | `0` | Separación respecto al límite de colisión. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Reposicionar al hacer scroll, redimensionar y cambiar el layout. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Solo Popover y Tooltip; tú eres dueño del elemento flecha. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivada salvo que se pase `true` o una configuración. |
| `dir` | `"ltr" \| "rtl"` | — | Se aplica al elemento content. |
| `dismissOnEscape` | `boolean` | `true` | Cerrar con Escape (solo la capa superior). |
| `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con una pulsación primaria en el exterior. |
| `modal` | `boolean` | `true` | Solo Dialog: fondo inert, contención de foco, bloqueo de scroll. |
| `lockScroll` | `boolean` | `true` | Solo Dialog, mientras `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog sigue a `modal`; Popover usa `false` por defecto. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: contenedor cuando es modal. ContextMenu: primer elemento. Popover: ninguno. |
| `finalFocus` | `Element \| null` | — | A dónde vuelve el foco al cerrar; por defecto el trigger. |
| `restoreFocus` | `boolean` | `true` | Restaurar el foco al cerrar. |
| `delay` | `number` | `500` | Solo Tooltip: retardo de apertura en milisegundos. |
| `closeDelay` | `number` | `100` | Solo Tooltip: retardo de cierre en milisegundos. |
| `hoverableContent` | `boolean` | `true` | Solo Tooltip: mantener abierto mientras el puntero esté sobre content. |
| `labelledBy` / `describedBy` | `string` | — | Solo Dialog: ids para `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover y Dialog: alternar al hacer clic en el trigger. |
| `...` | — | — | No se reenvían otros atributos; configúralos en tus propios elementos. |

El controlador establece `role`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `hidden` y `data-state` según el tipo elegido. Escape y las pulsaciones externas solo llegan a la capa superior.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Visibilidad actual (solo lectura). |
| `contentId` | `string` | — | Id asignado al elemento content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Cambia la visibilidad y llama a `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: abre en `{ x, y }`; `null` ancla al trigger. |
| `setOpen(open)` | `void` | — | Refleja el estado controlado sin llamar a `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Actualiza opciones tras la creación. |
| `update()` | `Promise<PositionerResult \| null>` | — | Recalcula; resuelve `null` mientras está cerrado. |
| `subscribe(listener)` | `() => void` | — | Se llama de inmediato y en cada cambio con `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotente; elimina listeners y restaura atributos. |

### Animation configuration

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Pon `false` para desactivar la animación. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` crece desde el borde del ancla; `custom` se infiere cuando se define `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Dirección de desplazamiento; `auto` sigue el placement resuelto. |
| `duration` | `number` | `160` | Milisegundos. |
| `delay` | `number` | `0` | Milisegundos. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` o cualquier función de tiempo CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Clases CSS o keyframes de Web Animations (array o función). |
| `...` | — | — | Pasa `true` para usar los valores por defecto. La salida reproduce la entrada en reversa; reduced motion conserva solo la opacidad. |

## Lifecycle

- Crea posicionadores y controladores solo en el navegador, después de que existan los elementos.
- Llama a `update()` o `setOptions()` mientras esté montado; ambos son seguros al repetirse.
- Llama a `dispose()` o `destroy()` al desmontar. Ambos son idempotentes, así que una doble llamada o una segunda inicialización no hacen nada.
- Importar el paquete es seguro durante SSR; `createOverlayController` lanza un error sin un DOM.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` o `"closed"`. |
| `data-open` / `data-closed` | Content | Indicadores de presencia para selectores CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Placement resuelto tras flip y shift. |
| `data-animating` | Content | `"enter"` o `"exit"` mientras se ejecuta una animación. |
| `--overlay-transform-origin` | Content | Origen en el borde del ancla para animación basada en clases. |
| `--overlay-arrow-*` | Panel or ancestor | Fondo, grosor del borde y color del borde de la flecha. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## License

MIT © Zealakit
