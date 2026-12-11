# @zealakit/overlay-vue

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-Komponenten für Popover, Tooltip, Dialog und ContextMenu in Vue. Bietet Compound-Komponenten, reaktive Positionierung, ebenenbasiertes Schließen, Fokusverwaltung und Low-Level-Composables. Das visuelle Styling liegt vollständig bei dir.

Style die Teile mit `class`, `style` und den unten aufgeführten `data-*`-Hooks. Der Inhalt bleibt im geschlossenen Zustand als `hidden` im DOM und der Controller verwaltet `hidden`, binde es also niemals selbst; mit `animation` bleibt der Inhalt sichtbar, bis der Exit abgeschlossen ist.

> **Note**
> Overlay ist ein fokussiertes Set aus Headless-Primitiven für Popover, Tooltip, Dialog und ContextMenu. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Select, Combobox, DatePicker, DropdownMenu, Menubar und Command Palette sind nicht implementiert.
>
> Overlay ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreie Overlay-Primitive ohne ein großes Kit benötigst oder wenn sich die Overlays deiner aktuellen Bibliothek schwer neu stylen lassen.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-Abhängigkeiten: `vue` `^3.5.0` (eine Vue-App stellt dies bereits bereit), plus `@zealakit/overlay` und `@zealakit/ui-engine`. Nur ESM. Die Komponenten sind reine Render-Funktionen, sodass kein zusätzlicher Build-Schritt nötig ist.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Seite plus optionales `-start` oder `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Abstand entlang der Hauptachse und Versatz entlang der Querachse in Pixeln. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Kollisionsbehandlung und Neupositionierung beim Scrollen und Ändern der Größe. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Schließt bei Escape oder bei einem primären Klick außerhalb. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `arrow` | `boolean` | `false` | Positioniert den Pfeil-Teil. Rendere die Pfeil-Komponente innerhalb des Content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Kantenlänge des Pfeils und Abstand zu den Popup-Rändern, in Pixeln. |
| `trapFocus` | `boolean` | `false` | Hält den Fokus gefangen, solange diese Ebene zuoberst liegt. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Wohin der Fokus beim Öffnen wandert; standardmäßig nirgendwohin. |
| `restoreFocus` | `boolean` | `true` | Gibt den Fokus beim Schließen von innen an den Trigger zurück. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Wird bei jeder Änderung ausgelöst; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Der Standard-Slot erhält `{ open }`. |

> Innerhalb eines modalen Dialogs wird ein Popover oder Tooltip in den Inhalt des Dialogs statt in `document.body` portaliert, sodass die Fokusfalle des Dialogs ihn einschließt. Die Styles und das `overflow` des Dialogs gelten dann auch für ihn. Ein explizites Ziel oder das Deaktivieren des Portals wird respektiert.

Das Root-Element rendert kein DOM-Element. Es verwaltet den Zustand und teilt ihn mit seinen Teilen, sodass die Verwendung eines Teils außerhalb seines Root einen klaren Fehler auslöst.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Setzt `type="button"`, `aria-expanded` und im geöffneten Zustand `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | An das Content-`div` weitergeleitet. Es werden weder `role` noch eine Fokusfalle hinzugefügt; `PopoverTitle` und `PopoverDescription` verknüpfen `aria-labelledby` und `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` und `PopoverArrow` akzeptieren `as` und leiten die übrigen Attribute weiter. `PopoverClose` schließt das Popover.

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
| `enabled` | `boolean` | `true` with a config | Auf `false` setzen, um die Animation auszuschalten. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` wächst aus der Anker-Kante heraus; `custom` wird abgeleitet, wenn `custom` gesetzt ist. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Bewegungsrichtung; `auto` folgt dem aufgelösten Placement. |
| `duration` | `number` | `160` | Millisekunden. |
| `delay` | `number` | `0` | Millisekunden. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` oder eine beliebige CSS-Timing-Funktion. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-Klassen oder Web-Animations-Keyframes (Array oder Funktion). |
| `...` | — | — | `true` für die Standardwerte übergeben. Exit spielt Enter rückwärts ab; bei reduzierter Bewegung bleibt nur Opazität erhalten. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, zum Beispiel `as="span"`, um einen deaktivierten Button in ein fokussierbares Element einzuwickeln. Der Teil behält seine IDs, ARIA-Attribute und Refs.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Seite plus optionales `-start` oder `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Abstand entlang der Hauptachse und Versatz entlang der Querachse in Pixeln. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Kollisionsbehandlung und Neupositionierung beim Scrollen und Ändern der Größe. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Schließt bei Escape oder bei einem primären Klick außerhalb. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `arrow` | `boolean` | `false` | Positioniert den Pfeil-Teil. Rendere die Pfeil-Komponente innerhalb des Content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Kantenlänge des Pfeils und Abstand zu den Popup-Rändern, in Pixeln. |
| `delay` | `number` | `500` | Verzögerung beim Öffnen per Hover in Millisekunden. |
| `closeDelay` | `number` | `100` | Verzögerung vor dem Schließen, nachdem Zeiger oder Fokus verlassen wurden. |
| `hoverableContent` | `boolean` | `true` | Bleibt geöffnet, solange sich der Zeiger über dem Content befindet. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Wird bei jeder Änderung ausgelöst; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Der Standard-Slot erhält `{ open }`. |

Das Root-Element rendert kein DOM-Element. Es verwaltet den Zustand und teilt ihn mit seinen Teilen, sodass die Verwendung eines Teils außerhalb seines Root einen klaren Fehler auslöst.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Im geöffneten Zustand erhält es `aria-describedby`; ein Klick schließt, öffnet aber niemals. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | An das Content-`div` mit `role="tooltip"` weitergeleitet. Der Inhalt ist nicht fokussierbar. |

Hover öffnet nach `delay`, Fokus öffnet sofort und Escape oder ein Klick außerhalb schließt. Touch-Hover wird ignoriert. `TooltipArrow` akzeptiert `as` und leitet die übrigen Attribute weiter.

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

`Tooltip` akzeptiert dieselbe `animation`-Option wie Popover: Übergib `true` oder eine Konfiguration wie `{ duration: 160 }`. Siehe die [Popover-Optionen](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md#popover).

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, zum Beispiel `as="span"`, um einen deaktivierten Button in ein fokussierbares Element einzuwickeln. Der Teil behält seine IDs, ARIA-Attribute und Refs.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | — | Dialoge werden nicht verankert. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Schließt bei Escape oder bei einem primären Klick außerhalb. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, Fokus-Einschluss, inerter Hintergrund, Scroll-Sperre. |
| `lockScroll` | `boolean` | `modal` | Sperrt das Scrollen des Dokuments im geöffneten Zustand. |
| `trapFocus` | `boolean` | `modal` | Hält den Fokus gefangen, solange diese Ebene zuoberst liegt. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` wenn modal | Wohin der Fokus beim Öffnen wandert; `null` belässt den Fokus an Ort und Stelle. |
| `restoreFocus` | `boolean` | `true` | Stellt den Fokus beim Schließen wieder her. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Wird bei jeder Änderung ausgelöst; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Der Standard-Slot erhält `{ open }`. |

Das Root-Element rendert kein DOM-Element. Es verwaltet den Zustand und teilt ihn mit seinen Teilen, sodass die Verwendung eines Teils außerhalb seines Root einen klaren Fehler auslöst.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Setzt `aria-haspopup="dialog"`, `aria-expanded` und `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | An das Content-`div` mit `role="dialog"` weitergeleitet. Füge `DialogTitle` oder `aria-label` für einen barrierefreien Namen hinzu. |

`DialogBackdrop` umschließt Viewport und Content, sodass Backdrop, Viewport und Content als eine Einheit portaliert und umgeschaltet werden. `DialogHeader` und `DialogFooter` sind Layout-Wrapper; `DialogTitle` und `DialogDescription` verknüpfen `aria-labelledby` und `aria-describedby`; `DialogClose` schließt den Dialog. Alle akzeptieren `as`.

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

`Dialog` akzeptiert dieselbe `animation`-Option wie Popover: Übergib `true` oder eine Konfiguration wie `{ duration: 160 }`. Siehe die [Popover-Optionen](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md#popover).

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, zum Beispiel `as="span"`, um einen deaktivierten Button in ein fokussierbares Element einzuwickeln. Der Teil behält seine IDs, ARIA-Attribute und Refs.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Seite plus optionales `-start` oder `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Abstand entlang der Hauptachse und Versatz entlang der Querachse in Pixeln. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Kollisionsbehandlung und Neupositionierung beim Scrollen und Ändern der Größe. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Schließt bei Escape oder bei einem primären Klick außerhalb. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Wird bei jeder Änderung ausgelöst; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Der Standard-Slot erhält `{ open }`. |

Das Root-Element rendert kein DOM-Element. Es verwaltet den Zustand und teilt ihn mit seinen Teilen, sodass die Verwendung eines Teils außerhalb seines Root einen klaren Fehler auslöst.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Setzt `tabindex="0"`; Rechtsklick, die Context-Menu-Taste und Umschalt+F10 öffnen das Menü. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | An das Content-`div` mit `role="menu"` weitergeleitet. Pfeiltasten, Pos1, Ende und Typeahead bewegen den Fokus; das Menü fängt den Fokus nicht ein. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Wird bei der Tastaturnavigation übersprungen und niemals aktiviert. |
| `closeOnSelect` | `boolean` | `true` | Auf `false` setzen, um das Menü nach der Auswahl geöffnet zu halten. |
| `as` | `string \| Component` | `"div"` | Zu renderndes Tag. |
| `@select` | `(event: MouseEvent) => void` | — | Wird bei Klick oder Tastaturaktivierung aufgerufen. Der Eintrag rendert `role="menuitem"`, `aria-disabled` und `data-disabled`; weitere Attribute werden weitergeleitet. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` und `ContextMenuShortcut` sind strukturell. Untermenüs, Checkbox-Einträge und Radio-Einträge sind nicht Teil dieses Pakets; verwende dafür React.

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

`ContextMenu` akzeptiert dieselbe `animation`-Option wie Popover: Übergib `true` oder eine Konfiguration wie `{ duration: 160 }`. Siehe die [Popover-Optionen](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md#popover).

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, zum Beispiel `as="span"`, um einen deaktivierten Button in ein fokussierbares Element einzuwickeln. Der Teil behält seine IDs, ARIA-Attribute und Refs.

## Composables

Die Komponenten bauen auf diesen Composables auf. Verwende sie direkt, wenn du eigenes Markup benötigst.

| Export | Purpose |
| --- | --- |
| `usePopover(options)` / `useTooltip(options)` / `useDialog(options)` / `useContextMenu(options)` | Controller-Composables über Template-Refs. |
| `useOverlayComponent(kind, options)` | Die generische Form der vier Composables. |
| `usePositioner(options)` | Reaktiver Positioner, der ein `shallowRef`-Ergebnis zurückgibt. |
| `useLayer(options)` | Registriert eine Ebene solange gemountet; verschachtelte Ebenen über `parent`. |
| `useOverlay(options)` | Unkontrollierter Öffnungszustand aus `usePositioner` und `useLayer`. |
| `useEscapeKey(handler, options?)` | Escape-Listener mit `enabled` und `target`. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Fokus-Primitive, die aus Core re-exportiert werden. |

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

Jede Option akzeptiert ein `ref` oder einen Getter (`MaybeRefOrGetter`), außer Callbacks. Der Rückgabewert enthält `isOpen` (`Ref<boolean>`), `controller`, `contentId`, `open()`, `close()`, `toggle()`, `setOpen()`, `update()` und `dispose()`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Element, das das Overlay verankert und auslöst. |
| `content` | `HTMLElement` | **required** | Schwebendes Element, das dir gehört. Der Controller schaltet `hidden` und `data-state` um. |
| `backdrop` | `HTMLElement \| null` | — | Dialog-Backdrop-Element. |
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit; externen Zustand mit `setOpen()` spiegeln. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert Trigger. |
| `onOpenChange` | `(open, reason) => void` | — | Wird bei jeder Benutzer- oder programmatischen Änderung aufgerufen. |
| `onSelect` | `(item, event) => void` | — | Nur ContextMenu: ein Eintrag wurde aktiviert. |
| `portal` | `Element \| null` | — | Verschiebt Content (und Backdrop) hierher, solange geöffnet. |
| `stack` | `LayerStack` | per-document | Einen expliziten Layer-Stack teilen. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordnete Ebene für verschachtelte Overlays. |
| `boundaries` | `(Element \| null)[]` | — | Zusätzliche Elemente, die als innenliegend zählen. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip nutzt standardmäßig `top`. Dialog wird nicht verankert. |
| `offset` | `number` | `0` | Abstand entlang der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz entlang der Querachse in Pixeln. |
| `flip` | `boolean` | `true` | Auf die gegenüberliegende Seite kippen, wenn kein Platz vorhanden ist. |
| `shift` | `boolean` | `true` | Entlang der Querachse verschieben, um sichtbar zu bleiben. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `autoUpdate` | `boolean` | `true` | Neupositionierung beim Scrollen, Ändern der Größe und bei Layout-Änderungen. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Nur Popover und Tooltip; das Pfeil-Element gehört dir. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` | `boolean` | `true` | Bei Escape schließen (nur oberste Ebene). |
| `dismissOnOutsidePress` | `boolean` | `true` | Bei einem primären Klick außerhalb schließen. |
| `modal` | `boolean` | `true` | Nur Dialog: inerter Hintergrund, Fokus-Einschluss, Scroll-Sperre. |
| `lockScroll` | `boolean` | `true` | Nur Dialog, solange `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog folgt `modal`; Popover nutzt standardmäßig `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: Container wenn modal. ContextMenu: erster Eintrag. Popover: keiner. |
| `finalFocus` | `Element \| null` | — | Wohin der Fokus beim Schließen zurückkehrt; standardmäßig zum Trigger. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen wiederherstellen. |
| `delay` | `number` | `500` | Nur Tooltip: Öffnungsverzögerung in Millisekunden. |
| `closeDelay` | `number` | `100` | Nur Tooltip: Schließverzögerung in Millisekunden. |
| `hoverableContent` | `boolean` | `true` | Nur Tooltip: geöffnet halten, solange der Zeiger über dem Content ist. |
| `labelledBy` / `describedBy` | `string` | — | Nur Dialog: IDs für `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover und Dialog: beim Klick auf den Trigger umschalten. |
| `...` | — | — | Es werden keine weiteren Attribute weitergeleitet; setze sie auf deinen eigenen Elementen. |

## Lifecycle

- Während des Renderings oder SSR-Setups wird keine DOM-Arbeit ausgeführt; Controller werden in `onMounted` erstellt.
- Jedes Composable wird bei `onScopeDispose` aufgeräumt; außerhalb eines Scopes rufe das zurückgegebene `dispose()` auf.
- `dispose()` ist idempotent, sodass ein zweiter Aufruf oder ein erneutes Mounten nichts zusätzlich bewirkt.
- Verschachtelte Overlays teilen sich einen referenzgezählten Layer-Stack pro Dokument, sodass Escape zuerst das oberste schließt.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` oder `"closed"`. |
| `data-open` / `data-closed` | Content | Präsenz-Flags für CSS-Selektoren. |
| `data-side` / `data-align` / `data-placement` | Content | Aufgelöstes Placement nach Flip und Shift. |
| `data-animating` | Content | `"enter"` oder `"exit"`, solange eine Animation läuft. |
| `--overlay-transform-origin` | Content | Ursprung an der Anker-Kante für klassenbasierte Animationen. |
| `--overlay-arrow-*` | Panel or ancestor | Hintergrund, Rahmenbreite und Rahmenfarbe des Pfeils. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Nuxt

Der Import des Pakets ist auf dem Server sicher, und Overlay-Inhalte werden erst nach dem Mounten interaktiv. Umschließe Komponenten, die Controller manuell erstellen, mit `<ClientOnly>`.

## Agent Skill

Füge den [Overlay Vue Skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) zum Skills-Verzeichnis deines Agents hinzu, damit er die Komponenten-, Styling- und Barrierefreiheitsregeln für dieses Paket befolgt.

## License

MIT © Zealakit
