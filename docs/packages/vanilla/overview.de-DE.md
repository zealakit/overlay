# @zealakit/overlay-vanilla

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless Popover, Tooltip, Dialog und ContextMenu für reines TypeScript und JavaScript. Bietet deklaratives `data-*`-Markup, imperative Controller, Positionierung, einen Layer-Stack, Fokusverwaltung und ARIA-Verknüpfung auf Elementen, die Ihnen gehören. Das visuelle Styling liegt bei Ihnen.

Stylen Sie Trigger und Content mit Ihrem eigenen CSS und den untenstehenden `data-*`-Hooks. Der Controller schaltet `hidden` auf dem Content um; definieren Sie Exit-Animationen daher in `animation`, statt sich auf `display: none` zu verlassen.

> **Note**
> Overlay ist ein fokussierter, headless Satz von Primitiven für Popover, Tooltip, Dialog und ContextMenu. Es enthält kein CSS und rendert kein gestyltes Markup, sodass Sie die volle Kontrolle über das Erscheinungsbild behalten. Select, Combobox, DatePicker, DropdownMenu, Menubar und command palette sind nicht implementiert.
>
> Overlay ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutzen Sie es, wenn Sie barrierefreie Overlay-Primitive ohne ein großes Kit benötigen oder wenn sich Overlays Ihrer aktuellen Bibliothek schwer umstylen lassen.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine

# or npm, yarn, ...
```

Peer-Abhängigkeiten: `@zealakit/overlay` und `@zealakit/ui-engine`. Nur ESM.

## Public API

| Export | Purpose |
| --- | --- |
| `initOverlays(root?)` | Wandelt `[data-overlay]`-Markup in Controller um; gibt `{ get, refresh, destroy }` zurück. |
| `createPopover(options)` | Nicht-modales verankertes Panel mit Klick-Umschaltung. |
| `createTooltip(options)` | Hover- und Fokus-Tooltip mit Verzögerungen und `role="tooltip"`. |
| `createDialog(options)` | Modaler oder nicht-modaler Dialog mit Fokus-Containment und Scroll-Sperre. |
| `createContextMenu(options)` | Rechtsklick- und Tastaturmenü mit Roving Focus und Typeahead. |
| `createOverlay(options)` | Low-Level-Popover mit Klick-Trigger über einem Referenz- und einem Floating-Element. |
| `createFloating(options)` | Kern-Positionierer, der `position`, `left`, `top` und `data-placement` schreibt. |
| `createLayerStack(options?)` | Layer-Registrierung für ein Dokument: Reihenfolge, Verschachtelung, Routing von Escape und Außenklicks. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Fokus-Primitive für eigene Overlays. |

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
| `data-overlay` | `"popover" \| "tooltip" \| "dialog" \| "context-menu"` | **required** | Art des Overlays, das der Host erstellt. |
| `data-placement` | `Placement` | `"bottom-start"` | Tooltip verwendet standardmäßig `top`. Dialog ist nicht verankert. |
| `data-offset` / `data-align-offset` / `data-padding` | `number` | `0` | Abstände und Versätze in Pixeln. |
| `data-flip` / `data-shift` / `data-auto-update` | `boolean` | `true` | `false` angeben, um zu deaktivieren. |
| `data-strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `data-dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `data-dismiss-on-escape` / `data-dismiss-on-outside-press` | `boolean` | `true` | `false` angeben, um zu deaktivieren. |
| `data-portal` | `"inline" \| "#selector"` | `document.body` | `inline` belässt den Content an Ort und Stelle; ein Selektor wählt einen Container. |
| `data-animation` / `data-animation-duration` | `"true" \| "fade" \| "expand"` / `number` | — | Aus, sofern nicht gesetzt. Dauer in Millisekunden. |
| `data-arrow-size` | `number` | `8` | Wird verwendet, wenn der Content `[data-arrow]` enthält. |
| `data-delay` / `data-close-delay` / `data-hoverable-content` | `number` / `boolean` | `500` / `100` / `true` | Nur Tooltip. |
| `data-modal` / `data-lock-scroll` / `data-trap-focus` | `boolean` | `true` / `modal` / `modal` | Nur Dialog. |
| `data-initial-focus` / `data-restore-focus` | `"container" \| "first" \| "none"` / `boolean` | `"container"` bei modal / `true` | Wohin der Fokus beim Öffnen springt und ob er beim Schließen zurückkehrt. |
| `data-default-open` / `data-disabled` | `boolean` | `false` | Anfangszustand und deaktivierter Zustand. |
| `...` | — | — | Weitere Attribute bleiben am Host. Der Host sendet `overlay-change` mit `{ open, reason }` und bei Kontextmenüs `overlay-select` mit `{ item, event }`; beide Ereignisse bubblen. |

> Innerhalb eines modalen Dialogs wird ein Popover oder Tooltip in den Content des Dialogs statt in `document.body` portiert, sodass die Fokusfalle des Dialogs ihn einschließt. Die Styles und das `overflow` des Dialogs gelten dann auch für ihn. Ein explizites Ziel oder das Deaktivieren des Portals wird berücksichtigt.

### Child markers

| Attribute | Where | Purpose |
| --- | --- | --- |
| `[data-trigger]` | Direktes Kind des Hosts | Das Element, das das Overlay öffnet. Fehlt es, wird ein versteckter Platzhalter verwendet. |
| `[data-content]` | Direktes Kind des Hosts oder innerhalb von `[data-backdrop]` | Das schwebende Element; geben Sie ihm `hidden` im Markup. |
| `[data-backdrop]` | Direktes Kind des Hosts | Dialog-Wrapper. Kann den Content enthalten; dann werden beide als Einheit portiert und umgeschaltet. |
| `[data-arrow]` | Innerhalb des Contents | Pfeilelement für Popover und Tooltip; wird vom Controller positioniert. |
| `[data-title]` / `[data-description]` | Innerhalb des Contents | Erhält eine Id und verknüpft `aria-labelledby` / `aria-describedby` auf dem Content. |
| `[data-close]` | Innerhalb des Contents | Schließt beim Klicken das zugehörige Overlay. |
| `[data-item]` | Innerhalb des Contents eines Context-Menus | Wird zu `role="menuitem"`; fügen Sie `data-disabled` zum Deaktivieren und `data-keep-open` zum Offenhalten hinzu. |

`initOverlays()` überspringt Hosts, die bereits einen Controller besitzen, sodass ein zweimaliger Aufruf sicher ist. Rufen Sie nach dem Hinzufügen oder Entfernen von Markup `refresh()` auf; rufen Sie `destroy()` auf, wenn die Seite abgebaut wird. `get(idOrElement)` gibt den Controller für einen Host zurück.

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
| `trigger` | `HTMLElement` | **required** | Element, das das Overlay verankert und auslöst. |
| `content` | `HTMLElement` | **required** | Schwebendes Element, das Ihnen gehört. Der Controller schaltet `hidden` und `data-state` um. |
| `backdrop` | `HTMLElement \| null` | — | Backdrop-Element des Dialogs. |
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit; spiegeln Sie den externen Zustand mit `setOpen()` wider. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert Trigger. |
| `onOpenChange` | `(open, reason) => void` | — | Wird bei jeder Benutzer- oder programmatischen Änderung aufgerufen. |
| `onSelect` | `(item, event) => void` | — | Nur ContextMenu: Ein Eintrag wurde aktiviert. |
| `portal` | `Element \| null` | — | Verschiebt Content (und Backdrop) hierher, solange geöffnet. |
| `stack` | `LayerStack` | per-document | Einen expliziten Layer-Stack gemeinsam nutzen. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordneter Layer für verschachtelte Overlays. |
| `boundaries` | `(Element \| null)[]` | — | Zusätzliche Elemente, die als innenliegend gelten. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip verwendet standardmäßig `top`. Dialog ist nicht verankert. |
| `offset` | `number` | `0` | Abstand auf der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz auf der Querachse in Pixeln. |
| `flip` | `boolean` | `true` | Auf die gegenüberliegende Seite umklappen, wenn kein Platz ist. |
| `shift` | `boolean` | `true` | Entlang der Querachse verschieben, um sichtbar zu bleiben. |
| `padding` | `number` | `0` | Abstand zur Kollisionsgrenze. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsgrenze. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky Anker. |
| `autoUpdate` | `boolean` | `true` | Beim Scrollen, Ändern der Größe und bei Layoutänderungen neu positionieren. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Nur Popover und Tooltip; das Pfeilelement gehört Ihnen. |
| `animation` | `boolean \| AnimationConfig` | — | Aus, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das Content-Element angewendet. |
| `dismissOnEscape` | `boolean` | `true` | Bei Escape schließen (nur oberster Layer). |
| `dismissOnOutsidePress` | `boolean` | `true` | Bei einem primären Klick außerhalb schließen. |
| `modal` | `boolean` | `true` | Nur Dialog: inerter Hintergrund, Fokus-Containment, Scroll-Sperre. |
| `lockScroll` | `boolean` | `true` | Nur Dialog, solange `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog folgt `modal`; Popover verwendet standardmäßig `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: Container bei modal. ContextMenu: erster Eintrag. Popover: keiner. |
| `finalFocus` | `Element \| null` | — | Wohin der Fokus beim Schließen zurückkehrt; Standard ist der Trigger. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen wiederherstellen. |
| `delay` | `number` | `500` | Nur Tooltip: Öffnungsverzögerung in Millisekunden. |
| `closeDelay` | `number` | `100` | Nur Tooltip: Schließverzögerung in Millisekunden. |
| `hoverableContent` | `boolean` | `true` | Nur Tooltip: Geöffnet bleiben, solange der Zeiger über dem Content liegt. |
| `labelledBy` / `describedBy` | `string` | — | Nur Dialog: Ids für `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover und Dialog: Beim Klicken auf den Trigger umschalten. |
| `...` | — | — | Weitere Attribute werden nicht weitergeleitet; setzen Sie sie auf Ihren eigenen Elementen. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Aktuelle Sichtbarkeit (schreibgeschützt). |
| `contentId` | `string` | — | Dem Content-Element zugewiesene Id. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Sichtbarkeit ändern und `onOpenChange` aufrufen. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: Bei `{ x, y }` öffnen; `null` verankert am Trigger. |
| `setOpen(open)` | `void` | — | Kontrollierten Zustand widerspiegeln, ohne `onOpenChange` aufzurufen. |
| `setOptions(patch)` | `void` | — | Optionen nach der Erstellung aktualisieren. |
| `update()` | `Promise<PositionerResult \| null>` | — | Neu messen; löst zu `null` auf, solange geschlossen. |
| `subscribe(listener)` | `() => void` | — | Wird sofort und bei jeder Änderung mit `{ isOpen, placement, point }` aufgerufen. |
| `destroy()` | `void` | — | Idempotent; entfernt Listener und stellt Attribute wieder her. |

Controller sind standardmäßig unkontrolliert. Übergeben Sie `open` und rufen Sie `setOpen()` auf, wenn Ihr eigener Zustand die Sichtbarkeit steuert; `onOpenChange` meldet weiterhin die Benutzerabsicht.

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
| `enabled` | `boolean` | `true` with a config | `false` setzen, um die Animation auszuschalten. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` wächst aus der Ankerkante heraus; `custom` wird abgeleitet, wenn `custom` gesetzt ist. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Bewegungsrichtung; `auto` folgt dem aufgelösten Placement. |
| `duration` | `number` | `160` | Millisekunden. |
| `delay` | `number` | `0` | Millisekunden. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` oder jede CSS-Timing-Funktion. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-Klassen oder Web-Animations-Keyframes (Array oder Funktion). |
| `...` | — | — | `true` für Standardwerte übergeben. Exit spielt Enter rückwärts ab; bei reduzierter Bewegung bleibt nur die Deckkraft erhalten. |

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
| `reference` | `Element` | **required** | Ankerelement; ein Klick darauf schaltet um, wenn `trigger` `"click"` ist. |
| `floating` | `HTMLElement` | **required** | Zu positionierendes Element. Im geschlossenen Zustand ausgeblendet. |
| `trigger` | `"click" \| "none"` | `"click"` | `none` überlässt das Umschalten Ihrem Code. |
| `placement` / `offset` / `alignOffset` / `flip` / `shift` / `padding` / `boundary` / `strategy` / `autoUpdate` | — | — | Wie die Controller-Optionen oben; `placement` verwendet standardmäßig `"bottom"`. |
| `portal` | `Element \| null` | — | Verschiebt `floating` hierher, solange geöffnet; kehrt beim Schließen zurück. |
| `stack` / `boundaries` / `defaultOpen` / `dismissOnEscape` / `dismissOnOutsidePress` | — | — | Wie die Controller-Optionen oben. |
| `onOpenChange` | `(open, reason?) => void` | — | `reason` ist beim Schließen ein Schließgrund wie `"escape-key"` oder `"reference-press"`. |

`createOverlay` gibt `isOpen`, `placement`, `open()`, `close(reason?)`, `toggle()`, `update()`, `subscribe(listener)` und `destroy()` zurück. Es ist ein dünner Wrapper um den Popover-Controller.

## Lifecycle

- Erstellen Sie Controller erst, nachdem die Elemente existieren, und nur im Browser; `initOverlays`, `createOverlay` und die Controller tun nichts oder werfen einen Fehler ohne DOM.
- Doppelte Initialisierung vermeiden: `initOverlays` überspringt bereits initialisierte Hosts, und manuelle Controller sollten einmal pro Trigger erstellt und mit `setOptions()` wiederverwendet werden.
- Rufen Sie `destroy()` auf, wenn die Elemente entfernt werden. Es ist idempotent und stellt Attribute, Portal-Position und Fokus wieder her.
- Controller teilen sich einen referenzgezählten Layer-Stack pro Dokument, sofern Sie keinen `stack` übergeben.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` oder `"closed"`. |
| `data-open` / `data-closed` | Content | Präsenz-Flags für CSS-Selektoren. |
| `data-side` / `data-align` / `data-placement` | Content | Aufgelöstes Placement nach Flip und Shift. |
| `data-animating` | Content | `"enter"` oder `"exit"`, während eine Animation läuft. |
| `--overlay-transform-origin` | Content | Ursprung an der Ankerkante für klassenbasierte Animation. |
| `--overlay-arrow-*` | Panel oder Vorfahre | Hintergrund, Rahmenbreite und Rahmenfarbe des Pfeils. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Agent Skill

Fügen Sie die [Overlay Vanilla skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) zum Skills-Verzeichnis Ihres Agents hinzu, damit er den Komponenten-, Styling- und Barrierefreiheitsregeln dieses Pakets folgt.

## License

MIT © Zealakit
