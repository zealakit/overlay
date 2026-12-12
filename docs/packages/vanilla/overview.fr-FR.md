# @zealakit/overlay-vanilla

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Popover, Tooltip, Dialog et ContextMenu headless pour TypeScript et JavaScript pur. Fournit un balisage déclaratif `data-*`, des contrôleurs impératifs, le positionnement, une pile de couches, la gestion du focus et le câblage ARIA sur des éléments que vous possédez. Le style visuel vous appartient.

Stylisez le déclencheur et le contenu avec votre propre CSS et les hooks `data-*` ci-dessous. Le contrôleur bascule `hidden` sur le contenu, donc placez les animations de sortie dans `animation` plutôt que de vous reposer sur `display: none`.

> **Note**
> Overlay est un ensemble ciblé et headless de primitives pour Popover, Tooltip, Dialog et ContextMenu. Il n'inclut aucun CSS et ne rend aucun balisage stylé, vous gardez donc un contrôle total sur le visuel. Select, Combobox, DatePicker, DropdownMenu, Menubar et command palette ne sont pas implémentés.
>
> Overlay ne remplace pas une bibliothèque d'UI complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives d'overlay accessibles sans adopter un gros kit, ou lorsque les overlays de votre bibliothèque actuelle sont difficiles à restyler.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine

# or npm, yarn, ...
```

Dépendances peer : `@zealakit/overlay` et `@zealakit/ui-engine`. ESM uniquement.

## Public API

| Export | Purpose |
| --- | --- |
| `initOverlays(root?)` | Transforme le balisage `[data-overlay]` en contrôleurs ; retourne `{ get, refresh, destroy }`. |
| `createPopover(options)` | Panneau ancré non modal avec bascule au clic. |
| `createTooltip(options)` | Infobulle au survol et au focus avec délais et `role="tooltip"`. |
| `createDialog(options)` | Boîte de dialogue modale ou non modale avec confinement du focus et verrouillage du défilement. |
| `createContextMenu(options)` | Menu clic droit et clavier avec roving focus et typeahead. |
| `createOverlay(options)` | Popover bas niveau déclenché au clic sur une référence et un élément flottant. |
| `createFloating(options)` | Positionneur principal qui écrit `position`, `left`, `top` et `data-placement`. |
| `createLayerStack(options?)` | Registre de couches pour un document : ordre, imbrication, routage d'Escape et des clics extérieurs. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitives de focus pour des overlays personnalisés. |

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
| `data-overlay` | `"popover" \| "tooltip" \| "dialog" \| "context-menu"` | **required** | Type d'overlay créé par l'hôte. |
| `data-placement` | `Placement` | `"bottom-start"` | Tooltip utilise `top` par défaut. Dialog n'est pas ancré. |
| `data-offset` / `data-align-offset` / `data-padding` | `number` | `0` | Espacements et décalages en pixels. |
| `data-flip` / `data-shift` / `data-auto-update` | `boolean` | `true` | Écrivez `false` pour désactiver. |
| `data-strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `data-dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément de contenu. |
| `data-dismiss-on-escape` / `data-dismiss-on-outside-press` | `boolean` | `true` | Écrivez `false` pour désactiver. |
| `data-portal` | `"inline" \| "#selector"` | `document.body` | `inline` garde le contenu en place ; un sélecteur choisit un conteneur. |
| `data-animation` / `data-animation-duration` | `"true" \| "fade" \| "expand"` / `number` | — | Désactivée sauf si définie. La durée est en millisecondes. |
| `data-arrow-size` | `number` | `8` | Utilisé lorsque le contenu possède `[data-arrow]`. |
| `data-delay` / `data-close-delay` / `data-hoverable-content` | `number` / `boolean` | `500` / `100` / `true` | Tooltip uniquement. |
| `data-modal` / `data-lock-scroll` / `data-trap-focus` | `boolean` | `true` / `modal` / `modal` | Dialog uniquement. |
| `data-initial-focus` / `data-restore-focus` | `"container" \| "first" \| "none"` / `boolean` | `"container"` si modal / `true` | Où va le focus à l'ouverture et s'il revient à la fermeture. |
| `data-default-open` / `data-disabled` | `boolean` | `false` | État initial et état désactivé. |
| `...` | — | — | Les autres attributs restent sur l'hôte. L'hôte émet `overlay-change` avec `{ open, reason }` et, pour les menus contextuels, `overlay-select` avec `{ item, event }` ; les deux bouillonnent. |

> Dans un Dialog modal, un Popover ou un Tooltip est téléporté dans le contenu du Dialog au lieu de `document.body`, afin que le piège à focus du Dialog l'inclue. Les styles et l'`overflow` du Dialog s'y appliquent alors. Une cible explicite, ou la désactivation du portail, est respectée.

### Child markers

| Attribute | Where | Purpose |
| --- | --- | --- |
| `[data-trigger]` | Enfant direct de l'hôte | L'élément qui ouvre l'overlay. Un substitut masqué est utilisé s'il est absent. |
| `[data-content]` | Enfant direct de l'hôte, ou à l'intérieur de `[data-backdrop]` | L'élément flottant ; ajoutez-lui `hidden` dans le balisage. |
| `[data-backdrop]` | Enfant direct de l'hôte | Enveloppe du Dialog. Peut contenir le contenu, et les deux sont alors téléportés et basculés d'un bloc. |
| `[data-arrow]` | À l'intérieur du contenu | Élément flèche pour Popover et Tooltip ; positionné par le contrôleur. |
| `[data-title]` / `[data-description]` | À l'intérieur du contenu | Reçoit un id et relie `aria-labelledby` / `aria-describedby` sur le contenu. |
| `[data-close]` | À l'intérieur du contenu | Ferme l'overlay auquel il appartient lors du clic. |
| `[data-item]` | À l'intérieur du contenu d'un context-menu | Devient un `role="menuitem"` ; ajoutez `data-disabled` pour désactiver et `data-keep-open` pour rester ouvert. |

`initOverlays()` ignore les hôtes qui possèdent déjà un contrôleur, il est donc sûr de l'appeler deux fois. Après avoir ajouté ou supprimé du balisage, appelez `refresh()` ; appelez `destroy()` lorsque la page est démontée. `get(idOrElement)` retourne le contrôleur d'un hôte.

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
| `trigger` | `HTMLElement` | **required** | Élément qui ancre et déclenche l'overlay. |
| `content` | `HTMLElement` | **required** | Élément flottant que vous possédez. Le contrôleur bascule `hidden` et `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Élément backdrop du Dialog. |
| `open` | `boolean` | — | Visibilité contrôlée ; reflétez l'état externe avec `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore les déclencheurs. |
| `onOpenChange` | `(open, reason) => void` | — | Appelé à chaque changement utilisateur ou programmatique. |
| `onSelect` | `(item, event) => void` | — | ContextMenu uniquement : un élément a été activé. |
| `portal` | `Element \| null` | — | Déplace le contenu (et le backdrop) ici tant qu'il est ouvert. |
| `stack` | `LayerStack` | per-document | Partager une pile de couches explicite. |
| `parentLayer` | `LayerStackHandle \| null` | — | Couche parente pour les overlays imbriqués. |
| `boundaries` | `(Element \| null)[]` | — | Éléments supplémentaires considérés comme intérieurs. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip utilise `top` par défaut. Dialog n'est pas ancré. |
| `offset` | `number` | `0` | Espacement sur l'axe principal en pixels. |
| `alignOffset` | `number` | `0` | Décalage sur l'axe transversal en pixels. |
| `flip` | `boolean` | `true` | Basculer du côté opposé par manque de place. |
| `shift` | `boolean` | `true` | Décaler le long de l'axe transversal pour rester visible. |
| `padding` | `number` | `0` | Marge par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Repositionner au défilement, au redimensionnement et aux changements de mise en page. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover et Tooltip uniquement ; vous possédez l'élément flèche. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivée sauf si `true` ou une config est passée. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément de contenu. |
| `dismissOnEscape` | `boolean` | `true` | Fermer avec Escape (couche supérieure uniquement). |
| `dismissOnOutsidePress` | `boolean` | `true` | Fermer lors d'un appui principal à l'extérieur. |
| `modal` | `boolean` | `true` | Dialog uniquement : arrière-plan inerte, confinement du focus, verrouillage du défilement. |
| `lockScroll` | `boolean` | `true` | Dialog uniquement, lorsque `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog suit `modal` ; Popover vaut `false` par défaut. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog : conteneur si modal. ContextMenu : premier élément. Popover : aucun. |
| `finalFocus` | `Element \| null` | — | Où le focus revient à la fermeture ; le déclencheur par défaut. |
| `restoreFocus` | `boolean` | `true` | Restaurer le focus à la fermeture. |
| `delay` | `number` | `500` | Tooltip uniquement : délai d'ouverture en millisecondes. |
| `closeDelay` | `number` | `100` | Tooltip uniquement : délai de fermeture en millisecondes. |
| `hoverableContent` | `boolean` | `true` | Tooltip uniquement : garder ouvert tant que le pointeur est sur le contenu. |
| `labelledBy` / `describedBy` | `string` | — | Dialog uniquement : ids pour `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover et Dialog : basculer au clic sur le déclencheur. |
| `...` | — | — | Aucun autre attribut n'est transmis ; définissez-les sur vos propres éléments. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Visibilité actuelle (lecture seule). |
| `contentId` | `string` | — | Id assigné à l'élément de contenu. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Change la visibilité et appelle `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu : ouvrir à `{ x, y }` ; `null` ancre au déclencheur. |
| `setOpen(open)` | `void` | — | Reflète l'état contrôlé sans appeler `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Met à jour les options après la création. |
| `update()` | `Promise<PositionerResult \| null>` | — | Recalcule ; résout à `null` tant que fermé. |
| `subscribe(listener)` | `() => void` | — | Appelé immédiatement et à chaque changement avec `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotent ; supprime les écouteurs et restaure les attributs. |

Les contrôleurs sont non contrôlés par défaut. Passez `open` et appelez `setOpen()` lorsque votre propre état pilote la visibilité ; `onOpenChange` signale toujours l'intention de l'utilisateur.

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
| `enabled` | `boolean` | `true` with a config | Définissez `false` pour désactiver l'animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` s'étend depuis le bord de l'ancre ; `custom` est déduit lorsque `custom` est défini. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Direction du mouvement ; `auto` suit le placement résolu. |
| `duration` | `number` | `160` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ou toute fonction de temporisation CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Classes CSS ou keyframes Web Animations (tableau ou fonction). |
| `...` | — | — | Passez `true` pour les valeurs par défaut. La sortie rejoue l'entrée à l'envers ; le mouvement réduit ne conserve que l'opacité. |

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
| `reference` | `Element` | **required** | Élément ancre ; cliquer dessus bascule lorsque `trigger` vaut `"click"`. |
| `floating` | `HTMLElement` | **required** | Élément à positionner. Il est masqué lorsqu'il est fermé. |
| `trigger` | `"click" \| "none"` | `"click"` | `none` laisse le basculement à votre code. |
| `placement` / `offset` / `alignOffset` / `flip` / `shift` / `padding` / `boundary` / `strategy` / `autoUpdate` | — | — | Identique aux options du contrôleur ci-dessus ; `placement` vaut `"bottom"` par défaut. |
| `portal` | `Element \| null` | — | Déplace `floating` ici tant qu'il est ouvert ; revient à la fermeture. |
| `stack` / `boundaries` / `defaultOpen` / `dismissOnEscape` / `dismissOnOutsidePress` | — | — | Identique aux options du contrôleur ci-dessus. |
| `onOpenChange` | `(open, reason?) => void` | — | `reason` est un motif de fermeture tel que `"escape-key"` ou `"reference-press"` à la fermeture. |

`createOverlay` retourne `isOpen`, `placement`, `open()`, `close(reason?)`, `toggle()`, `update()`, `subscribe(listener)` et `destroy()`. C'est une fine enveloppe autour du contrôleur popover.

## Lifecycle

- Créez les contrôleurs après que les éléments existent et uniquement dans le navigateur ; `initOverlays`, `createOverlay` et les contrôleurs ne font rien ou lèvent une erreur sans DOM.
- Protégez-vous contre la double initialisation : `initOverlays` ignore les hôtes déjà initialisés, et les contrôleurs manuels doivent être uniques par déclencheur, réutilisés avec `setOptions()`.
- Appelez `destroy()` lorsque les éléments disparaissent. C'est idempotent et cela restaure les attributs, la position dans le portail et le focus.
- Les contrôleurs partagent une pile de couches à comptage de références par document sauf si vous passez `stack`.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ou `"closed"`. |
| `data-open` / `data-closed` | Content | Indicateurs de présence pour les sélecteurs CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Placement résolu après flip et shift. |
| `data-animating` | Content | `"enter"` ou `"exit"` pendant l'exécution d'une animation. |
| `--overlay-transform-origin` | Content | Origine au bord de l'ancre pour l'animation basée sur les classes. |
| `--overlay-arrow-*` | Panneau ou ancêtre | Arrière-plan, largeur de bordure et couleur de bordure de la flèche. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Agent Skill

Ajoutez la [Overlay Vanilla skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) au répertoire skills de votre agent afin qu'il suive les règles de composants, de style et d'accessibilité de ce paquet.

## License

MIT © Zealakit
