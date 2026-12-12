# @zealakit/overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Noyau agnostique de framework pour le positionnement, la gestion des couches, le focus et les contrôleurs DOM de Zealakit Overlay. Publié sur npm sous `@zealakit/overlay` pour un usage headless direct ou comme dépendance peer des adaptateurs de framework.

Core ne rend rien et ne fournit aucun CSS. Les contrôleurs n'écrivent que les styles inline `position`, `left`, `top` et les attributs `data-*`, afin que votre CSS maîtrise chaque détail visuel et que les animations de sortie se terminent proprement.

> **Note**
> Overlay est un ensemble ciblé de primitives headless pour Popover, Tooltip, Dialog et ContextMenu. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous laissant le contrôle total du rendu visuel. Select, Combobox, DatePicker, DropdownMenu, Menubar et la palette de commandes ne sont pas implémentés.
>
> Overlay ne remplace pas une bibliothèque d'interface complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives d'overlay accessibles sans adopter un kit volumineux, ou lorsque les overlays de votre bibliothèque actuelle sont difficiles à restyler.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/ui-engine
```

`@zealakit/overlay` n'a aucune dépendance d'exécution et déclare `@zealakit/ui-engine` comme dépendance peer afin que chaque paquet Zealakit sur la page partage une même pile de couches, une pile de focus et une live region.

## Public API

| Export | Purpose |
| --- | --- |
| `createPositioner(options)` | Positionneur avec gestion des collisions : `setReference`, `setFloating`, `setOptions`, `update`, `subscribe`, `dispose`. |
| `computePosition`, `resolvePlacementCoordinates`, `parsePlacement`, `DEFAULT_PLACEMENT` | Calcul synchrone de placement sans gestion des collisions. |
| `getArrowStyles`, `applyArrowStyles`, `resetArrowStyles`, `snapshotArrowStyles` | Utilitaires de géométrie de flèche pour intégrations personnalisées. |
| `createLayerStack`, `acquireSharedLayerStack`, `createLayerStackRegistry` | Ordonnancement des couches plus une paire d'écouteurs Escape/outside par document. |
| `createLayer` | Machine à états ouvert/fermé avec abonnement. |
| `createOverlayController` | Contrôleur DOM partagé pour popover, tooltip, dialog et context menu. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitives de focus. |
| `acquireModalBackground` | Rend les éléments frères de body inertes lorsqu'un modal est ouvert ; s'empile par document. |
| `moveToPortal`, `restorePortal` | Déplace un élément dans un portail cible et le remet à sa place. |
| `getMenuItems`, `moveMenuFocus`, `focusFirstMenuItem`, `focusLastMenuItem`, `focusMenuTypeahead`, `createTypeaheadBuffer` | Roving focus et typeahead pour menus. |
| `lockBodyScroll` | Verrouillage du défilement de body avec comptage de références. |
| `runOverlayAnimation`, `createFadeKeyframes`, `createExpandKeyframes`, `normalizeAnimationConfig` | Exécuteur d'animations d'entrée/sortie et utilitaires. |
| `listen`, `isEscapeKey`, `isOutsidePress`, `isPointerOutside`, `isPrimaryPointer`, `isBrowser` | Utilitaires d'événements et d'environnement. |
| `isSamePositionerResult` | Compare les résultats du positionneur pour ignorer les mises à jour redondantes. |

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
| `reference` | `ReferenceElement \| null` | — | Élément d'ancrage ou `{ getBoundingClientRect }` virtuel. |
| `floating` | `HTMLElement \| null` | — | Élément à positionner. |
| `placement` | `Placement` | `"bottom"` | Côté plus `-start` ou `-end` optionnel. |
| `offset` | `number` | `0` | Espacement sur l'axe principal en pixels. |
| `alignOffset` | `number` | `0` | Décalage sur l'axe transversal en pixels. |
| `flip` | `boolean` | `true` | Basculer du côté opposé en cas de débordement. |
| `shift` | `boolean` | `true` | Décaler le long de l'axe transversal pour rester visible. |
| `padding` | `number` | `0` | Marge par rapport à la limite. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Repositionner lors du défilement, du redimensionnement et des changements de mise en page. |
| `arrow` | `{ element, padding? } \| null` | `null` | Mesurer un élément flèche et rapporter son décalage. |
| `...` | — | — | Le positionneur n'accepte que ces options et ne touche jamais au focus, à ARIA ni à `hidden`. |

`update()` résout `null` lorsqu'un élément est manquant ou détaché, ou lorsqu'une mise à jour plus récente le remplace. Les abonnés ne reçoivent que la dernière mesure.

### Controller options

`createOverlayController({ kind, ... })` accepte `kind` (`"popover" | "tooltip" | "dialog" | "context-menu"`) ainsi que les options ci-dessous.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | Élément qui ancre et déclenche l'overlay. |
| `content` | `HTMLElement` | **required** | Élément flottant qui vous appartient. Le contrôleur bascule `hidden` et `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Élément backdrop du Dialog. |
| `open` | `boolean` | — | Visibilité contrôlée ; reflétez l'état externe avec `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore les déclencheurs. |
| `onOpenChange` | `(open, reason) => void` | — | Appelé à chaque changement utilisateur ou programmatique. |
| `onSelect` | `(item, event) => void` | — | ContextMenu uniquement : un élément a été activé. |
| `portal` | `Element \| null` | — | Déplace content (et backdrop) ici tant qu'il est ouvert. |
| `stack` | `LayerStack` | per-document | Partage une pile de couches explicite. |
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
| `autoUpdate` | `boolean` | `true` | Repositionner lors du défilement, du redimensionnement et des changements de mise en page. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover et Tooltip uniquement ; l'élément flèche vous appartient. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivée sauf si `true` ou une configuration est passée. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` | `boolean` | `true` | Fermer avec Escape (couche supérieure uniquement). |
| `dismissOnOutsidePress` | `boolean` | `true` | Fermer lors d'une pression principale à l'extérieur. |
| `modal` | `boolean` | `true` | Dialog uniquement : arrière-plan inerte, confinement du focus, verrouillage du défilement. |
| `lockScroll` | `boolean` | `true` | Dialog uniquement, lorsque `modal` est actif. |
| `trapFocus` | `boolean` | `modal` | Dialog suit `modal` ; Popover vaut `false` par défaut. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog : conteneur si modal. ContextMenu : premier élément. Popover : aucun. |
| `finalFocus` | `Element \| null` | — | Où le focus revient à la fermeture ; trigger par défaut. |
| `restoreFocus` | `boolean` | `true` | Restaurer le focus à la fermeture. |
| `delay` | `number` | `500` | Tooltip uniquement : délai d'ouverture en millisecondes. |
| `closeDelay` | `number` | `100` | Tooltip uniquement : délai de fermeture en millisecondes. |
| `hoverableContent` | `boolean` | `true` | Tooltip uniquement : garder ouvert tant que le pointeur est sur content. |
| `labelledBy` / `describedBy` | `string` | — | Dialog uniquement : identifiants pour `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover et Dialog : basculer lors du clic sur le trigger. |
| `...` | — | — | Aucun autre attribut n'est transmis ; définissez-les sur vos propres éléments. |

Le contrôleur définit `role`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `hidden` et `data-state` pour le type choisi. Escape et les pressions extérieures n'atteignent que la couche supérieure.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Visibilité actuelle (lecture seule). |
| `contentId` | `string` | — | Identifiant attribué à l'élément content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Modifie la visibilité et appelle `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu : ouvre à `{ x, y }` ; `null` ancre au trigger. |
| `setOpen(open)` | `void` | — | Reflète l'état contrôlé sans appeler `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Met à jour les options après création. |
| `update()` | `Promise<PositionerResult \| null>` | — | Recalcule ; résout `null` lorsque fermé. |
| `subscribe(listener)` | `() => void` | — | Appelé immédiatement et à chaque changement avec `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotent ; supprime les écouteurs et restaure les attributs. |

### Animation configuration

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | Définissez `false` pour désactiver l'animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` se déploie depuis le bord d'ancrage ; `custom` est déduit lorsque `custom` est défini. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Direction du mouvement ; `auto` suit le placement résolu. |
| `duration` | `number` | `160` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` ou toute fonction de temporisation CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Classes CSS ou keyframes Web Animations (tableau ou fonction). |
| `...` | — | — | Passez `true` pour les valeurs par défaut. La sortie rejoue l'entrée à l'envers ; reduced motion ne conserve que l'opacité. |

## Lifecycle

- Créez les positionneurs et contrôleurs uniquement dans le navigateur, une fois les éléments existants.
- Appelez `update()` ou `setOptions()` tant que monté ; les deux sont sûrs à répéter.
- Appelez `dispose()` ou `destroy()` au démontage. Les deux sont idempotents, donc un double appel ou une seconde initialisation ne fait rien.
- L'import du paquet est sûr pendant le SSR ; `createOverlayController` lève une erreur sans DOM.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ou `"closed"`. |
| `data-open` / `data-closed` | Content | Indicateurs de présence pour sélecteurs CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Placement résolu après flip et shift. |
| `data-animating` | Content | `"enter"` ou `"exit"` pendant l'exécution d'une animation. |
| `--overlay-transform-origin` | Content | Origine au bord d'ancrage pour l'animation par classes. |
| `--overlay-arrow-*` | Panel or ancestor | Arrière-plan, largeur de bordure et couleur de bordure de la flèche. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## License

MIT © Zealakit
