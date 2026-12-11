# @zealakit/overlay-svelte

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless-Komponenten für Popover, Tooltip, Dialog und ContextMenu für Svelte 5.20 oder neuer. Bietet Compound-Komponenten, Positionierung, geschichtetes Schließen, Fokusverwaltung sowie Low-Level-Controller und -Actions. Das visuelle Styling liegt vollständig bei dir.

Style die Teile mit `class`, `style` und den unten aufgeführten `data-*`-Hooks. Der Inhalt bleibt im geschlossenen Zustand als `hidden` im DOM und der Controller verwaltet `hidden`, binde es also niemals selbst; mit `animation` bleibt der Inhalt sichtbar, bis der Exit abgeschlossen ist.

> **Note**
> Overlay ist ein fokussiertes Set von Headless-Primitiven für Popover, Tooltip, Dialog und ContextMenu. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Select, Combobox, DatePicker, DropdownMenu, Menubar und Command Palette sind nicht implementiert.
>
> Overlay ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreie Overlay-Primitive benötigst, ohne ein großes UI-Kit einzubinden, oder wenn sich die Overlays deiner aktuellen Bibliothek schwer neu stylen lassen.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-Abhängigkeiten: `svelte` `^5.20.0` (eine Svelte-App stellt es bereits bereit) sowie `@zealakit/overlay` und `@zealakit/ui-engine`. Nur Svelte 5; nur ESM. Komponenten, Controller und Actions teilen sich einen Einstiegspunkt, `@zealakit/overlay-svelte`. Komponenten werden als `.svelte`-Dateien ausgeliefert, verwende daher Vite mit `@sveltejs/vite-plugin-svelte` (SvelteKit enthält es).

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Seite plus optionales `-start` oder `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Abstand entlang der Hauptachse und Versatz entlang der Querachse in Pixeln. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Kollisionsbehandlung und Neupositionierung beim Scrollen und Ändern der Größe. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky-Anker. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Bei Escape oder bei einem primären Druck außerhalb schließen. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `arrow` | `boolean` | `false` | Pfeil-Teil positionieren. Rendere die Pfeil-Komponente innerhalb des Contents. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Kantenlänge des Pfeils und Abstand zu den Popup-Rändern in Pixeln. |
| `trapFocus` | `boolean` | `false` | Fokus einschließen, solange diese Ebene zuoberst liegt. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Wohin der Fokus beim Öffnen springt; standardmäßig nirgendwohin. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen von innen zum Trigger zurückführen. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Wird bei jeder Änderung aufgerufen; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Das children-Snippet erhält `{ open }`; es werden keine weiteren Props weitergeleitet. |

> Innerhalb eines modalen Dialogs portaliert ein Popover oder Tooltip in den Inhalt des Dialogs statt in `document.body`, sodass die Fokusfalle des Dialogs ihn einschließt. Die Styles und `overflow` des Dialogs gelten dann auch für ihn. Ein explizites Ziel oder das Deaktivieren des Portals wird respektiert.

Das Root-Element rendert kein DOM-Element. Es besitzt den Zustand und teilt ihn mit seinen Teilen, daher wirft die Verwendung eines Teils außerhalb seines Roots einen klaren Fehler.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Setzt `type="button"`, `aria-expanded` und im geöffneten Zustand `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | An das Content-`div` weitergeleitet. Es wird kein `role` oder Fokus-Trap hinzugefügt; `PopoverTitle` und `PopoverDescription` verknüpfen `aria-labelledby` und `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` und `PopoverArrow` akzeptieren `as` und leiten die übrigen Attribute weiter. `PopoverClose` schließt das Popover.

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
| `enabled` | `boolean` | `true` with a config | Auf `false` setzen, um die Animation auszuschalten. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` wächst aus der Ankerkante heraus; `custom` wird abgeleitet, wenn `custom` gesetzt ist. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Bewegungsrichtung; `auto` folgt dem aufgelösten Placement. |
| `duration` | `number` | `160` | Millisekunden. |
| `delay` | `number` | `0` | Millisekunden. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` oder jede beliebige CSS-Timing-Funktion. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-Klassen oder Web-Animations-Keyframes (Array oder Funktion). |
| `...` | — | — | `true` für die Standardwerte übergeben. Exit spielt Enter rückwärts ab; bei reduzierter Bewegung bleibt nur die Opazität erhalten. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, z. B. `as="span"`, um einen deaktivierten Button in ein fokussierbares Element zu hüllen. Der Teil behält seine IDs, ARIA-Attribute und Refs.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Seite plus optionales `-start` oder `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Abstand entlang der Hauptachse und Versatz entlang der Querachse in Pixeln. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Kollisionsbehandlung und Neupositionierung beim Scrollen und Ändern der Größe. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky-Anker. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Bei Escape oder bei einem primären Druck außerhalb schließen. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `arrow` | `boolean` | `false` | Pfeil-Teil positionieren. Rendere die Pfeil-Komponente innerhalb des Contents. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Kantenlänge des Pfeils und Abstand zu den Popup-Rändern in Pixeln. |
| `delay` | `number` | `500` | Verzögerung beim Öffnen per Hover in Millisekunden. |
| `closeDelay` | `number` | `100` | Verzögerung vor dem Schließen, nachdem Zeiger oder Fokus verlassen haben. |
| `hoverableContent` | `boolean` | `true` | Geöffnet lassen, solange der Zeiger über dem Content steht. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Wird bei jeder Änderung aufgerufen; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Das children-Snippet erhält `{ open }`; es werden keine weiteren Props weitergeleitet. |

Das Root-Element rendert kein DOM-Element. Es besitzt den Zustand und teilt ihn mit seinen Teilen, daher wirft die Verwendung eines Teils außerhalb seines Roots einen klaren Fehler.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Im geöffneten Zustand erhält es `aria-describedby`; ein Klick schließt, öffnet aber niemals. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | Mit `role="tooltip"` an das Content-`div` weitergeleitet. Der Inhalt ist nicht fokussierbar. |

Hover öffnet nach `delay`, Fokus öffnet sofort, und Escape oder ein Druck außerhalb schließt. Touch-Hover wird ignoriert. `TooltipArrow` akzeptiert `as` und leitet die übrigen Attribute weiter.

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

`Tooltip` akzeptiert dieselbe `animation`-Option wie Popover: Übergib `true` oder eine Konfiguration wie `{ duration: 160 }`. Siehe die [Popover-Optionen](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md#popover).

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, z. B. `as="span"`, um einen deaktivierten Button in ein fokussierbares Element zu hüllen. Der Teil behält seine IDs, ARIA-Attribute und Refs.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | — | Dialoge sind nicht verankert. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Bei Escape oder bei einem primären Druck außerhalb schließen. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, Fokus-Einschluss, inerter Hintergrund, Scroll-Sperre. |
| `lockScroll` | `boolean` | `modal` | Dokument-Scrolling sperren, solange geöffnet. |
| `trapFocus` | `boolean` | `modal` | Fokus einschließen, solange diese Ebene zuoberst liegt. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` wenn modal | Wohin der Fokus beim Öffnen springt; `null` lässt den Fokus an Ort und Stelle. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen wiederherstellen. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Wird bei jeder Änderung aufgerufen; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Das children-Snippet erhält `{ open }`; es werden keine weiteren Props weitergeleitet. |

Das Root-Element rendert kein DOM-Element. Es besitzt den Zustand und teilt ihn mit seinen Teilen, daher wirft die Verwendung eines Teils außerhalb seines Roots einen klaren Fehler.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Setzt `aria-haspopup="dialog"`, `aria-expanded` und `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | Mit `role="dialog"` an das Content-`div` weitergeleitet. Füge ein `DialogTitle` oder `aria-label` für einen barrierefreien Namen hinzu. |

`DialogBackdrop` umschließt Viewport und Content, sodass Backdrop, Viewport und Content als eine Einheit portaliert und umgeschaltet werden. `DialogHeader` und `DialogFooter` sind Layout-Wrapper; `DialogTitle` und `DialogDescription` verknüpfen `aria-labelledby` und `aria-describedby`; `DialogClose` schließt den Dialog. Alle akzeptieren `as`.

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

`Dialog` akzeptiert dieselbe `animation`-Option wie Popover: Übergib `true` oder eine Konfiguration wie `{ duration: 160 }`. Siehe die [Popover-Optionen](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md#popover).

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, z. B. `as="span"`, um einen deaktivierten Button in ein fokussierbares Element zu hüllen. Der Teil behält seine IDs, ARIA-Attribute und Refs.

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
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit. Verwende `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert den Trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Seite plus optionales `-start` oder `-end`. |
| `offset` / `alignOffset` | `number` | `0` | Abstand entlang der Hauptachse und Versatz entlang der Querachse in Pixeln. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Kollisionsbehandlung und Neupositionierung beim Scrollen und Ändern der Größe. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky-Anker. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Bei Escape oder bei einem primären Druck außerhalb schließen. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaliert in `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Wird bei jeder Änderung aufgerufen; `reason` ist `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` oder `programmatic`. Das children-Snippet erhält `{ open }`; es werden keine weiteren Props weitergeleitet. |

Das Root-Element rendert kein DOM-Element. Es besitzt den Zustand und teilt ihn mit seinen Teilen, daher wirft die Verwendung eines Teils außerhalb seines Roots einen klaren Fehler.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Zu renderndes Tag. Verwende ein fokussierbares Element. |
| `...attrs` | `HTMLAttributes` | — | An das Element weitergeleitet. Setzt `tabindex="0"`; Rechtsklick, die Context-Menu-Taste und Shift+F10 öffnen das Menü. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Zu renderndes Tag. |
| `...attrs` | `HTMLAttributes` | — | Mit `role="menu"` an das Content-`div` weitergeleitet. Pfeiltasten, Home, End und Typeahead bewegen den Fokus; das Menü fängt den Fokus nicht ein. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Wird bei der Tastaturnavigation übersprungen und niemals aktiviert. |
| `closeOnSelect` | `boolean` | `true` | Auf `false` setzen, um das Menü nach der Auswahl geöffnet zu lassen. |
| `as` | `string` | `"div"` | Zu renderndes Tag. |
| `onselect` | `(event: MouseEvent) => void` | — | Wird bei Klick oder Tastaturaktivierung aufgerufen. Das Element rendert `role="menuitem"`, `aria-disabled` und `data-disabled`; weitere Attribute werden weitergeleitet. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` und `ContextMenuShortcut` sind strukturell. Untermenüs, Checkbox-Einträge und Radio-Einträge sind nicht Teil dieses Pakets; verwende dafür React.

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

`ContextMenu` akzeptiert dieselbe `animation`-Option wie Popover: Übergib `true` oder eine Konfiguration wie `{ duration: 160 }`. Siehe die [Popover-Optionen](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md#popover).

### `as`

Jeder Teil rendert ein sinnvolles Standard-Tag. Übergib `as`, um es zu ändern, z. B. `as="span"`, um einen deaktivierten Button in ein fokussierbares Element zu hüllen. Der Teil behält seine IDs, ARIA-Attribute und Refs.

## Controllers and actions

Die Komponenten bauen auf diesen Low-Level-APIs auf. Nutze sie direkt, wenn du eigenes Markup benötigst.

| Export | Purpose |
| --- | --- |
| `createPopover(options)` / `createTooltip(options)` / `createDialog(options)` / `createContextMenu(options)` | Controller über dem gemeinsamen Overlay-Controller. |
| `createPositioner(options)` | Lesbarer Store der neuesten Position plus `update`, `setOptions`, `dispose`. |
| `createLayer(options)` | Lesbarer Store `{ id, isTopmost, handle }`. |
| `use:floating` | Positioniert einen Knoten relativ zu `reference`. |
| `use:layer` | Registriert einen Knoten im Layer-Stack. |
| `use:overlay` | Geöffnet/Geschlossen-Komposition aus `floating` und `layer`. |
| `use:outsideInteraction` / `use:escapeKey` / `use:portal` | Eigenständige Actions für Klicks außerhalb, Escape und Portal. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Fokus-Primitive, die aus dem Core re-exportiert werden. |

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
| `trigger` | `HTMLElement` | **required** | Element, das das Overlay verankert und auslöst. |
| `content` | `HTMLElement` | **required** | Schwebendes Element in deinem Besitz. Der Controller schaltet `hidden` und `data-state` um. |
| `backdrop` | `HTMLElement \| null` | — | Dialog-Backdrop-Element. |
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit; externen Zustand mit `setOpen()` widerspiegeln. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert Trigger. |
| `onOpenChange` | `(open, reason) => void` | — | Wird bei jeder Benutzer- oder programmatischen Änderung aufgerufen. |
| `onSelect` | `(item, event) => void` | — | Nur ContextMenu: Ein Eintrag wurde aktiviert. |
| `portal` | `Element \| null` | — | Verschiebt Content (und Backdrop) im geöffneten Zustand hierher. |
| `stack` | `LayerStack` | per-document | Einen expliziten Layer-Stack teilen. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordnete Ebene für verschachtelte Overlays. |
| `boundaries` | `(Element \| null)[]` | — | Zusätzliche Elemente, die als innerhalb gelten. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip verwendet standardmäßig `top`. Dialog ist nicht verankert. |
| `offset` | `number` | `0` | Abstand entlang der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz entlang der Querachse in Pixeln. |
| `flip` | `boolean` | `true` | Auf die gegenüberliegende Seite klappen, wenn kein Platz ist. |
| `shift` | `boolean` | `true` | Entlang der Querachse verschieben, um sichtbar zu bleiben. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky-Anker. |
| `autoUpdate` | `boolean` | `true` | Bei Scroll, Resize und Layout-Änderungen neu positionieren. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Nur Popover und Tooltip; das Pfeil-Element gehört dir. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` | `boolean` | `true` | Bei Escape schließen (nur oberste Ebene). |
| `dismissOnOutsidePress` | `boolean` | `true` | Bei einem primären Druck außerhalb schließen. |
| `modal` | `boolean` | `true` | Nur Dialog: inerter Hintergrund, Fokus-Einschluss, Scroll-Sperre. |
| `lockScroll` | `boolean` | `true` | Nur Dialog, solange `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog folgt `modal`; Popover ist standardmäßig `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: Container wenn modal. ContextMenu: erstes Element. Popover: keines. |
| `finalFocus` | `Element \| null` | — | Wohin der Fokus beim Schließen zurückkehrt; standardmäßig der Trigger. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen wiederherstellen. |
| `delay` | `number` | `500` | Nur Tooltip: Öffnungsverzögerung in Millisekunden. |
| `closeDelay` | `number` | `100` | Nur Tooltip: Schließverzögerung in Millisekunden. |
| `hoverableContent` | `boolean` | `true` | Nur Tooltip: Geöffnet lassen, solange der Zeiger über dem Content steht. |
| `labelledBy` / `describedBy` | `string` | — | Nur Dialog: IDs für `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover und Dialog: Bei Klick auf den Trigger umschalten. |
| `...` | — | — | Es werden keine weiteren Attribute weitergeleitet; setze sie auf deinen eigenen Elementen. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Aktuelle Sichtbarkeit (schreibgeschützt). |
| `contentId` | `string` | — | Dem Content-Element zugewiesene ID. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Sichtbarkeit ändern und `onOpenChange` aufrufen. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: Bei `{ x, y }` öffnen; `null` verankert am Trigger. |
| `setOpen(open)` | `void` | — | Kontrollierten Zustand widerspiegeln, ohne `onOpenChange` aufzurufen. |
| `setOptions(patch)` | `void` | — | Optionen nach der Erstellung aktualisieren. |
| `update()` | `Promise<PositionerResult \| null>` | — | Neu messen; löst im geschlossenen Zustand mit `null` auf. |
| `subscribe(listener)` | `() => void` | — | Wird sofort und bei jeder Änderung mit `{ isOpen, placement, point }` aufgerufen. |
| `destroy()` | `void` | — | Idempotent; entfernt Listener und stellt Attribute wieder her. |

## Lifecycle

- Komponenten erstellen ihren Controller nach dem Mounten und zerstören ihn mit der Komponente; während SSR läuft nichts.
- Erstelle manuelle Controller in `onMount` und rufe `destroy()` in `onDestroy` auf. Dies ist idempotent, sodass ein wiederholter Aufruf oder eine doppelte Initialisierung nichts bewirkt.
- Actions laufen nur im Browser und räumen auf, wenn der Knoten zerstört wird.
- Ebenen teilen sich einen referenzgezählten Stack pro Dokument.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` oder `"closed"`. |
| `data-open` / `data-closed` | Content | Präsenz-Flags für CSS-Selektoren. |
| `data-side` / `data-align` / `data-placement` | Content | Aufgelöstes Placement nach Flip und Shift. |
| `data-animating` | Content | `"enter"` oder `"exit"`, solange eine Animation läuft. |
| `--overlay-transform-origin` | Content | Ursprung an der Ankerkante für klassenbasierte Animationen. |
| `--overlay-arrow-*` | Panel oder Vorfahre | Hintergrund, Rahmenbreite und Rahmenfarbe des Pfeils. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## SvelteKit

Es gibt keinen SvelteKit-spezifischen Einstiegspunkt. Der Import des Pakets ist auf dem Server sicher, und die Komponenten rendern ihr Markup während SSR mit `hidden` Content.

## Agent Skill

Füge den [Overlay Svelte skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) zum Skills-Verzeichnis deines Agents hinzu, damit er die Komponenten-, Styling- und Barrierefreiheitsregeln für dieses Paket befolgt.

## License

MIT © Zealakit
