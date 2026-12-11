# @zealakit/overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Framework-unabhängiger Kernel für Positionierung, Layering, Fokus und DOM-Controller von Zealakit Overlay. Auf npm als `@zealakit/overlay` für die direkte Headless-Nutzung oder als Peer-Dependency der Framework-Adapter veröffentlicht.

Core rendert nichts und liefert kein CSS mit. Controller setzen lediglich Inline-Styles für `position`, `left`, `top` sowie `data-*`-Attribute, sodass dein CSS die gesamte Optik steuert und Exit-Animationen sauber abgeschlossen werden.

> **Note**
> Overlay ist ein fokussierter Satz von Headless-Primitiven für Popover, Tooltip, Dialog und ContextMenu. Es liefert kein CSS und rendert kein gestyltes Markup, sodass du die volle Kontrolle über das Erscheinungsbild behältst. Select, Combobox, DatePicker, DropdownMenu, Menubar und die Befehlspalette sind nicht implementiert.
>
> Overlay ist kein Ersatz für eine vollständige UI-Bibliothek oder ein Design-System. Nutze es, wenn du barrierefreie Overlay-Primitive benötigst, ohne ein großes UI-Kit einzubinden, oder wenn sich die Overlays deiner aktuellen Bibliothek nur schwer neu stylen lassen.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/ui-engine
```

`@zealakit/overlay` hat null Runtime-Abhängigkeiten und deklariert `@zealakit/ui-engine` als Peer-Dependency, damit jedes Zealakit-Paket auf der Seite denselben Layer-Stack, denselben Fokus-Stack und dieselbe Live-Region teilt.

## Public API

| Export | Purpose |
| --- | --- |
| `createPositioner(options)` | Kollisionsbewusster Positioner: `setReference`, `setFloating`, `setOptions`, `update`, `subscribe`, `dispose`. |
| `computePosition`, `resolvePlacementCoordinates`, `parsePlacement`, `DEFAULT_PLACEMENT` | Synchrone Placement-Berechnung ohne Kollisionsbehandlung. |
| `getArrowStyles`, `applyArrowStyles`, `resetArrowStyles`, `snapshotArrowStyles` | Pfeilgeometrie-Helfer für benutzerdefinierte Integrationen. |
| `createLayerStack`, `acquireSharedLayerStack`, `createLayerStackRegistry` | Layer-Reihenfolge plus ein Escape-/Outside-Listener-Paar pro Dokument. |
| `createLayer` | Zustandsautomat für Offen/Geschlossen mit Subscription. |
| `createOverlayController` | Gemeinsamer DOM-Controller für Popover, Tooltip, Dialog und ContextMenu. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Fokus-Primitive. |
| `acquireModalBackground` | Markiert Geschwisterelemente von body als inert, solange ein Modal geöffnet ist; stapelt pro Dokument. |
| `moveToPortal`, `restorePortal` | Verschiebt ein Element in ein Portal-Ziel und stellt es wieder zurück. |
| `getMenuItems`, `moveMenuFocus`, `focusFirstMenuItem`, `focusLastMenuItem`, `focusMenuTypeahead`, `createTypeaheadBuffer` | Roving-Fokus und Typeahead für Menüs. |
| `lockBodyScroll` | Referenzzählende Body-Scroll-Sperre. |
| `runOverlayAnimation`, `createFadeKeyframes`, `createExpandKeyframes`, `normalizeAnimationConfig` | Enter-/Exit-Animations-Runner und Helfer. |
| `listen`, `isEscapeKey`, `isOutsidePress`, `isPointerOutside`, `isPrimaryPointer`, `isBrowser` | Event- und Umgebungs-Helfer. |
| `isSamePositionerResult` | Vergleicht Positioner-Ergebnisse, um redundante Updates zu überspringen. |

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
| `reference` | `ReferenceElement \| null` | — | Ankerelement oder virtuelles `{ getBoundingClientRect }`. |
| `floating` | `HTMLElement \| null` | — | Zu platzierendes Element. |
| `placement` | `Placement` | `"bottom"` | Seite plus optionales `-start` oder `-end`. |
| `offset` | `number` | `0` | Abstand auf der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz auf der Querachse in Pixeln. |
| `flip` | `boolean` | `true` | Bei Überlauf auf die gegenüberliegende Seite spiegeln. |
| `shift` | `boolean` | `true` | Entlang der Querachse verschieben, um sichtbar zu bleiben. |
| `padding` | `number` | `0` | Abstand zur Begrenzung. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsbegrenzung. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky-Anker. |
| `autoUpdate` | `boolean` | `true` | Bei Scrollen, Größenänderung und Layout-Änderungen neu positionieren. |
| `arrow` | `{ element, padding? } \| null` | `null` | Ein Pfeilelement messen und dessen Versatz melden. |
| `...` | — | — | Der Positioner akzeptiert nur diese Optionen und berührt niemals Fokus, ARIA oder `hidden`. |

`update()` gibt `null` zurück, wenn ein Element fehlt oder ausgehängt ist oder wenn ein neueres Update es ablöst. Subscriber erhalten nur die neueste Messung.

### Controller options

`createOverlayController({ kind, ... })` erwartet `kind` (`"popover" | "tooltip" | "dialog" | "context-menu"`) sowie die folgenden Optionen.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Element, das das Overlay verankert und auslöst. |
| `content` | `HTMLElement` | **required** | Schwebendes Element in deinem Besitz. Der Controller schaltet `hidden` und `data-state` um. |
| `backdrop` | `HTMLElement \| null` | — | Dialog-Backdrop-Element. |
| `open` | `boolean` | — | Kontrollierte Sichtbarkeit; externen Zustand mit `setOpen()` spiegeln. |
| `defaultOpen` | `boolean` | `false` | Anfangssichtbarkeit im unkontrollierten Modus. |
| `disabled` | `boolean` | `false` | Schließt das Overlay und ignoriert Trigger. |
| `onOpenChange` | `(open, reason) => void` | — | Wird bei jeder Benutzer- oder programmatischen Änderung aufgerufen. |
| `onSelect` | `(item, event) => void` | — | Nur ContextMenu: Ein Element wurde aktiviert. |
| `portal` | `Element \| null` | — | Verschiebt content (und backdrop) hierher, solange geöffnet. |
| `stack` | `LayerStack` | per-document | Einen expliziten Layer-Stack teilen. |
| `parentLayer` | `LayerStackHandle \| null` | — | Übergeordneter Layer für verschachtelte Overlays. |
| `boundaries` | `(Element \| null)[]` | — | Zusätzliche Elemente, die als innenliegend zählen. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip verwendet standardmäßig `top`. Dialog ist nicht verankert. |
| `offset` | `number` | `0` | Abstand auf der Hauptachse in Pixeln. |
| `alignOffset` | `number` | `0` | Versatz auf der Querachse in Pixeln. |
| `flip` | `boolean` | `true` | Auf die gegenüberliegende Seite spiegeln, wenn kein Platz ist. |
| `shift` | `boolean` | `true` | Entlang der Querachse verschieben, um sichtbar zu bleiben. |
| `padding` | `number` | `0` | Abstand zur Kollisionsbegrenzung. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Kollisionsbegrenzung. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatisch: `absolute`, oder `fixed` für fixed/sticky-Anker. |
| `autoUpdate` | `boolean` | `true` | Bei Scrollen, Größenänderung und Layout-Änderungen neu positionieren. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Nur Popover und Tooltip; das Pfeilelement gehört dir. |
| `animation` | `boolean \| AnimationConfig` | — | Ausgeschaltet, sofern nicht `true` oder eine Konfiguration übergeben wird. |
| `dir` | `"ltr" \| "rtl"` | — | Wird auf das content-Element angewendet. |
| `dismissOnEscape` | `boolean` | `true` | Bei Escape schließen (nur oberster Layer). |
| `dismissOnOutsidePress` | `boolean` | `true` | Bei primärem Klick außerhalb schließen. |
| `modal` | `boolean` | `true` | Nur Dialog: inerter Hintergrund, Fokus-Einschluss, Scroll-Sperre. |
| `lockScroll` | `boolean` | `true` | Nur Dialog, solange `modal` aktiv ist. |
| `trapFocus` | `boolean` | `modal` | Dialog folgt `modal`; Popover verwendet standardmäßig `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: Container bei modal. ContextMenu: erstes Element. Popover: keines. |
| `finalFocus` | `Element \| null` | — | Wohin der Fokus beim Schließen zurückkehrt; standardmäßig der Trigger. |
| `restoreFocus` | `boolean` | `true` | Fokus beim Schließen wiederherstellen. |
| `delay` | `number` | `500` | Nur Tooltip: Öffnungsverzögerung in Millisekunden. |
| `closeDelay` | `number` | `100` | Nur Tooltip: Schließverzögerung in Millisekunden. |
| `hoverableContent` | `boolean` | `true` | Nur Tooltip: Geöffnet lassen, solange der Zeiger über dem content ist. |
| `labelledBy` / `describedBy` | `string` | — | Nur Dialog: IDs für `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover und Dialog: Beim Klicken auf den Trigger umschalten. |
| `...` | — | — | Keine weiteren Attribute werden weitergeleitet; setze sie auf deinen eigenen Elementen. |

Der Controller setzt `role`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `hidden` und `data-state` für den gewählten Typ. Escape und Klicks außerhalb erreichen nur den obersten Layer.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Aktuelle Sichtbarkeit (schreibgeschützt). |
| `contentId` | `string` | — | Dem content-Element zugewiesene ID. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Sichtbarkeit ändern und `onOpenChange` aufrufen. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: bei `{ x, y }` öffnen; `null` verankert am Trigger. |
| `setOpen(open)` | `void` | — | Kontrollierten Zustand spiegeln, ohne `onOpenChange` aufzurufen. |
| `setOptions(patch)` | `void` | — | Optionen nach der Erstellung aktualisieren. |
| `update()` | `Promise<PositionerResult \| null>` | — | Neu messen; gibt `null` zurück, solange geschlossen. |
| `subscribe(listener)` | `() => void` | — | Wird sofort und bei jeder Änderung mit `{ isOpen, placement, point }` aufgerufen. |
| `destroy()` | `void` | — | Idempotent; entfernt Listener und stellt Attribute wieder her. |

### Animation configuration

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Auf `false` setzen, um die Animation auszuschalten. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` wächst aus der Ankerkante heraus; `custom` wird abgeleitet, wenn `custom` gesetzt ist. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Bewegungsrichtung; `auto` folgt dem aufgelösten Placement. |
| `duration` | `number` | `160` | Millisekunden. |
| `delay` | `number` | `0` | Millisekunden. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` oder eine beliebige CSS-Timing-Funktion. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS-Klassen oder Web-Animations-Keyframes (Array oder Funktion). |
| `...` | — | — | `true` für die Standardwerte übergeben. Exit spielt Enter rückwärts ab; bei reduced motion bleibt nur die Deckkraft erhalten. |

## Lifecycle

- Erstelle Positioner und Controller nur im Browser, nachdem die Elemente existieren.
- Rufe `update()` oder `setOptions()` im gemounteten Zustand auf; beide sind sicher wiederholbar.
- Rufe beim Abbau `dispose()` oder `destroy()` auf. Beide sind idempotent, sodass ein doppelter Aufruf oder eine zweite Initialisierung nichts bewirkt.
- Der Import des Pakets ist während SSR sicher; `createOverlayController` wirft ohne DOM einen Fehler.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` oder `"closed"`. |
| `data-open` / `data-closed` | Content | Präsenz-Flags für CSS-Selektoren. |
| `data-side` / `data-align` / `data-placement` | Content | Aufgelöstes Placement nach Flip und Shift. |
| `data-animating` | Content | `"enter"` oder `"exit"`, solange eine Animation läuft. |
| `--overlay-transform-origin` | Content | Ursprung an der Ankerkante für klassenbasierte Animationen. |
| `--overlay-arrow-*` | Panel or ancestor | Hintergrund, Rahmenbreite und Rahmenfarbe des Pfeils. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## License

MIT © Zealakit
