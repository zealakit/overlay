# @zealakit/overlay-react

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Popover, Tooltip, Dialog y ContextMenu sin estilos para React. Proporciona componentes compuestos, posicionamiento, cierre por capas, gestión del foco y hooks de bajo nivel. Tú controlas el estilo visual.

Da estilo a las partes mediante `className`, `style` y los hooks `data-*` indicados abajo. El contenido cerrado se desmonta (o se conserva con `keepMounted`), por lo que las animaciones de salida necesitan la prop `animation` para cerrarse limpiamente.

> **Note**
> Overlay es un conjunto enfocado de primitivas sin estilos para Popover, Tooltip, Dialog y ContextMenu. No incluye CSS ni renderiza marcado con estilos, así que mantienes el control total del aspecto visual. Select, Combobox, DatePicker, DropdownMenu, Menubar y command palette no están implementados.
>
> Overlay no sustituye a una biblioteca de UI completa ni a un sistema de diseño. Úsalo cuando necesites primitivas de overlay accesibles sin adoptar un kit grande, o cuando los overlays de tu biblioteca actual sean difíciles de reestilizar.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine

# or npm, yarn, ...
```

Dependencias peer: `react` y `react-dom` `^18.0.0 || ^19.0.0` (una aplicación React ya las proporciona), además de `@zealakit/overlay` y `@zealakit/ui-engine`. Solo ESM. Los puntos de entrada incluyen `"use client"` para Next.js App Router.

## Popover

### Quick start

```tsx
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@zealakit/overlay-react";

export function EditProfile() {
  return (
    <Popover>
      <PopoverTrigger>Edit profile</PopoverTrigger>
      <PopoverContent side="bottom" align="start" sideOffset={8}>
        <PopoverHeader>
          <PopoverTitle>Edit profile</PopoverTitle>
          <PopoverDescription>Update your profile information.</PopoverDescription>
        </PopoverHeader>
        <PopoverClose>Close</PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
```

### `Popover` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlada. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` es `trigger`, `outside-press`, `escape`, `close-button` o `programmatic`. |
| `dismissOnEscape` | `boolean` | `true` | Cerrar al pulsar Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | Cerrar con una pulsación primaria fuera. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Dirección para la alineación start/end. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre cuando se anida en una capa personalizada. |
| `children` | `ReactNode` | — | `Popover` no renderiza ningún elemento, por lo que no reenvía otras props. |

La raíz gestiona el estado y los ids generados. Los Popover anidados heredan la capa padre, por lo que Escape cierra primero el hijo.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Combina el comportamiento del disparador en el único hijo en lugar de envolverlo. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Reenviadas al `button` nativo. Establece `aria-expanded` y, mientras está abierto, `aria-controls`. |

Tu `onClick` se ejecuta primero; llamar a `event.preventDefault()` suprime el cambio de estado. Un disparador deshabilitado no se abre.

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Elemento de referencia explícito. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Lado físico del ancla. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Sigue a `dir` para los lados top y bottom. |
| `sideOffset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `collisionPadding` | `number` | `0` | Separación respecto al límite. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Activa o desactiva flip y shift de forma independiente. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `arrow` | `boolean` | `false` | Renderiza una flecha por defecto. |
| `arrowSize` | `number` | `8` | Longitud del borde de la flecha en píxeles. |
| `arrowPadding` | `number` | `0` | Separación entre la flecha y los bordes del popup. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Clase y estilo en línea para la flecha por defecto. |
| `initialFocus` | `boolean` | `false` | Enfoca el primer elemento enfocable al abrir. |
| `trapFocus` | `boolean` | `false` | Retiene el foco mientras esta capa sea la superior. |
| `restoreFocus` | `boolean` | `true` | Devuelve el foco al disparador al cerrar desde dentro. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivada salvo que se pase `true` o una configuración. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envía a `document.body`, un elemento selecciona un contenedor, `false` renderiza en su lugar. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al `div` del popup; las props de posicionamiento se consumen y nunca llegan al DOM. |

No se añade `role`, `aria-modal` ni trampa de foco por defecto; elige el rol adecuado para tu contenido. `PopoverTitle` y `PopoverDescription` conectan `aria-labelledby` y `aria-describedby`. `PopoverPortal`, `PopoverPositioner` y `PopoverPopup` se exportan para composición avanzada.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Popover open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <PopoverTrigger>Edit profile</PopoverTrigger>
  <PopoverContent>Update your profile information.</PopoverContent>
</Popover>;
```

### Arrow and animation configuration

```tsx
<PopoverContent
  arrow
  arrowSize={10}
  animation={{ type: "expand", duration: 220 }}
  className="panel"
>
  Update your profile information.
</PopoverContent>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Establece `false` para desactivar la animación. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` crece desde el borde del ancla; `custom` se infiere cuando se define `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Dirección del desplazamiento; `auto` sigue la ubicación resuelta. |
| `duration` | `number` | `160` | Milisegundos. |
| `delay` | `number` | `0` | Milisegundos. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` o cualquier función de temporización CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Clases CSS o keyframes de Web Animations (array o función). |
| `...` | — | — | Pasa `true` para los valores por defecto. La salida reproduce la entrada a la inversa; el movimiento reducido mantiene solo la opacidad. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `asChild`

```tsx
<PopoverTrigger asChild>
  <MyButton>Edit profile</MyButton>
</PopoverTrigger>
```

`asChild` clona exactamente un hijo y conserva tus refs y manejadores. Los componentes personalizados deben reenviar refs para que el popup pueda posicionarse respecto a ellos.

## Tooltip

### Quick start

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@zealakit/overlay-react";

export function SaveButton() {
  return (
    <TooltipProvider delay={500}>
      <Tooltip>
        <TooltipTrigger>Edit profile</TooltipTrigger>
        <TooltipContent side="top">Update your profile information.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
```

### `TooltipProvider` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `delay` | `number` | `500` | Retardo de apertura al pasar el cursor en milisegundos. |
| `closeDelay` | `number` | `100` | Retardo antes de cerrar tras salir el puntero o el foco. |
| `skipDelayDuration` | `number` | `300` | Ventana tras abrir en la que el siguiente Tooltip se abre inmediatamente. |
| `disableHoverableContent` | `boolean` | `false` | Cierra al salir del disparador aunque el puntero entre en el contenido. |
| `children` | `ReactNode` | — | El proveedor no renderiza ningún elemento. Es opcional; un Tooltip sin él usa los valores por defecto. |

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlada. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` es `hover`, `focus`, `escape`, `outside-press`, `trigger` o `programmatic`. |
| `disabled` | `boolean` | `false` | Nunca se abre. |
| `delay` / `closeDelay` / `disableHoverableContent` | — | provider value | Sobrescribe el proveedor para este Tooltip. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Dirección para la alineación start/end. |
| `children` | `ReactNode` | — | `Tooltip` no renderiza ningún elemento, por lo que no reenvía otras props. |

El hover abre tras `delay`, el foco abre inmediatamente y Escape o una pulsación externa cierran. El hover táctil se ignora. Un Tooltip no registra capa, por lo que nunca bloquea a un Popover o Dialog padre.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Combina el comportamiento del disparador en el único hijo. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Reenviadas al `button` nativo. Mientras está abierto recibe `aria-describedby`; hacer clic cierra pero nunca abre. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Elemento de referencia explícito. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Lado físico del ancla. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Sigue a `dir` para los lados top y bottom. |
| `sideOffset` | `number` | `0` | Separación en el eje principal en píxeles. |
| `alignOffset` | `number` | `0` | Desplazamiento en el eje transversal en píxeles. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Límite de colisión. |
| `collisionPadding` | `number` | `0` | Separación respecto al límite. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Activa o desactiva flip y shift de forma independiente. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Automático: `absolute`, o `fixed` para anclas fixed/sticky. |
| `arrow` | `boolean` | `false` | Renderiza una flecha por defecto. |
| `arrowSize` | `number` | `8` | Longitud del borde de la flecha en píxeles. |
| `arrowPadding` | `number` | `0` | Separación entre la flecha y los bordes del popup. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Clase y estilo en línea para la flecha por defecto. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivada salvo que se pase `true` o una configuración. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envía a `document.body`, un elemento selecciona un contenedor, `false` renderiza en su lugar. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al `div` del popup con `role="tooltip"`. El popup no es enfocable. |

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Tooltip open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <TooltipTrigger>Edit profile</TooltipTrigger>
  <TooltipContent>Update your profile information.</TooltipContent>
</Tooltip>;
```

### Arrow and animation configuration

```tsx
<TooltipContent arrow arrowSize={6} animation={{ duration: 120 }}>
  Update your profile information.
</TooltipContent>
```

Las opciones son las mismas que en [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md#arrow-and-animation-configuration).

### Disabled triggers

```tsx
<Tooltip>
  <TooltipTrigger asChild>
    <span tabIndex={0}>
      <button type="button" disabled>Edit profile</button>
    </span>
  </TooltipTrigger>
  <TooltipContent>Editing is unavailable.</TooltipContent>
</Tooltip>
```

Un botón nativo deshabilitado no puede recibir el foco, así que envuélvelo en un elemento enfocable. Usa Popover en su lugar cuando el contenido sea interactivo.

## Dialog

### Quick start

```tsx
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@zealakit/overlay-react";

export function EditProfile() {
  return (
    <Dialog>
      <DialogTrigger>Edit profile</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Update your profile information.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose>Cancel</DialogClose>
          <button type="submit">Save</button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### `Dialog` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlada. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` es `trigger`, `outside-press`, `escape`, `close-button` o `programmatic`. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, contención del foco, fondo inerte, bloqueo de scroll. |
| `lockScroll` | `boolean` | `modal` | Bloquea el desplazamiento del documento mientras está abierto. |
| `dismissOnEscape` | `boolean` | `true` | Cerrar al pulsar Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | Cerrar al pulsar en el fondo o fuera. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Dirección pasada al popup. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre cuando se anida en una capa personalizada. |
| `children` | `ReactNode` | — | `Dialog` no renderiza ningún elemento, por lo que no reenvía otras props. |

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Combina el comportamiento del disparador en el único hijo. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Reenviadas al `button` nativo. Establece `aria-haspopup="dialog"`, `aria-expanded` y `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean` | `modal` | Renderiza el fondo estructural. |
| `initialFocus` | `"container" \| "first" \| Element \| (() => Element \| null) \| null` | `"container"` when modal | Dónde cae el foco al abrir; `null` mantiene el foco en su lugar. |
| `finalFocus` | `Element \| (() => Element \| null) \| null` | — | Dónde vuelve el foco al cerrar; por defecto al disparador. |
| `restoreFocus` | `boolean` | `true` | Restaura el foco al cerrar. |
| `keepMounted` | `boolean` | `false` | Mantiene el contenido cerrado en el DOM como `hidden` para transiciones del consumidor. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivada salvo que se pase `true` o una configuración. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envía a `document.body`, un elemento selecciona un contenedor, `false` renderiza en su lugar. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al `div` del popup con `role="dialog"`. |

Añade un `DialogTitle` o un `aria-label`; el diálogo no tiene nombre accesible sin uno. `DialogHeader`, `DialogFooter` y `DialogClose` son utilidades de diseño y cierre; no se inyecta ningún botón de cierre. `DialogPortal`, `DialogBackdrop`, `DialogViewport` y `DialogPopup` se exportan para composición avanzada.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <DialogContent>
    <DialogTitle>Edit profile</DialogTitle>
  </DialogContent>
</Dialog>;
```

### Animation configuration

```tsx
<DialogContent animation={{ duration: 200 }}>
  <DialogTitle>Edit profile</DialogTitle>
</DialogContent>
```

Las opciones son las mismas que en [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md#arrow-and-animation-configuration). El diálogo hace zoom desde el centro y el fondo solo se desvanece.

### `keepMounted`

El contenido cerrado se desmonta por defecto. Con `keepMounted` permanece como `hidden` con `data-state="closed"`. La contención del foco y el bloqueo de scroll se liberan en el momento en que el diálogo se cierra, por lo que las transiciones de salida nunca dejan la página en modo modal.

## ContextMenu

### Quick start

```tsx
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@zealakit/overlay-react";

export function ProfileCard() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onSelect={() => console.log("edit")}>Edit</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem disabled>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
```

### `ContextMenu` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilidad controlada. |
| `defaultOpen` | `boolean` | `false` | Visibilidad inicial cuando no es controlada. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` es `trigger`, `outside-press`, `escape`, `select` o `programmatic`. |
| `disabled` | `boolean` | `false` | Deja intacto el menú nativo del navegador. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Dirección; invierte el lado del submenú y las teclas de flecha. |
| `parentLayer` | `LayerStackHandle \| null` | — | Capa padre cuando se anida en una capa personalizada. |
| `children` | `ReactNode` | — | `ContextMenu` no renderiza ningún elemento, por lo que no reenvía otras props. |

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Usa un elemento existente como objetivo. |
| `disabled` | `boolean` | `false` | Ignora la invocación. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Reenviadas a un `div` enfocable. Clic derecho, la tecla Context Menu y Shift+F10 abren el menú. |

La invocación con puntero se ancla en el cursor; la invocación con teclado se ancla en el disparador. Asigna al disparador un rol o etiqueta acorde a tu objetivo.

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Lado físico del ancla. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Sigue a `dir` para los lados top y bottom. |
| `sideOffset` / `alignOffset` / `collisionPadding` | `number` | `0` | Desplazamientos y separación del límite en píxeles. |
| `collisionBoundary` / `collisionAvoidance` / `positionMethod` | — | — | Igual que en Popover. |
| `animation` | `boolean \| AnimationConfig` | — | Desactivada salvo que se pase `true` o una configuración. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envía a `document.body`, un elemento selecciona un contenedor, `false` renderiza en su lugar. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Reenviadas al `div` del popup con `role="menu"`. Las flechas, Home, End y la escritura anticipada mueven el foco; el menú no atrapa el foco. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Omitido por la navegación con teclado y nunca se activa. |
| `onSelect` | `(event) => void` | — | Recibe un evento con `preventDefault()` y `originalEvent`. |
| `closeOnSelect` | `boolean` | `true` | Establece `false` o llama a `event.preventDefault()` para mantener el menú abierto. |
| `asChild` | `boolean` | `false` | Usa tu propio elemento como elemento de menú. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Reenviadas al `div` del elemento con `role="menuitem"`. |

### `ContextMenuCheckboxItem` / `ContextMenuRadioGroup` / `ContextMenuRadioItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | — | Estado del elemento checkbox, controlado o no controlado. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Se llama cuando cambia el elemento checkbox. |
| `value` / `defaultValue` | `string` | — | Valor seleccionado de `RadioGroup`; `RadioItem` requiere `value`. |
| `onValueChange` | `(value: string) => void` | — | Se llama cuando cambia la selección radio. |
| `closeOnSelect` | `boolean` | `false` | Los elementos checkbox y radio mantienen el menú abierto por defecto. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Reenviadas con `role="menuitemcheckbox"` o `role="menuitemradio"` y `aria-checked`. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` y `ContextMenuShortcut` son estructurales. Los submenús usan `ContextMenuSub` (`defaultOpen`, no controlado), `ContextMenuSubTrigger` y `ContextMenuSubContent`, que acepta las mismas props de posicionamiento que `ContextMenuContent` y se abre hacia la derecha en LTR y hacia la izquierda en RTL.

### Controlled usage

```tsx
const [open, setOpen] = useState(false);

<ContextMenu open={open} onOpenChange={(next, reason) => setOpen(next)}>
  <ContextMenuTrigger>Edit profile</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Edit</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>;
```

### Animation configuration

```tsx
<ContextMenuContent animation={{ type: "expand", duration: 160 }}>
  <ContextMenuItem>Edit</ContextMenuItem>
</ContextMenuContent>
```

Las opciones son las mismas que en [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md#arrow-and-animation-configuration). ContextMenu no tiene flecha.

### `onSelect`

```tsx
<ContextMenuItem
  onSelect={(event) => {
    event.preventDefault(); // keep the menu open
    console.log(event.originalEvent);
  }}
>
  Edit
</ContextMenuItem>
```

Seleccionar un elemento cierra todo el árbol del menú. Escape y las pulsaciones externas cierran primero solo el submenú superior.

## Hooks

| Export | Purpose |
| --- | --- |
| `usePositioner(options)` | Refs de callback más el último `PositionerResult`; acepta opciones del positioner del core y un `reference` explícito. |
| `useLayer(options)` | Registra una capa mientras está montada: `element`, `reference`, `parent`, `boundaries`, `dismissOnEscape`, `dismissOnOutsidePress`, `onDismiss`. |
| `useOverlay(options)` | Estado de apertura no controlado compuesto a partir de los dos hooks anteriores; devuelve `isOpen`, `open`, `close`, `toggle`, refs y `floatingStyles`. |
| `useEscapeKey(handler, options?)` | Listener de Escape con `enabled` y `target`. |
| `Portal` | Renderiza children en `document.body` o en un contenedor tras el montaje; renderiza `null` en el servidor. |

```tsx
const { referenceRef, floatingRef, result } = usePositioner({
  placement: "bottom-start",
  offset: 8,
});

<button ref={referenceRef}>Edit profile</button>;
<div
  ref={floatingRef}
  style={{ position: result?.strategy ?? "fixed", left: result?.x ?? 0, top: result?.y ?? 0 }}
/>;
```

Los hooks crean objetos del core en efectos, nunca durante el renderizado, y son seguros bajo Strict Mode. Los helpers de foco del core (`createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus`) se reexportan.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Popup, trigger | `"open"` o `"closed"`; `"closed"` es observable con `keepMounted` o `animation`. |
| `data-open` / `data-closed` | Popup | Indicadores de presencia para selectores CSS. |
| `data-side` / `data-align` | Popup, arrow | Ubicación resuelta tras flip y shift. |
| `data-animating` | Popup | `"enter"` o `"exit"` mientras se ejecuta una animación. |
| `data-modal` / `data-non-modal` / `data-nested` / `data-nested-dialog-open` | Dialog popup | Modo y estado de anidamiento. |
| `data-disabled` | Menu items | Se establece en elementos deshabilitados. |
| `--popover-anchor-width` / `--popover-anchor-height` | Popover popup | Tamaño del disparador, para igualar anchos. |
| `--tooltip-anchor-width` / `--tooltip-anchor-height` | Tooltip popup | Tamaño del disparador. |
| `--overlay-transform-origin` | Popup | Origen en el borde del ancla para animaciones basadas en clases. |
| `--overlay-arrow-*` | Panel or ancestor | Fondo, ancho de borde y color de borde de la flecha. |

## Next.js App Router

Cada punto de entrada incluye `"use client"`, así que importa los componentes desde componentes cliente. La importación es segura en el servidor y el contenido del overlay solo se renderiza después del montaje.

```tsx
"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@zealakit/overlay-react";
```

## Agent Skill

Añade la [Overlay React skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) al directorio de skills de tu agente para que siga las reglas de componentes, estilos y accesibilidad de este paquete.

## License

MIT © Zealakit