# @zealakit/overlay-vue

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Composants headless Popover, Tooltip, Dialog et ContextMenu pour Vue. Fournit des composants composés, un positionnement réactif, une fermeture par couches, la gestion du focus et des composables bas niveau. Vous gardez la main sur le style visuel.

Stylisez les parties avec `class`, `style` et les hooks `data-*` ci-dessous. Le contenu reste dans le DOM avec `hidden` lorsqu'il est fermé et le contrôleur gère `hidden`, ne le liez donc jamais vous-même ; avec `animation`, le contenu reste visible jusqu'à la fin de la sortie.

> **Note**
> Overlay est un ensemble ciblé de primitives headless pour Popover, Tooltip, Dialog et ContextMenu. Il ne fournit aucun CSS et ne rend aucun balisage stylisé, vous gardez donc le contrôle total du rendu visuel. Select, Combobox, DatePicker, DropdownMenu, Menubar et command palette ne sont pas implémentés.
>
> Overlay ne remplace pas une bibliothèque d'UI complète ni un design system. Utilisez-le lorsque vous avez besoin de primitives d'overlay accessibles sans adopter un gros kit, ou lorsque les overlays de votre bibliothèque actuelle sont difficiles à restyler.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine

# or npm, yarn, ...
```

Dépendances peer : `vue` `^3.5.0` (une application Vue la fournit déjà), ainsi que `@zealakit/overlay` et `@zealakit/ui-engine`. ESM uniquement. Les composants sont de simples fonctions render, aucune étape de build supplémentaire n'est donc requise.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Côté avec `-start` ou `-end` optionnel. |
| `offset` / `alignOffset` | `number` | `0` | Écart sur l'axe principal et décalage sur l'axe transversal en pixels. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Gestion des collisions et repositionnement au défilement et au redimensionnement. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Ferme sur Échap ou sur un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaille vers `document.body`, un élément choisit un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `arrow` | `boolean` | `false` | Positionne la partie flèche. Rendez le composant flèche à l'intérieur du content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longueur du bord de la flèche et écart depuis les bords du popup, en pixels. |
| `trapFocus` | `boolean` | `false` | Confine le focus tant que cette couche est au premier plan. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | Où le focus arrive à l'ouverture ; aucun par défaut. |
| `restoreFocus` | `boolean` | `true` | Rend le focus au trigger lors d'une fermeture depuis l'intérieur. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Émis à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le slot par défaut reçoit `{ open }`. |

> À l'intérieur d'un Dialog modal, un Popover ou un Tooltip est portaillé dans le contenu du Dialog au lieu de `document.body`, afin que le piège à focus du Dialog l'inclue. Les styles et l'`overflow` du Dialog s'y appliquent alors. Une cible explicite, ou la désactivation du portail, est respectée.

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc utiliser une partie hors de sa racine lève une erreur claire.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Balise à rendre. Utilisez un élément focalisable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Définit `type="button"`, `aria-expanded` et, tant qu'il est ouvert, `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content. Aucun `role` ni piège à focus n'est ajouté ; `PopoverTitle` et `PopoverDescription` relient `aria-labelledby` et `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` et `PopoverArrow` acceptent `as` et transmettent les attributs restants. `PopoverClose` ferme le popover.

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
| `enabled` | `boolean` | `true` with a config | Passez `false` pour désactiver l'animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` se déploie depuis le bord de l'ancre ; `custom` est déduit lorsque `custom` est défini. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | Direction du déplacement ; `auto` suit le placement résolu. |
| `duration` | `number` | `160` | Millisecondes. |
| `delay` | `number` | `0` | Millisecondes. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ou toute fonction de temporisation CSS. |
| `custom` | `{ enter, exit } \| keyframes` | — | Classes CSS ou keyframes Web Animations (tableau ou fonction). |
| `...` | — | — | Passez `true` pour les valeurs par défaut. La sortie rejoue l'entrée en sens inverse ; la réduction des animations ne conserve que l'opacité. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focalisable. La partie conserve ses ids, attributs ARIA et refs.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Côté avec `-start` ou `-end` optionnel. |
| `offset` / `alignOffset` | `number` | `0` | Écart sur l'axe principal et décalage sur l'axe transversal en pixels. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Gestion des collisions et repositionnement au défilement et au redimensionnement. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Ferme sur Échap ou sur un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaille vers `document.body`, un élément choisit un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `arrow` | `boolean` | `false` | Positionne la partie flèche. Rendez le composant flèche à l'intérieur du content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | Longueur du bord de la flèche et écart depuis les bords du popup, en pixels. |
| `delay` | `number` | `500` | Délai d'ouverture au survol en millisecondes. |
| `closeDelay` | `number` | `100` | Délai avant fermeture après le départ du pointeur ou du focus. |
| `hoverableContent` | `boolean` | `true` | Reste ouvert tant que le pointeur est sur le content. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Émis à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le slot par défaut reçoit `{ open }`. |

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc utiliser une partie hors de sa racine lève une erreur claire.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Balise à rendre. Utilisez un élément focalisable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Tant qu'il est ouvert, il reçoit `aria-describedby` ; un clic ferme mais n'ouvre jamais. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content avec `role="tooltip"`. Le contenu n'est pas focalisable. |

Le survol ouvre après `delay`, le focus ouvre immédiatement, et Échap ou un appui extérieur ferme. Le survol tactile est ignoré. `TooltipArrow` accepte `as` et transmet les attributs restants.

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

`Tooltip` accepte la même option `animation` que Popover : passez `true` ou une configuration telle que `{ duration: 160 }`. Voir les [options de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md#popover).

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focalisable. La partie conserve ses ids, attributs ARIA et refs.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | — | Les dialogues ne sont pas ancrés. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Ferme sur Échap ou sur un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaille vers `document.body`, un élément choisit un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `modal` | `boolean` | `true` | Modal : `aria-modal`, confinement du focus, arrière-plan inerte, verrouillage du défilement. |
| `lockScroll` | `boolean` | `modal` | Verrouille le défilement du document tant qu'il est ouvert. |
| `trapFocus` | `boolean` | `modal` | Confine le focus tant que cette couche est au premier plan. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` en mode modal | Où le focus arrive à l'ouverture ; `null` laisse le focus en place. |
| `restoreFocus` | `boolean` | `true` | Restaure le focus à la fermeture. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Émis à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le slot par défaut reçoit `{ open }`. |

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc utiliser une partie hors de sa racine lève une erreur claire.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | Balise à rendre. Utilisez un élément focalisable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Définit `aria-haspopup="dialog"`, `aria-expanded` et `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content avec `role="dialog"`. Ajoutez `DialogTitle` ou `aria-label` pour un nom accessible. |

`DialogBackdrop` enveloppe le viewport et le content, de sorte que le backdrop, le viewport et le content sont portaillés et basculés d'un seul bloc. `DialogHeader` et `DialogFooter` sont des enveloppes de mise en page ; `DialogTitle` et `DialogDescription` relient `aria-labelledby` et `aria-describedby` ; `DialogClose` ferme le dialogue. Tous acceptent `as`.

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

`Dialog` accepte la même option `animation` que Popover : passez `true` ou une configuration telle que `{ duration: 160 }`. Voir les [options de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md#popover).

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focalisable. La partie conserve ses ids, attributs ARIA et refs.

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
| `open` | `boolean` | — | Visibilité contrôlée. Utilisez `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | Visibilité initiale en mode non contrôlé. |
| `disabled` | `boolean` | `false` | Ferme l'overlay et ignore le trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | Côté avec `-start` ou `-end` optionnel. |
| `offset` / `alignOffset` | `number` | `0` | Écart sur l'axe principal et décalage sur l'axe transversal en pixels. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | Gestion des collisions et repositionnement au défilement et au redimensionnement. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Ferme sur Échap ou sur un appui principal à l'extérieur. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` portaille vers `document.body`, un élément choisit un conteneur, `false` rend sur place. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | Émis à chaque changement ; `reason` vaut `trigger`, `escape-key`, `outside-press`, `reference-press`, `select` ou `programmatic`. Le slot par défaut reçoit `{ open }`. |

La racine ne rend aucun élément. Elle détient l'état et le partage avec ses parties, donc utiliser une partie hors de sa racine lève une erreur claire.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Balise à rendre. Utilisez un élément focalisable. |
| `...attrs` | `HTMLAttributes` | — | Transmis à l'élément. Définit `tabindex="0"` ; le clic droit, la touche Context Menu et Maj+F10 ouvrent le menu. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | Balise à rendre. |
| `...attrs` | `HTMLAttributes` | — | Transmis au `div` de content avec `role="menu"`. Les flèches, Début, Fin et la saisie prédictive déplacent le focus ; le menu ne piège pas le focus. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Ignoré lors de la navigation au clavier et ne s'active jamais. |
| `closeOnSelect` | `boolean` | `true` | Passez `false` pour garder le menu ouvert après sélection. |
| `as` | `string \| Component` | `"div"` | Balise à rendre. |
| `@select` | `(event: MouseEvent) => void` | — | Appelé au clic ou à l'activation au clavier. L'élément rend `role="menuitem"`, `aria-disabled` et `data-disabled` ; les autres attributs sont transmis. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` et `ContextMenuShortcut` sont structurels. Les sous-menus, éléments à cocher et boutons radio ne font pas partie de ce paquet ; utilisez React pour cela.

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

`ContextMenu` accepte la même option `animation` que Popover : passez `true` ou une configuration telle que `{ duration: 160 }`. Voir les [options de Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md#popover).

### `as`

Chaque partie rend une balise par défaut pertinente. Passez `as` pour la changer, par exemple `as="span"` pour envelopper un bouton désactivé dans un élément focalisable. La partie conserve ses ids, attributs ARIA et refs.

## Composables

Les composants reposent sur ces composables. Utilisez-les directement lorsque vous avez besoin de votre propre balisage.

| Export | Purpose |
| --- | --- |
| `usePopover(options)` / `useTooltip(options)` / `useDialog(options)` / `useContextMenu(options)` | Composables contrôleurs sur des template refs. |
| `useOverlayComponent(kind, options)` | La forme générique des quatre composables. |
| `usePositioner(options)` | Positionneur réactif renvoyant un résultat `shallowRef`. |
| `useLayer(options)` | Enregistre une couche tant qu'elle est montée ; couches imbriquées via `parent`. |
| `useOverlay(options)` | État ouvert non contrôlé composé à partir de `usePositioner` et `useLayer`. |
| `useEscapeKey(handler, options?)` | Écouteur Échap avec `enabled` et `target`. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitives de focus réexportées depuis core. |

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

Chaque option accepte une `ref` ou un getter (`MaybeRefOrGetter`) sauf les callbacks. La valeur retournée contient `isOpen` (`Ref<boolean>`), `controller`, `contentId`, `open()`, `close()`, `toggle()`, `setOpen()`, `update()` et `dispose()`.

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
| `portal` | `Element \| null` | — | Déplace content (et backdrop) ici pendant l'ouverture. |
| `stack` | `LayerStack` | per-document | Partage une pile de couches explicite. |
| `parentLayer` | `LayerStackHandle \| null` | — | Couche parente pour les overlays imbriqués. |
| `boundaries` | `(Element \| null)[]` | — | Éléments supplémentaires comptés comme intérieurs. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip utilise `top` par défaut. Dialog n'est pas ancré. |
| `offset` | `number` | `0` | Écart sur l'axe principal en pixels. |
| `alignOffset` | `number` | `0` | Décalage sur l'axe transversal en pixels. |
| `flip` | `boolean` | `true` | Bascule du côté opposé lorsqu'il n'y a plus de place. |
| `shift` | `boolean` | `true` | Décale le long de l'axe transversal pour rester visible. |
| `padding` | `number` | `0` | Écart par rapport à la limite de collision. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | Limite de collision. |
| `strategy` | `"absolute" \| "fixed"` | automatic | Automatique : `absolute`, ou `fixed` pour les ancres fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | Repositionne au défilement, au redimensionnement et aux changements de mise en page. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover et Tooltip uniquement ; l'élément flèche vous appartient. |
| `animation` | `boolean \| AnimationConfig` | — | Désactivé sauf si `true` ou une configuration est passée. |
| `dir` | `"ltr" \| "rtl"` | — | Appliqué à l'élément content. |
| `dismissOnEscape` | `boolean` | `true` | Ferme sur Échap (couche la plus haute uniquement). |
| `dismissOnOutsidePress` | `boolean` | `true` | Ferme sur un appui principal à l'extérieur. |
| `modal` | `boolean` | `true` | Dialog uniquement : arrière-plan inerte, confinement du focus, verrouillage du défilement. |
| `lockScroll` | `boolean` | `true` | Dialog uniquement, lorsque `modal` est actif. |
| `trapFocus` | `boolean` | `modal` | Dialog suit `modal` ; Popover vaut `false` par défaut. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog : conteneur si modal. ContextMenu : premier élément. Popover : aucun. |
| `finalFocus` | `Element \| null` | — | Où le focus revient à la fermeture ; le trigger par défaut. |
| `restoreFocus` | `boolean` | `true` | Restaure le focus à la fermeture. |
| `delay` | `number` | `500` | Tooltip uniquement : délai d'ouverture en millisecondes. |
| `closeDelay` | `number` | `100` | Tooltip uniquement : délai de fermeture en millisecondes. |
| `hoverableContent` | `boolean` | `true` | Tooltip uniquement : reste ouvert tant que le pointeur est sur le content. |
| `labelledBy` / `describedBy` | `string` | — | Dialog uniquement : ids pour `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover et Dialog : bascule lors d'un clic sur le trigger. |
| `...` | — | — | Aucun autre attribut n'est transmis ; définissez-les sur vos propres éléments. |

## Lifecycle

- Aucun travail DOM n'est exécuté pendant le rendu ou l'initialisation SSR ; les contrôleurs sont créés dans `onMounted`.
- Chaque composable est détruit dans `onScopeDispose` ; hors d'un scope, appelez le `dispose()` retourné.
- `dispose()` est idempotent, un second appel ou un remontage ne fait donc rien de plus.
- Les overlays imbriqués partagent une pile de couches à comptage de références par document, Échap ferme donc le plus haut en premier.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ou `"closed"`. |
| `data-open` / `data-closed` | Content | Indicateurs de présence pour sélecteurs CSS. |
| `data-side` / `data-align` / `data-placement` | Content | Placement résolu après flip et shift. |
| `data-animating` | Content | `"enter"` ou `"exit"` pendant l'exécution d'une animation. |
| `--overlay-transform-origin` | Content | Origine au bord de l'ancre pour l'animation par classes. |
| `--overlay-arrow-*` | Panel or ancestor | Arrière-plan, épaisseur et couleur de bordure de la flèche. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Nuxt

Importer le paquet est sûr côté serveur, et le contenu de l'overlay ne devient interactif qu'après le montage. Enveloppez les composants qui créent des contrôleurs manuellement dans `<ClientOnly>`.

## Agent Skill

Ajoutez la [skill Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) au répertoire skills de votre agent afin qu'il suive les règles de composants, de style et d'accessibilité de ce paquet.

## License

MIT © Zealakit
