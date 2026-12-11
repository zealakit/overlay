# @zealakit/overlay-svelte

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Composants headless Popover, Tooltip, Dialog et ContextMenu pour Svelte 5.20 ou plus récent. Fournit des composants composés, le positionnement, la fermeture en couches, la gestion du focus, ainsi que des contrôleurs et actions de bas niveau. Vous gardez la maîtrise du style visuel.

Stylisez les parties avec `class`, `style` et les hooks `data-*` ci-dessous. Le contenu reste dans le DOM en `hidden` lorsqu'il est fermé et le contrôleur gère `hidden`, donc ne le liez jamais vous-même ; avec `animation`, le contenu reste visible jusqu'à la fin de la sortie.

> **Note**
> Overlay est un ensemble ciblé de primitives headless pour Popover, Tooltip, Dialog et ContextMenu. Il n'inclut aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total de l'apparence. Select, Combobox, DatePicker, DropdownMenu, Menubar et la palette de commandes ne sont pas implémentés.
>
> Overlay ne remplace pas une bibliothèque d'interface utilisateur complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives d'overlay accessibles sans adopter un kit volumineux, ou lorsque les overlays de votre bibliothèque actuelle sont difficiles à restyler.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Dépendances peer : `svelte` `^5.20.0` (une application Svelte le fournit déjà), ainsi que `@zealakit/overlay` et `@zealakit/ui-engine`. Svelte 5 uniquement ; ESM uniquement. Les composants, contrôleurs et actions partagent une seule entrée, `@zealakit/overlay-svelte`. Les composants sont livrés sous forme de fichiers `.svelte`, utilisez donc Vite avec `@sveltejs/vite-plugin-svelte` (SvelteKit l'inclut).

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale lorsque non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Côté plus `-start` ou `-end` optionnel. |
| `offset` / `alignOffset` | `number` | `0` | Écart sur l'axe principal et décalage sur l'axe transversal en pixels. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Gestion des collisions et repositionnement au défilement et au redimensionnement. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Fermer avec Escape ou lors d'un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` effectue un portail vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `arrow` | `boolean` | `false` | Positionner la partie flèche. Rendez le composant flèche à l'intérieur du content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longueur du côté de la flèche et écart par rapport aux bords du popup, en pixels. |
| `trapFocus` | `boolean` | `false` | Confiner le focus tant que cette couche est au sommet. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Où le focus se pose à l'ouverture ; aucun par défaut. |
| `restoreFocus` | `boolean` | `true` | Renvoyer le focus au trigger lors de la fermeture depuis l'intérieur. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Appelé à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le snippet children reçoit `{ open }` ; aucune autre prop n'est transmise. |

> À l'intérieur d'un Dialog modal, un Popover ou un Tooltip est envoyé via portail dans le contenu du Dialog au lieu de `document.body`, afin que le piège à focus du Dialog l'inclue. Les styles et l'`overflow` du Dialog s'y appliquent alors. Une cible explicite, ou la désactivation du portail, est respectée.

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc l'utilisation d'une partie en dehors de sa racine lève une erreur claire.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Balise à rendre. Utilisez un élément focusable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Définit `type="button"`, `aria-expanded` et, tant qu'il est ouvert, `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content. Aucun `role` ni piège à focus n'est ajouté ; `PopoverTitle` et `PopoverDescription` relient `aria-labelledby` et `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` et `PopoverArrow` acceptent `as` et transmettent les attributs restants. `PopoverClose` ferme le popover.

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
| `enabled` | `boolean` | `true` with a config | Définissez `false` pour désactiver l'animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` s'ouvre depuis le bord de l'ancre ; `custom` est déduit lorsque `custom` est défini. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Direction du déplacement ; `auto` suit le placement résolu. |
| `duration` | `number` | `160` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` ou toute fonction de temporisation CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Classes CSS ou keyframes Web Animations (tableau ou fonction). |
| `...` | — | — | Passez `true` pour les valeurs par défaut. La sortie rejoue l'entrée en sens inverse ; la réduction des mouvements ne conserve que l'opacité. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focusable. La partie conserve ses ids, attributs ARIA et refs.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale lorsque non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Côté plus `-start` ou `-end` optionnel. |
| `offset` / `alignOffset` | `number` | `0` | Écart sur l'axe principal et décalage sur l'axe transversal en pixels. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Gestion des collisions et repositionnement au défilement et au redimensionnement. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Fermer avec Escape ou lors d'un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` effectue un portail vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `arrow` | `boolean` | `false` | Positionner la partie flèche. Rendez le composant flèche à l'intérieur du content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longueur du côté de la flèche et écart par rapport aux bords du popup, en pixels. |
| `delay` | `number` | `500` | Délai d'ouverture au survol en millisecondes. |
| `closeDelay` | `number` | `100` | Délai avant fermeture après le départ du pointeur ou du focus. |
| `hoverableContent` | `boolean` | `true` | Rester ouvert tant que le pointeur est sur le content. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Appelé à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le snippet children reçoit `{ open }` ; aucune autre prop n'est transmise. |

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc l'utilisation d'une partie en dehors de sa racine lève une erreur claire.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Balise à rendre. Utilisez un élément focusable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Tant qu'il est ouvert, reçoit `aria-describedby` ; le clic ferme mais n'ouvre jamais. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content avec `role="tooltip"`. Le contenu n'est pas focusable. |

Le survol ouvre après `delay`, le focus ouvre immédiatement, et Escape ou un appui extérieur ferme. Le survol tactile est ignoré. `TooltipArrow` accepte `as` et transmet les attributs restants.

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

`Tooltip` accepte la même option `animation` que Popover : passez `true` ou une configuration telle que `{ duration: 160 }`. Voir les [options de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md#popover).

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focusable. La partie conserve ses ids, attributs ARIA et refs.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale lorsque non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | — | Les dialogues ne sont pas ancrés. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Fermer avec Escape ou lors d'un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` effectue un portail vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `modal` | `boolean` | `true` | Modal : `aria-modal`, confinement du focus, arrière-plan inerte, verrouillage du défilement. |
| `lockScroll` | `boolean` | `modal` | Verrouiller le défilement du document tant qu'il est ouvert. |
| `trapFocus` | `boolean` | `modal` | Confiner le focus tant que cette couche est au sommet. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` quand modal | Où le focus se pose à l'ouverture ; `null` laisse le focus en place. |
| `restoreFocus` | `boolean` | `true` | Restaurer le focus à la fermeture. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Appelé à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le snippet children reçoit `{ open }` ; aucune autre prop n'est transmise. |

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc l'utilisation d'une partie en dehors de sa racine lève une erreur claire.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Balise à rendre. Utilisez un élément focusable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Définit `aria-haspopup="dialog"`, `aria-expanded` et `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content avec `role="dialog"`. Ajoutez un `DialogTitle` ou `aria-label` pour un nom accessible. |

`DialogBackdrop` enveloppe le viewport et le content, de sorte que le backdrop, le viewport et le content effectuent un portail et basculent comme une seule unité. `DialogHeader` et `DialogFooter` sont des conteneurs de mise en page ; `DialogTitle` et `DialogDescription` relient `aria-labelledby` et `aria-describedby` ; `DialogClose` ferme le dialogue. Tous acceptent `as`.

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

`Dialog` accepte la même option `animation` que Popover : passez `true` ou une configuration telle que `{ duration: 160 }`. Voir les [options de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md#popover).

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focusable. La partie conserve ses ids, attributs ARIA et refs.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `bind:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale lorsque non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Côté plus `-start` ou `-end` optionnel. |
| `offset` / `alignOffset` | `number` | `0` | Écart sur l'axe principal et décalage sur l'axe transversal en pixels. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Gestion des collisions et repositionnement au défilement et au redimensionnement. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Fermer avec Escape ou lors d'un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` effectue un portail vers `document.body`, un élément sélectionne un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | Appelé à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le snippet children reçoit `{ open }` ; aucune autre prop n'est transmise. |

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc l'utilisation d'une partie en dehors de sa racine lève une erreur claire.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Balise à rendre. Utilisez un élément focusable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Définit `tabindex="0"` ; le clic droit, la touche Context Menu et Shift+F10 ouvrent le menu. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content avec `role="menu"`. Les touches fléchées, Home, End et la saisie anticipée déplacent le focus ; le menu ne piège pas le focus. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Ignoré lors de la navigation au clavier et jamais activé. |
| `closeOnSelect` | `boolean` | `true` | Définissez `false` pour garder le menu ouvert après la sélection. |
| `as` | `string` | `"div"` | Balise à rendre. |
| `onselect` | `(event: MouseEvent) => void` | — | Appelé au clic ou à l'activation au clavier. L'élément rend `role="menuitem"`, `aria-disabled` et `data-disabled` ; les autres attributs sont transmis. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` et `ContextMenuShortcut` sont structurels. Les sous-menus, éléments à cocher et éléments radio ne font pas partie de ce paquet ; utilisez React pour eux.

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

`ContextMenu` accepte la même option `animation` que Popover : passez `true` ou une configuration telle que `{ duration: 160 }`. Voir les [options de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md#popover).

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focusable. La partie conserve ses ids, attributs ARIA et refs.

## Controllers and actions

Les composants s'appuient sur ces API de bas niveau. Utilisez-les directement lorsque vous avez besoin de votre propre balisage.

| Export | Purpose |
| --- | --- |
| `createPopover(options)` / `createTooltip(options)` / `createDialog(options)` / `createContextMenu(options)` | Contrôleurs au-dessus du contrôleur d'overlay partagé. |
| `createPositioner(options)` | Store lisible de la dernière position plus `update`, `setOptions`, `dispose`. |
| `createLayer(options)` | Store lisible `{ id, isTopmost, handle }`. |
| `use:floating` | Positionne un nœud par rapport à `reference`. |
| `use:layer` | Enregistre un nœud dans la pile de couches. |
| `use:overlay` | Composition ouvert/fermé de `floating` et `layer`. |
| `use:outsideInteraction` / `use:escapeKey` / `use:portal` | Actions autonomes pour l'appui extérieur, Escape et le portail. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitives de focus réexportées depuis le cœur. |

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
| `trigger` | `HTMLElement` | **required** | Élément qui ancre et déclenche l'overlay. |
| `content` | `HTMLElement` | **required** | Élément flottant dont vous êtes propriétaire. Le contrôleur bascule `hidden` et `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | Élément backdrop du Dialog. |
| `open` | `boolean` | — | Visibilité contrôlée ; reflétez l'état externe avec `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale lorsque non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore les déclencheurs. |
| `onOpenChange` | `(open, reason) => void` | — | Appelé à chaque changement utilisateur ou programmatique. |
| `onSelect` | `(item, event) => void` | — | ContextMenu uniquement : un élément a été activé. |
| `portal` | `Element \| null` | — | Déplace content (et backdrop) ici tant qu'il est ouvert. |
| `stack` | `LayerStack` | per-document | Partage une pile de couches explicite. |
| `parentLayer` | `LayerStackHandle \| null` | — | Couche parente pour les overlays imbriqués. |
| `boundaries` | `(Element \| null)[]` | — | Éléments supplémentaires qui comptent comme étant à l'intérieur. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip utilise `top` par défaut. Dialog n'est pas ancré. |
| `offset` | `number` | `0` | Écart sur l'axe principal en pixels. |
| `alignOffset` | `number` | `0` | Décalage sur l'axe transversal en pixels. |
| `flip` | `boolean` | `true` | Basculer vers le côté opposé quand il manque de place. |
| `shift` | `boolean` | `true` | Décaler le long de l'axe transversal pour rester visible. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Repositionner au défilement, au redimensionnement et aux changements de mise en page. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover et Tooltip uniquement ; vous possédez l'élément flèche. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` | `boolean` | `true` | Fermer avec Escape (couche supérieure uniquement). |
| `dismissOnOutsidePress` | `boolean` | `true` | Fermer lors d'un appui principal à l'extérieur. |
| `modal` | `boolean` | `true` | Dialog uniquement : arrière-plan inerte, confinement du focus, verrouillage du défilement. |
| `lockScroll` | `boolean` | `true` | Dialog uniquement, tant que `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog suit `modal` ; Popover vaut `false` par défaut. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog : conteneur quand modal. ContextMenu : premier élément. Popover : aucun. |
| `finalFocus` | `Element \| null` | — | Où le focus revient à la fermeture ; par défaut le trigger. |
| `restoreFocus` | `boolean` | `true` | Restaurer le focus à la fermeture. |
| `delay` | `number` | `500` | Tooltip uniquement : délai d'ouverture en millisecondes. |
| `closeDelay` | `number` | `100` | Tooltip uniquement : délai de fermeture en millisecondes. |
| `hoverableContent` | `boolean` | `true` | Tooltip uniquement : rester ouvert tant que le pointeur est sur le content. |
| `labelledBy` / `describedBy` | `string` | — | Dialog uniquement : ids pour `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover et Dialog : basculer lors du clic sur le trigger. |
| `...` | — | — | Aucun autre attribut n'est transmis ; définissez-les sur vos propres éléments. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | Visibilité actuelle (lecture seule). |
| `contentId` | `string` | — | Id attribué à l'élément content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | Changer la visibilité et appeler `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu : ouvrir à `{ x, y }` ; `null` ancre au trigger. |
| `setOpen(open)` | `void` | — | Refléter l'état contrôlé sans appeler `onOpenChange`. |
| `setOptions(patch)` | `void` | — | Mettre à jour les options après création. |
| `update()` | `Promise<PositionerResult \| null>` | — | Remesurer ; résout `null` tant que fermé. |
| `subscribe(listener)` | `() => void` | — | Appelé immédiatement et à chaque changement avec `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotent ; supprime les écouteurs et restaure les attributs. |

## Lifecycle

- Les composants créent leur contrôleur après le montage et le détruisent avec le composant ; rien ne s'exécute pendant le SSR.
- Créez les contrôleurs manuels dans `onMount` et appelez `destroy()` dans `onDestroy`. C'est idempotent, donc un appel répété ou une double initialisation ne fait rien.
- Les actions ne s'exécutent que dans le navigateur et se nettoient lorsque le nœud est détruit.
- Les couches partagent une pile avec comptage de références par document.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ou `"closed"`. |
| `data-open` / `data-closed` | Content | Indicateurs de présence pour les sélecteurs CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Placement résolu après flip et shift. |
| `data-animating` | Content | `"enter"` ou `"exit"` pendant l'exécution d'une animation. |
| `--overlay-transform-origin` | Content | Origine au bord de l'ancre pour les animations basées sur des classes. |
| `--overlay-arrow-*` | Panneau ou ancêtre | Arrière-plan, épaisseur de bordure et couleur de bordure de la flèche. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## SvelteKit

Il n'existe pas d'entrée spécifique à SvelteKit. L'importation du paquet est sûre côté serveur, et les composants rendent leur balisage pendant le SSR avec le contenu `hidden`.

## Agent Skill

Ajoutez le [Overlay Svelte skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) au répertoire skills de votre agent afin qu'il suive les règles de composants, de style et d'accessibilité de ce paquet.

## License

MIT © Zealakit
