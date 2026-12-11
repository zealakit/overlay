# @zealakit/overlay-react

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Popover, Tooltip, Dialog et ContextMenu headless pour React. Fournit des composants composés, le positionnement, la fermeture par couches, la gestion du focus et des hooks bas niveau. Vous gardez le contrôle du style visuel.

Stylisez les éléments via `className`, `style` et les hooks `data-*` ci-dessous. Le contenu fermé est démonté (ou conservé avec `keepMounted`), donc les animations de sortie nécessitent la prop `animation` pour se replier proprement.

> **Note**
> Overlay est un ensemble ciblé de primitives headless pour Popover, Tooltip, Dialog et ContextMenu. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous laissant le contrôle total du rendu visuel. Select, Combobox, DatePicker, DropdownMenu, Menubar et command palette ne sont pas implémentés.
>
> Overlay ne remplace pas une bibliothèque d'interface complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives d'overlay accessibles sans adopter un kit volumineux, ou lorsque les overlays de votre bibliothèque actuelle sont difficiles à restyler.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine

# or npm, yarn, ...
```

Dépendances peer : `react` et `react-dom` `^18.0.0 || ^19.0.0` (une application React les fournit déjà), ainsi que `@zealakit/overlay` et `@zealakit/ui-engine`. ESM uniquement. Les points d'entrée portent `"use client"` pour Next.js App Router.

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
| `open` | `boolean` | — | Visibilité contrôlée. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` vaut `trigger`, `outside-press`, `escape`, `close-button` ou `programmatic`. |
| `dismissOnEscape` | `boolean` | `true` | Fermer avec Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | Fermer lors d'un appui principal à l'extérieur. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Direction pour l'alignement start/end. |
| `parentLayer` | `LayerStackHandle \| null` | — | Couche parente lors de l'imbrication dans une couche personnalisée. |
| `children` | `ReactNode` | — | `Popover` ne rend aucun élément, aucune autre prop n'est donc transmise. |

La racine gère l'état et les identifiants générés. Les Popover imbriqués héritent de la couche parente, donc Escape ferme d'abord l'enfant.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Fusionne le comportement du déclencheur sur l'unique enfant au lieu de l'envelopper. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Transmises au `button` natif. Définit `aria-expanded` et, lorsqu'ouvert, `aria-controls`. |

Votre `onClick` s'exécute en premier ; appeler `event.preventDefault()` empêche le basculement. Un déclencheur désactivé ne s'ouvre pas.

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Élément de référence explicite. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Côté physique de l'ancre. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Suit `dir` pour les côtés top et bottom. |
| `sideOffset` | `number` | `0` | Écart sur l'axe principal en pixels. |
| `alignOffset` | `number` | `0` | Décalage sur l'axe transversal en pixels. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `collisionPadding` | `number` | `0` | Marge par rapport à la limite. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Active ou désactive flip et shift indépendamment. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `arrow` | `boolean` | `false` | Rend une flèche par défaut. |
| `arrowSize` | `number` | `8` | Longueur du côté de la flèche en pixels. |
| `arrowPadding` | `number` | `0` | Écart entre la flèche et les bords du popup. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Classe et style en ligne pour la flèche par défaut. |
| `initialFocus` | `boolean` | `false` | Donne le focus au premier élément focalisable à l'ouverture. |
| `trapFocus` | `boolean` | `false` | Retient le focus tant que cette couche est au sommet. |
| `restoreFocus` | `boolean` | `true` | Rend le focus au déclencheur lors d'une fermeture depuis l'intérieur. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivée sauf si `true` ou une configuration est passée. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envoie vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transmises au `div` du popup ; les props de positionnement sont consommées et n'atteignent pas le DOM. |

Aucun `role`, `aria-modal` ou piège à focus n'est ajouté par défaut ; choisissez le rôle adapté à votre contenu. `PopoverTitle` et `PopoverDescription` relient `aria-labelledby` et `aria-describedby`. `PopoverPortal`, `PopoverPositioner` et `PopoverPopup` sont exportés pour une composition avancée.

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
| `enabled` | `boolean` | `true` with a config | Définissez `false` pour désactiver l'animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` s'ouvre depuis le bord de l'ancre ; `custom` est déduit lorsque `custom` est défini. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Direction du mouvement ; `auto` suit le placement résolu. |
| `duration` | `number` | `160` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` ou toute fonction de temporisation CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Classes CSS ou keyframes Web Animations (tableau ou fonction). |
| `...` | — | — | Passez `true` pour les valeurs par défaut. La sortie rejoue l'entrée en sens inverse ; la réduction des animations ne conserve que l'opacité. |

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

`asChild` clone exactement un enfant et conserve vos refs et gestionnaires. Les composants personnalisés doivent transmettre les refs afin que le popup puisse se positionner par rapport à eux.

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
| `delay` | `number` | `500` | Délai d'ouverture au survol en millisecondes. |
| `closeDelay` | `number` | `100` | Délai avant fermeture après le départ du pointeur ou du focus. |
| `skipDelayDuration` | `number` | `300` | Fenêtre après ouverture durant laquelle le Tooltip suivant s'ouvre immédiatement. |
| `disableHoverableContent` | `boolean` | `false` | Ferme en quittant le déclencheur même si le pointeur entre dans le contenu. |
| `children` | `ReactNode` | — | Le fournisseur ne rend aucun élément. Il est optionnel ; un Tooltip sans lui utilise les valeurs par défaut. |

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | Visibilité contrôlée. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` vaut `hover`, `focus`, `escape`, `outside-press`, `trigger` ou `programmatic`. |
| `disabled` | `boolean` | `false` | Ne s'ouvre jamais. |
| `delay` / `closeDelay` / `disableHoverableContent` | — | provider value | Remplace le fournisseur pour ce Tooltip. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Direction pour l'alignement start/end. |
| `children` | `ReactNode` | — | `Tooltip` ne rend aucun élément, aucune autre prop n'est donc transmise. |

Le survol ouvre après `delay`, le focus ouvre immédiatement, et Escape ou un appui extérieur ferme. Le survol tactile est ignoré. Un Tooltip n'enregistre aucune couche, il ne bloque donc jamais un Popover ou un Dialog parent.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Fusionne le comportement du déclencheur sur l'unique enfant. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Transmises au `button` natif. Lorsqu'ouvert il reçoit `aria-describedby` ; un clic ferme mais n'ouvre jamais. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | Élément de référence explicite. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Côté physique de l'ancre. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | Suit `dir` pour les côtés top et bottom. |
| `sideOffset` | `number` | `0` | Écart sur l'axe principal en pixels. |
| `alignOffset` | `number` | `0` | Décalage sur l'axe transversal en pixels. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `collisionPadding` | `number` | `0` | Marge par rapport à la limite. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | Active ou désactive flip et shift indépendamment. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `arrow` | `boolean` | `false` | Rend une flèche par défaut. |
| `arrowSize` | `number` | `8` | Longueur du côté de la flèche en pixels. |
| `arrowPadding` | `number` | `0` | Écart entre la flèche et les bords du popup. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | Classe et style en ligne pour la flèche par défaut. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivée sauf si `true` ou une configuration est passée. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envoie vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transmises au `div` du popup avec `role="tooltip"`. Le popup n'est pas focalisable. |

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

Les options sont les mêmes que pour [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md#arrow-and-animation-configuration).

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

Un bouton natif désactivé ne peut pas recevoir le focus, enveloppez-le donc dans un élément focalisable. Utilisez Popover à la place lorsque le contenu est interactif.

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
| `open` | `boolean` | — | Visibilité contrôlée. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` vaut `trigger`, `outside-press`, `escape`, `close-button` ou `programmatic`. |
| `modal` | `boolean` | `true` | Modal : `aria-modal`, rétention du focus, arrière-plan inerte, verrouillage du défilement. |
| `lockScroll` | `boolean` | `modal` | Verrouille le défilement du document pendant l'ouverture. |
| `dismissOnEscape` | `boolean` | `true` | Fermer avec Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | Fermer lors d'un appui sur le backdrop ou à l'extérieur. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Direction transmise au popup. |
| `parentLayer` | `LayerStackHandle \| null` | — | Couche parente lors de l'imbrication dans une couche personnalisée. |
| `children` | `ReactNode` | — | `Dialog` ne rend aucun élément, aucune autre prop n'est donc transmise. |

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Fusionne le comportement du déclencheur sur l'unique enfant. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | Transmises au `button` natif. Définit `aria-haspopup="dialog"`, `aria-expanded` et `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean` | `modal` | Rend le backdrop structurel. |
| `initialFocus` | `"container" \| "first" \| Element \| (() => Element \| null) \| null` | `"container"` when modal | Où se place le focus à l'ouverture ; `null` laisse le focus en place. |
| `finalFocus` | `Element \| (() => Element \| null) \| null` | — | Où revient le focus à la fermeture ; par défaut le déclencheur. |
| `restoreFocus` | `boolean` | `true` | Restaure le focus à la fermeture. |
| `keepMounted` | `boolean` | `false` | Conserve le contenu fermé dans le DOM en `hidden` pour les transitions du consommateur. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivée sauf si `true` ou une configuration est passée. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envoie vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transmises au `div` du popup avec `role="dialog"`. |

Ajoutez un `DialogTitle` ou un `aria-label` ; la boîte de dialogue n'a pas de nom accessible sans l'un des deux. `DialogHeader`, `DialogFooter` et `DialogClose` sont des aides de mise en page et de fermeture ; aucun bouton de fermeture n'est injecté. `DialogPortal`, `DialogBackdrop`, `DialogViewport` et `DialogPopup` sont exportés pour une composition avancée.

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

Les options sont les mêmes que pour [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md#arrow-and-animation-configuration). La boîte de dialogue zoome depuis le centre et le backdrop ne fait que s'estomper.

### `keepMounted`

Le contenu fermé est démonté par défaut. Avec `keepMounted`, il reste en `hidden` avec `data-state="closed"`. La rétention du focus et le verrouillage du défilement sont libérés dès la fermeture de la boîte de dialogue, afin que les transitions de sortie ne laissent jamais la page en mode modal.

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
| `open` | `boolean` | — | Visibilité contrôlée. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` vaut `trigger`, `outside-press`, `escape`, `select` ou `programmatic`. |
| `disabled` | `boolean` | `false` | Laisse le menu natif du navigateur intact. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | Direction ; inverse le côté des sous-menus et les touches fléchées. |
| `parentLayer` | `LayerStackHandle \| null` | — | Couche parente lors de l'imbrication dans une couche personnalisée. |
| `children` | `ReactNode` | — | `ContextMenu` ne rend aucun élément, aucune autre prop n'est donc transmise. |

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Utilise un élément existant comme cible. |
| `disabled` | `boolean` | `false` | Ignore l'invocation. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Transmises à un `div` focalisable. Le clic droit, la touche Context Menu et Shift+F10 ouvrent le menu. |

L'invocation au pointeur s'ancre au curseur ; l'invocation au clavier s'ancre au déclencheur. Donnez au déclencheur un rôle ou un libellé adapté à votre cible.

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Côté physique de l'ancre. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Suit `dir` pour les côtés top et bottom. |
| `sideOffset` / `alignOffset` / `collisionPadding` | `number` | `0` | Décalages et marge de limite en pixels. |
| `collisionBoundary` / `collisionAvoidance` / `positionMethod` | — | — | Identique à Popover. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivée sauf si `true` ou une configuration est passée. |
| `portal` | `boolean \| Element \| null` | `true` | `true` envoie vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | Transmises au `div` du popup avec `role="menu"`. Les flèches, Home, End et la saisie rapide déplacent le focus ; le menu ne piège pas le focus. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Ignoré par la navigation au clavier et ne s'active jamais. |
| `onSelect` | `(event) => void` | — | Reçoit un événement avec `preventDefault()` et `originalEvent`. |
| `closeOnSelect` | `boolean` | `true` | Définissez `false` ou appelez `event.preventDefault()` pour garder le menu ouvert. |
| `asChild` | `boolean` | `false` | Utilise votre propre élément comme item. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Transmises au `div` de l'item avec `role="menuitem"`. |

### `ContextMenuCheckboxItem` / `ContextMenuRadioGroup` / `ContextMenuRadioItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | — | État de l'item case à cocher, contrôlé ou non contrôlé. |
| `onCheckedChange` | `(checked: boolean) => void` | — | Appelée lorsqu'un item case à cocher bascule. |
| `value` / `defaultValue` | `string` | — | Valeur sélectionnée de `RadioGroup` ; `RadioItem` requiert `value`. |
| `onValueChange` | `(value: string) => void` | — | Appelée lorsque la sélection radio change. |
| `closeOnSelect` | `boolean` | `false` | Les items case à cocher et radio gardent le menu ouvert par défaut. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | Transmises avec `role="menuitemcheckbox"` ou `role="menuitemradio"` et `aria-checked`. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` et `ContextMenuShortcut` sont structurels. Les sous-menus utilisent `ContextMenuSub` (`defaultOpen`, non contrôlé), `ContextMenuSubTrigger` et `ContextMenuSubContent`, qui accepte les mêmes props de positionnement que `ContextMenuContent` et s'ouvre à droite en LTR et à gauche en RTL.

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

Les options sont les mêmes que pour [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md#arrow-and-animation-configuration). ContextMenu n'a pas de flèche.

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

Sélectionner un item ferme toute l'arborescence du menu. Escape et les appuis extérieurs ferment d'abord uniquement le sous-menu le plus haut.

## Hooks

| Export | Purpose |
| --- | --- |
| `usePositioner(options)` | Refs de rappel plus le dernier `PositionerResult` ; accepte les options du positioner du core et une `reference` explicite. |
| `useLayer(options)` | Enregistre une couche tant qu'elle est montée : `element`, `reference`, `parent`, `boundaries`, `dismissOnEscape`, `dismissOnOutsidePress`, `onDismiss`. |
| `useOverlay(options)` | État d'ouverture non contrôlé composé des deux hooks ci-dessus ; retourne `isOpen`, `open`, `close`, `toggle`, les refs et `floatingStyles`. |
| `useEscapeKey(handler, options?)` | Écouteur Escape avec `enabled` et `target`. |
| `Portal` | Rend les children dans `document.body` ou un conteneur après le montage ; rend `null` sur le serveur. |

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

Les hooks créent les objets du core dans des effets, jamais pendant le rendu, et sont sûrs en Strict Mode. Les helpers de focus du core (`createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus`) sont réexportés.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Popup, trigger | `"open"` ou `"closed"` ; `"closed"` est observable avec `keepMounted` ou `animation`. |
| `data-open` / `data-closed` | Popup | Indicateurs de présence pour les sélecteurs CSS. |
| `data-side` / `data-align` | Popup, arrow | Placement résolu après flip et shift. |
| `data-animating` | Popup | `"enter"` ou `"exit"` pendant l'exécution d'une animation. |
| `data-modal` / `data-non-modal` / `data-nested` / `data-nested-dialog-open` | Dialog popup | Mode et état d'imbrication. |
| `data-disabled` | Menu items | Défini sur les items désactivés. |
| `--popover-anchor-width` / `--popover-anchor-height` | Popover popup | Taille du déclencheur, pour aligner les largeurs. |
| `--tooltip-anchor-width` / `--tooltip-anchor-height` | Tooltip popup | Taille du déclencheur. |
| `--overlay-transform-origin` | Popup | Origine au bord de l'ancre pour les animations par classe. |
| `--overlay-arrow-*` | Panel or ancestor | Arrière-plan, épaisseur de bordure et couleur de bordure de la flèche. |

## Next.js App Router

Chaque point d'entrée porte `"use client"`, importez donc les composants depuis des composants clients. L'importation est sûre sur le serveur et le contenu de l'overlay ne s'affiche qu'après le montage.

```tsx
"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@zealakit/overlay-react";
```

## Agent Skill

Ajoutez la [Overlay React skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) au répertoire skills de votre agent afin qu'il suive les règles de composants, de style et d'accessibilité de ce paquet.

## License

MIT © Zealakit