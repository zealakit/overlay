# @zealakit/overlay-react

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless Popover, Tooltip, Dialog und ContextMenu für React. Bietet Compound-Komponenten, Positionierung, geschichtetes Schließen, Fokus-Management und Low-Level-Hooks. Das visuelle Styling liegt vollständig bei dir.

Style die Teile über `className`, `style` und die untenstehenden `data-*`-Hooks. Geschlossener Inhalt wird ausgehängt (oder mit `keepMounted` behalten), daher benötigen Exit-Animationen die Prop `animation`, um sauber zu schließen.

> **Note**
> Overlay ist ein fokussierter Satz von Headless-Primitiven für Popover, Tooltip, Dialog und ContextMenu. Es liefert kein CSS mit und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Select, Combobox, DatePicker, DropdownMenu, Menubar und command palette sind nicht implementiert.
>
> Overlay ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreie Overlay-Primitive ohne ein großes Kit benötigst oder wenn sich die Overlays deiner aktuellen Bibliothek nur schwer neu stylen lassen.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-Abhängigkeiten: `react` und `react-dom` `^18.0.0 || ^19.0.0` (eine React-App stellt sie bereits bereit), sowie `@zealakit/overlay` und `@zealakit/ui-engine`. Nur ESM. Einstiegspunkte enthalten `"use client"` für Next.js App Router.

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
| `open` | `boolean` | — | Gesteuerte Sichtbarkeit. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im ungesteuerten Modus. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ist `trigger`, `outside-press`, `escape`, `close-button` oder `programmatic`. |
| `dismissOnEscape` | `boolean` | `true` | Mit Escape schließen. |
| `dismissOnOutsidePress` | `boolean` | `true` | Bei einem primären Klick außerhalb schließen. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Richtung für die start/end-Ausrichtung. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordneter Layer bei Verschachtelung in einem benutzerdefinierten Layer. |
| `children` | `ReactNode` | — | `Popover` rendert kein Element, daher werden keine weiteren Props weitergeleitet. |

Die Wurzel verwaltet den Zustand und die generierten IDs. Verschachtelte Popover erben den übergeordneten Layer, sodass Escape zuerst das Kind schließt.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Überträgt das Trigger-Verhalten auf das einzelne Kind, statt es zu umschließen. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Wird an den nativen `button` weitergeleitet. Setzt `aria-expanded` und im geöffneten Zustand `aria-controls`. |

Dein `onClick` läuft zuerst; der Aufruf von `event.preventDefault()` unterdrückt das Umschalten. Ein deaktivierter Trigger öffnet nicht.

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Explizites Referenzelement. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Physische Seite des Ankers. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Folgt `dir` für die Seiten top und bottom. |
| `sideOffset` | `number` | `0` | Abstand auf der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz auf der Querachse in Pixeln. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `collisionPadding` | `number` | `0` | Abstand zur Grenze. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Flip und Shift unabhängig aktivieren/deaktivieren. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `arrow` | `boolean` | `false` | Standard-Pfeilteil rendern. |
| `arrowSize` | `number` | `8` | Seitenlänge des Pfeils in Pixeln. |
| `arrowPadding` | `number` | `0` | Abstand zwischen Pfeil und Popup-Rändern. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Klasse und Inline-Style für den Standardpfeil. |
| `initialFocus` | `boolean` | `false` | Fokussiert beim Öffnen das erste fokussierbare Element. |
| `trapFocus` | `boolean` | `false` | Hält den Fokus, solange dieser Layer ganz oben liegt. |
| `restoreFocus` | `boolean` | `true` | Gibt den Fokus beim Schließen von innen an den Trigger zurück. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `portal` | `boolean \| Element \| null` | `true` | `true` portaliert nach `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Wird an das Popup-`div` weitergeleitet; Positionierungs-Props werden verbraucht und erreichen nie das DOM. |

Standardmäßig werden weder `role`, `aria-modal` noch eine Fokusfalle hinzugefügt; wähle die zu deinem Inhalt passende Rolle. `PopoverTitle` und `PopoverDescription` verknüpfen `aria-labelledby` und `aria-describedby`. `PopoverPortal`, `PopoverPositioner` und `PopoverPopup` sind für fortgeschrittene Komposition exportiert.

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
| `enabled` | `boolean` | `true` with a config | Auf `false` setzen, um die Animation zu deaktivieren. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` wächst von der Ankerkante aus; `custom` wird abgeleitet, wenn `custom` gesetzt ist. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Bewegungsrichtung; `auto` folgt der aufgelösten Platzierung. |
| `duration` | `number` | `160` | Millisekunden. |
| `delay` | `number` | `0` | Millisekunden. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` oder jede CSS-Timing-Funktion. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-Klassen oder Web-Animations-Keyframes (Array oder Funktion). |
| `...` | — | — | `true` für Standardwerte übergeben. Exit spielt Enter rückwärts ab; bei reduzierter Bewegung bleibt nur die Deckkraft erhalten. |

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

`asChild` klont genau ein Kind und behält deine Refs und Handler bei. Benutzerdefinierte Komponenten müssen Refs weiterleiten, damit sich das Popup an ihnen ausrichten kann.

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
| `delay` | `number` | `500` | Verzögerung beim Öffnen per Hover in Millisekunden. |
| `closeDelay` | `number` | `100` | Verzögerung vor dem Schließen, nachdem Zeiger oder Fokus verlassen wurden. |
| `skipDelayDuration` | `number` | `300` | Zeitfenster nach dem Öffnen, in dem der nächste Tooltip sofort öffnet. |
| `disableHoverableContent` | `boolean` | `false` | Schließt beim Verlassen des Triggers, auch wenn der Zeiger in den Inhalt wandert. |
| `children` | `ReactNode` | — | Der Provider rendert kein Element. Er ist optional; ein Tooltip ohne ihn nutzt die Standardwerte. |

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Gesteuerte Sichtbarkeit. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im ungesteuerten Modus. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ist `hover`, `focus`, `escape`, `outside-press`, `trigger` oder `programmatic`. |
| `disabled` | `boolean` | `false` | Öffnet niemals. |
| `delay` / `closeDelay` / `disableHoverableContent` | — | provider value | Überschreibt den Provider für diesen Tooltip. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Richtung für die start/end-Ausrichtung. |
| `children` | `ReactNode` | — | `Tooltip` rendert kein Element, daher werden keine weiteren Props weitergeleitet. |

Hover öffnet nach `delay`, Fokus öffnet sofort, und Escape oder ein Klick außerhalb schließt. Touch-Hover wird ignoriert. Ein Tooltip registriert keinen Layer und blockiert daher niemals ein übergeordnetes Popover oder einen Dialog.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Überträgt das Trigger-Verhalten auf das einzelne Kind. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Wird an den nativen `button` weitergeleitet. Im geöffneten Zustand erhält er `aria-describedby`; Klicken schließt, öffnet aber nie. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Explizites Referenzelement. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Physische Seite des Ankers. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Folgt `dir` für die Seiten top und bottom. |
| `sideOffset` | `number` | `0` | Abstand auf der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz auf der Querachse in Pixeln. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `collisionPadding` | `number` | `0` | Abstand zur Grenze. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Flip und Shift unabhängig aktivieren/deaktivieren. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `arrow` | `boolean` | `false` | Standard-Pfeilteil rendern. |
| `arrowSize` | `number` | `8` | Seitenlänge des Pfeils in Pixeln. |
| `arrowPadding` | `number` | `0` | Abstand zwischen Pfeil und Popup-Rändern. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Klasse und Inline-Style für den Standardpfeil. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `portal` | `boolean \| Element \| null` | `true` | `true` portaliert nach `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Wird mit `role="tooltip"` an das Popup-`div` weitergeleitet. Das Popup ist nicht fokussierbar. |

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

Die Optionen sind dieselben wie bei [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md#arrow-and-animation-configuration).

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

Ein nativer deaktivierter Button kann keinen Fokus erhalten, umschließe ihn daher mit einem fokussierbaren Element. Nutze stattdessen Popover, wenn der Inhalt interaktiv ist.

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
| `open` | `boolean` | — | Gesteuerte Sichtbarkeit. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im ungesteuerten Modus. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ist `trigger`, `outside-press`, `escape`, `close-button` oder `programmatic`. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, Fokus-Einschluss, inaktiver Hintergrund, Scroll-Sperre. |
| `lockScroll` | `boolean` | `modal` | Dokument-Scrollen sperren, solange geöffnet. |
| `dismissOnEscape` | `boolean` | `true` | Mit Escape schließen. |
| `dismissOnOutsidePress` | `boolean` | `true` | Bei Klick auf Backdrop oder außerhalb schließen. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Richtung, die an das Popup übergeben wird. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordneter Layer bei Verschachtelung in einem benutzerdefinierten Layer. |
| `children` | `ReactNode` | — | `Dialog` rendert kein Element, daher werden keine weiteren Props weitergeleitet. |

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Überträgt das Trigger-Verhalten auf das einzelne Kind. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Wird an den nativen `button` weitergeleitet. Setzt `aria-haspopup="dialog"`, `aria-expanded` und `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean` | `modal` | Strukturellen Backdrop rendern. |
| `initialFocus` | `"container" \| "first" \| Element \| (() => Element \| null) \| null` | `"container"` when modal | Wohin der Fokus beim Öffnen springt; `null` belässt den Fokus an Ort und Stelle. |
| `finalFocus` | `Element \| (() => Element \| null) \| null` | — | Wohin der Fokus beim Schließen zurückkehrt; standardmäßig zum Trigger. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen wiederherstellen. |
| `keepMounted` | `boolean` | `false` | Geschlossenen Inhalt als `hidden` im DOM behalten für eigene Übergänge. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `portal` | `boolean \| Element \| null` | `true` | `true` portaliert nach `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Wird mit `role="dialog"` an das Popup-`div` weitergeleitet. |

Füge ein `DialogTitle` oder ein `aria-label` hinzu; ohne eines von beiden hat der Dialog keinen barrierefreien Namen. `DialogHeader`, `DialogFooter` und `DialogClose` sind Layout- und Schließ-Helfer; es wird kein Schließen-Button injiziert. `DialogPortal`, `DialogBackdrop`, `DialogViewport` und `DialogPopup` sind für fortgeschrittene Komposition exportiert.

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

Die Optionen sind dieselben wie bei [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md#arrow-and-animation-configuration). Der Dialog zoomt aus der Mitte und der Backdrop blendet lediglich ein/aus.

### `keepMounted`

Geschlossener Inhalt wird standardmäßig ausgehängt. Mit `keepMounted` bleibt er als `hidden` mit `data-state="closed"` erhalten. Fokus-Einschluss und Scroll-Sperre werden in dem Moment gelöst, in dem der Dialog schließt, sodass Exit-Übergänge die Seite niemals modal belassen.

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
| `open` | `boolean` | — | Gesteuerte Sichtbarkeit. |
| `defaultOpen` | `boolean` | `false` | Anfängliche Sichtbarkeit im ungesteuerten Modus. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ist `trigger`, `outside-press`, `escape`, `select` oder `programmatic`. |
| `disabled` | `boolean` | `false` | Lässt das native Browser-Menü unberührt. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Richtung; kehrt Untermenü-Seite und Pfeiltasten um. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordneter Layer bei Verschachtelung in einem benutzerdefinierten Layer. |
| `children` | `ReactNode` | — | `ContextMenu` rendert kein Element, daher werden keine weiteren Props weitergeleitet. |

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Ein vorhandenes Element als Ziel verwenden. |
| `disabled` | `boolean` | `false` | Aufruf ignorieren. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Wird an ein fokussierbares `div` weitergeleitet. Rechtsklick, die Context-Menu-Taste und Shift+F10 öffnen das Menü. |

Der Aufruf per Zeiger verankert am Cursor; der Aufruf per Tastatur verankert am Trigger. Gib dem Trigger eine Rolle oder ein Label, die zu deinem Ziel passen.

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Physische Seite des Ankers. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Folgt `dir` für die Seiten top und bottom. |
| `sideOffset` / `alignOffset` / `collisionPadding` | `number` | `0` | Versätze und Grenzabstand in Pixeln. |
| `collisionBoundary` / `collisionAvoidance` / `positionMethod` | — | — | Wie bei Popover. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `portal` | `boolean \| Element \| null` | `true` | `true` portaliert nach `document.body`, ein Element wählt einen Container, `false` rendert an Ort und Stelle. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Wird mit `role="menu"` an das Popup-`div` weitergeleitet. Pfeiltasten, Home, End und Typeahead bewegen den Fokus; das Menü fängt den Fokus nicht ein. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Wird bei der Tastaturnavigation übersprungen und niemals aktiviert. |
| `onSelect` | `(event) => void` | — | Erhält ein Event mit `preventDefault()` und `originalEvent`. |
| `closeOnSelect` | `boolean` | `true` | Auf `false` setzen oder `event.preventDefault()` aufrufen, um das Menü offen zu halten. |
| `asChild` | `boolean` | `false` | Eigenes Element als Menüpunkt verwenden. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Wird mit `role="menuitem"` an das Item-`div` weitergeleitet. |

### `ContextMenuCheckboxItem` / `ContextMenuRadioGroup` / `ContextMenuRadioItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | — | Zustand des Checkbox-Eintrags, gesteuert oder ungesteuert. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Wird aufgerufen, wenn ein Checkbox-Eintrag umschaltet. |
| `value` / `defaultValue` | `string` | — | Ausgewählter Wert von `RadioGroup`; `RadioItem` erfordert `value`. |
| `onValueChange` | `(value: string) => void` | — | Wird aufgerufen, wenn sich die Radio-Auswahl ändert. |
| `closeOnSelect` | `boolean` | `false` | Checkbox- und Radio-Einträge halten das Menü standardmäßig offen. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Wird mit `role="menuitemcheckbox"` oder `role="menuitemradio"` und `aria-checked` weitergeleitet. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` und `ContextMenuShortcut` sind strukturell. Untermenüs nutzen `ContextMenuSub` (`defaultOpen`, ungesteuert), `ContextMenuSubTrigger` und `ContextMenuSubContent`, das dieselben Positionierungs-Props wie `ContextMenuContent` annimmt und bei LTR nach rechts sowie bei RTL nach links öffnet.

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

Die Optionen sind dieselben wie bei [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md#arrow-and-animation-configuration). ContextMenu hat keinen Pfeil.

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

Das Auswählen eines Eintrags schließt den gesamten Menübaum. Escape und Klicks außerhalb schließen zuerst nur das oberste Untermenü.

## Hooks

| Export | Purpose |
| --- | --- |
| `usePositioner(options)` | Callback-Refs plus das neueste `PositionerResult`; akzeptiert Core-Positioner-Optionen und eine explizite `reference`. |
| `useLayer(options)` | Registriert einen Layer im eingehängten Zustand: `element`, `reference`, `parent`, `boundaries`, `dismissOnEscape`, `dismissOnOutsidePress`, `onDismiss`. |
| `useOverlay(options)` | Ungesteuerter Öffnungszustand aus den beiden Hooks oben; gibt `isOpen`, `open`, `close`, `toggle`, Refs und `floatingStyles` zurück. |
| `useEscapeKey(handler, options?)` | Escape-Listener mit `enabled` und `target`. |
| `Portal` | Rendert Children nach dem Mounten in `document.body` oder einen Container; rendert auf dem Server `null`. |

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

Hooks erstellen Core-Objekte in Effekten, niemals während des Renderns, und sind unter Strict Mode sicher. Core-Fokus-Helfer (`createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus`) werden re-exportiert.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Popup, trigger | `"open"` oder `"closed"`; `"closed"` ist mit `keepMounted` oder `animation` beobachtbar. |
| `data-open` / `data-closed` | Popup | Präsenz-Flags für CSS-Selektoren. |
| `data-side` / `data-align` | Popup, arrow | Aufgelöste Platzierung nach Flip und Shift. |
| `data-animating` | Popup | `"enter"` oder `"exit"`, solange eine Animation läuft. |
| `data-modal` / `data-non-modal` / `data-nested` / `data-nested-dialog-open` | Dialog popup | Modus und Verschachtelungszustand. |
| `data-disabled` | Menu items | Wird auf deaktivierten Einträgen gesetzt. |
| `--popover-anchor-width` / `--popover-anchor-height` | Popover popup | Trigger-Größe zum Abgleichen der Breite. |
| `--tooltip-anchor-width` / `--tooltip-anchor-height` | Tooltip popup | Trigger-Größe. |
| `--overlay-transform-origin` | Popup | Ankerkanten-Ursprung für klassenbasierte Animationen. |
| `--overlay-arrow-*` | Panel or ancestor | Hintergrund, Rahmenbreite und Rahmenfarbe des Pfeils. |

## Next.js App Router

Jeder Einstiegspunkt trägt `"use client"`, importiere die Komponenten daher aus Client-Komponenten. Das Importieren auf dem Server ist sicher und Overlay-Inhalte werden erst nach dem Mounten gerendert.

```tsx
"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@zealakit/overlay-react";
```

## Agent Skill

Füge die [Overlay React skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) zum Skills-Verzeichnis deines Agenten hinzu, damit er die Komponenten-, Styling- und Barrierefreiheitsregeln für dieses Paket befolgt.

## License

MIT © Zealakit