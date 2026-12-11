# @zealakit/overlay-vue

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

ຄອມໂພເນັນ Popover, Tooltip, Dialog ແລະ ContextMenu ແບບ headless ສຳລັບ Vue. ໃຫ້ບໍລິການ compound components, ການຈັດຕຳແໜ່ງແບບ reactive, ການປິດຕາມຊັ້ນ, ການຈັດການໂຟກັສ ແລະ composables ລະດັບຕ່ຳ. ທ່ານເປັນຜູ້ກຳນົດຮູບແບບການສະແດງຜົນເອງ.

ຕົກແຕ່ງສ່ວນຕ່າງໆດ້ວຍ `class`, `style` ແລະ `data-*` hooks ດ້ານລຸ່ມ. ເນື້ອຫາຈະຍັງຄົງຢູ່ໃນ DOM ເປັນ `hidden` ຂະນະປິດ ແລະ ຕົວຄວບຄຸມເປັນຜູ້ຈັດການ `hidden`, ດັ່ງນັ້ນຢ່າ bind ມັນດ້ວຍຕົນເອງ; ເມື່ອໃຊ້ `animation` ເນື້ອຫາຈະຍັງຄົງເບິ່ງເຫັນໄດ້ຈົນກວ່າການອອກຈະສິ້ນສຸດ.

> **Note**
> Overlay ເປັນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນສະເພາະ Popover, Tooltip, Dialog ແລະ ContextMenu. ມັນບໍ່ມີ CSS ມາໃຫ້ ແລະ ບໍ່ render markup ທີ່ມີສະໄຕລ໌, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມໜ້າຕາໄດ້ຢ່າງເຕັມທີ່. Select, Combobox, DatePicker, DropdownMenu, Menubar ແລະ command palette ຍັງບໍ່ໄດ້ຖືກພັດທະນາ.
>
> Overlay ບໍ່ແມ່ນຕົວທົດແທນສຳລັບ UI library ຫຼື design system ທີ່ຄົບຊຸດ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ overlay primitives ທີ່ຮອງຮັບການເຂົ້າເຖິງໂດຍບໍ່ຕ້ອງໃຊ້ຊຸດ UI ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອ overlay ຂອງ library ປັດຈຸບັນຂອງທ່ານປັບແຕ່ງສະໄຕລ໌ໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine

# or npm, yarn, ...
```

Peer dependencies: `vue` `^3.5.0` (ແອັບ Vue ມີໃຫ້ຢູ່ແລ້ວ), ພ້ອມກັບ `@zealakit/overlay` ແລະ `@zealakit/ui-engine`. ຮອງຮັບສະເພາະ ESM. ຄອມໂພເນັນເປັນ render functions ທຳມະດາ, ດັ່ງນັ້ນຈຶ່ງບໍ່ຈຳເປັນຕ້ອງມີຂັ້ນຕອນ build ເພີ່ມເຕີມ.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | ດ້ານ ພ້ອມ `-start` ຫຼື `-end` ທີ່ເລືອກໄດ້. |
| `offset` / `alignOffset` | `number` | `0` | ຊ່ອງຫວ່າງແກນຫຼັກ ແລະ ໄລຍະເຍື້ອງແກນຂວາງເປັນພິກເຊລ. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | ການຈັດການການຊົນ ແລະ ການຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll ແລະ resize. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດ fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກພາຍນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` render ຢູ່ກັບທີ່. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື config. |
| `arrow` | `boolean` | `false` | ຈັດຕຳແໜ່ງສ່ວນລູກສອນ. render ຄອມໂພເນັນລູກສອນພາຍໃນ content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | ຄວາມຍາວຂອບລູກສອນ ແລະ ໄລຍະຫ່າງຈາກຂອບ popup ເປັນພິກເຊລ. |
| `trapFocus` | `boolean` | `false` | ກັກໂຟກັສໄວ້ຂະນະທີ່ຊັ້ນນີ້ຢູ່ເທິງສຸດ. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | ບ່ອນທີ່ໂຟກັສໄປຕົກເມື່ອເປີດ; ຄ່າເລີ່ມຕົ້ນແມ່ນບໍ່ມີ. |
| `restoreFocus` | `boolean` | `true` | ສົ່ງໂຟກັສຄືນໃຫ້ trigger ເມື່ອປິດຈາກພາຍໃນ. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | ສົ່ງອອກທຸກຄັ້ງທີ່ປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. slot ເລີ່ມຕົ້ນໄດ້ຮັບ `{ open }`. |

> ພາຍໃນ Dialog ແບບ modal, Popover ຫຼື Tooltip ຈະ portal ເຂົ້າໄປໃນເນື້ອຫາຂອງ Dialog ແທນທີ່ຈະເປັນ `document.body`, ເພື່ອໃຫ້ຕົວກັກໂຟກັສຂອງ Dialog ລວມມັນໄວ້ນຳ. ສະໄຕລ໌ ແລະ `overflow` ຂອງ Dialog ຈຶ່ງມີຜົນກັບມັນດ້ວຍ. ເປົ້າໝາຍທີ່ລະບຸຊັດເຈນ, ຫຼື ການປິດ portal, ຈະຖືກປະຕິບັດຕາມ.

Root ບໍ່ render element ໃດໆ. ມັນຖືສະຖານະ ແລະ ແບ່ງປັນໃຫ້ສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນ.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | ແທັກທີ່ຈະ render. ໃຊ້ອົງປະກອບທີ່ໂຟກັສໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຕັ້ງຄ່າ `type="button"`, `aria-expanded` ແລະ ຂະນະເປີດ `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | ແທັກທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content. ບໍ່ໄດ້ເພີ່ມ `role` ຫຼື focus trap; `PopoverTitle` ແລະ `PopoverDescription` ເຊື່ອມຕໍ່ `aria-labelledby` ແລະ `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` ແລະ `PopoverArrow` ຮັບ `as` ແລະ ສົ່ງຕໍ່ແອັດທຣິບິວທີ່ເຫຼືອ. `PopoverClose` ປິດ popover.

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
| `enabled` | `boolean` | `true` with a config | ຕັ້ງ `false` ເພື່ອປິດແອນິເມຊັນ. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` ຂະຫຍາຍອອກຈາກຂອບຕົວຍຶດ; `custom` ຈະຖືກອະນຸມານເມື່ອຕັ້ງຄ່າ `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | ທິດທາງການເຄື່ອນທີ່; `auto` ຕາມ placement ທີ່ແກ້ໄຂແລ້ວ. |
| `duration` | `number` | `160` | ມິນລິວິນາທີ. |
| `delay` | `number` | `0` | ມິນລິວິນາທີ. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດກໍໄດ້. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS classes ຫຼື Web Animations keyframes (ອາເຣ ຫຼື ຟັງຊັນ). |
| `...` | — | — | ສົ່ງ `true` ສຳລັບຄ່າເລີ່ມຕົ້ນ. ການອອກຈະຫຼິ້ນການເຂົ້າແບບປີ້ນກັບ; reduced motion ຈະຮັກສາໄວ້ພຽງແຕ່ opacity. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

ທຸກສ່ວນຈະ render ແທັກເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ໂຟກັສໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ id, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | ດ້ານ ພ້ອມ `-start` ຫຼື `-end` ທີ່ເລືອກໄດ້. |
| `offset` / `alignOffset` | `number` | `0` | ຊ່ອງຫວ່າງແກນຫຼັກ ແລະ ໄລຍະເຍື້ອງແກນຂວາງເປັນພິກເຊລ. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | ການຈັດການການຊົນ ແລະ ການຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll ແລະ resize. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດ fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກພາຍນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` render ຢູ່ກັບທີ່. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື config. |
| `arrow` | `boolean` | `false` | ຈັດຕຳແໜ່ງສ່ວນລູກສອນ. render ຄອມໂພເນັນລູກສອນພາຍໃນ content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | ຄວາມຍາວຂອບລູກສອນ ແລະ ໄລຍະຫ່າງຈາກຂອບ popup ເປັນພິກເຊລ. |
| `delay` | `number` | `500` | ຄວາມຊັກຊ້າໃນການເປີດເມື່ອ hover ເປັນມິນລິວິນາທີ. |
| `closeDelay` | `number` | `100` | ຄວາມຊັກຊ້າກ່ອນປິດຫຼັງຈາກຕົວຊີ້ ຫຼື ໂຟກັສອອກໄປ. |
| `hoverableContent` | `boolean` | `true` | ເປີດຄ້າງໄວ້ຂະນະທີ່ຕົວຊີ້ຢູ່ເທິງ content. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | ສົ່ງອອກທຸກຄັ້ງທີ່ປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. slot ເລີ່ມຕົ້ນໄດ້ຮັບ `{ open }`. |

Root ບໍ່ render element ໃດໆ. ມັນຖືສະຖານະ ແລະ ແບ່ງປັນໃຫ້ສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນ.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | ແທັກທີ່ຈະ render. ໃຊ້ອົງປະກອບທີ່ໂຟກັສໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຂະນະເປີດຈະໄດ້ຮັບ `aria-describedby`; ການຄລິກຈະປິດແຕ່ບໍ່ເຄີຍເປີດ. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | ແທັກທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content ພ້ອມ `role="tooltip"`. ເນື້ອຫາບໍ່ສາມາດໂຟກັສໄດ້. |

Hover ຈະເປີດຫຼັງຈາກ `delay`, ໂຟກັສຈະເປີດທັນທີ, ແລະ Escape ຫຼື ການກົດພາຍນອກຈະປິດ. ການ hover ແບບສຳຜັດຈະຖືກຂ້າມ. `TooltipArrow` ຮັບ `as` ແລະ ສົ່ງຕໍ່ແອັດທຣິບິວທີ່ເຫຼືອ.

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

`Tooltip` ຮັບຕົວເລືອກ `animation` ດຽວກັນກັບ Popover: ສົ່ງ `true` ຫຼື config ເຊັ່ນ `{ duration: 160 }`. ເບິ່ງ [ຕົວເລືອກ Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md#popover).

### `as`

ທຸກສ່ວນຈະ render ແທັກເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ໂຟກັສໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ id, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | — | Dialog ບໍ່ໄດ້ຖືກຍຶດຕິດ. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກພາຍນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` render ຢູ່ກັບທີ່. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື config. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, ການກັກໂຟກັສ, ພື້ນຫຼັງ inert, ການລັອກ scroll. |
| `lockScroll` | `boolean` | `modal` | ລັອກການເລື່ອນເອກະສານຂະນະເປີດ. |
| `trapFocus` | `boolean` | `modal` | ກັກໂຟກັສໄວ້ຂະນະທີ່ຊັ້ນນີ້ຢູ່ເທິງສຸດ. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` ເມື່ອເປັນ modal | ບ່ອນທີ່ໂຟກັສໄປຕົກເມື່ອເປີດ; `null` ຮັກສາໂຟກັສໄວ້ບ່ອນເກົ່າ. |
| `restoreFocus` | `boolean` | `true` | ກູ້ຄືນໂຟກັສເມື່ອປິດ. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | ສົ່ງອອກທຸກຄັ້ງທີ່ປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. slot ເລີ່ມຕົ້ນໄດ້ຮັບ `{ open }`. |

Root ບໍ່ render element ໃດໆ. ມັນຖືສະຖານະ ແລະ ແບ່ງປັນໃຫ້ສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນ.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | ແທັກທີ່ຈະ render. ໃຊ້ອົງປະກອບທີ່ໂຟກັສໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຕັ້ງຄ່າ `aria-haspopup="dialog"`, `aria-expanded` ແລະ `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | ແທັກທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content ພ້ອມ `role="dialog"`. ເພີ່ມ `DialogTitle` ຫຼື `aria-label` ເພື່ອໃຫ້ມີຊື່ສຳລັບການເຂົ້າເຖິງ. |

`DialogBackdrop` ຫໍ່ viewport ແລະ content, ດັ່ງນັ້ນ backdrop, viewport ແລະ content ຈຶ່ງ portal ແລະ ສະຫຼັບການສະແດງຜົນເປັນໜ່ວຍດຽວກັນ. `DialogHeader` ແລະ `DialogFooter` ເປັນ wrapper ສຳລັບໂຄງຮ່າງ; `DialogTitle` ແລະ `DialogDescription` ເຊື່ອມຕໍ່ `aria-labelledby` ແລະ `aria-describedby`; `DialogClose` ປິດ dialog. ທັງໝົດຮັບ `as`.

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

`Dialog` ຮັບຕົວເລືອກ `animation` ດຽວກັນກັບ Popover: ສົ່ງ `true` ຫຼື config ເຊັ່ນ `{ duration: 160 }`. ເບິ່ງ [ຕົວເລືອກ Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md#popover).

### `as`

ທຸກສ່ວນຈະ render ແທັກເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ໂຟກັສໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ id, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `v-model:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | ດ້ານ ພ້ອມ `-start` ຫຼື `-end` ທີ່ເລືອກໄດ້. |
| `offset` / `alignOffset` | `number` | `0` | ຊ່ອງຫວ່າງແກນຫຼັກ ແລະ ໄລຍະເຍື້ອງແກນຂວາງເປັນພິກເຊລ. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | ການຈັດການການຊົນ ແລະ ການຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll ແລະ resize. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດ fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກພາຍນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` render ຢູ່ກັບທີ່. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື config. |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | ສົ່ງອອກທຸກຄັ້ງທີ່ປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. slot ເລີ່ມຕົ້ນໄດ້ຮັບ `{ open }`. |

Root ບໍ່ render element ໃດໆ. ມັນຖືສະຖານະ ແລະ ແບ່ງປັນໃຫ້ສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນ.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | ແທັກທີ່ຈະ render. ໃຊ້ອົງປະກອບທີ່ໂຟກັສໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຕັ້ງຄ່າ `tabindex="0"`; ການຄລິກຂວາ, ປຸ່ມ Context Menu ແລະ Shift+F10 ຈະເປີດເມນູ. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | ແທັກທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content ພ້ອມ `role="menu"`. ປຸ່ມລູກສອນ, Home, End ແລະ typeahead ຍ້າຍໂຟກັສ; ເມນູບໍ່ໄດ້ກັກໂຟກັສ. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | ຖືກຂ້າມໂດຍການນຳທາງດ້ວຍແປ້ນພິມ ແລະ ບໍ່ເຄີຍຖືກເປີດໃຊ້ງານ. |
| `closeOnSelect` | `boolean` | `true` | ຕັ້ງ `false` ເພື່ອເປີດເມນູຄ້າງໄວ້ຫຼັງຈາກເລືອກ. |
| `as` | `string \| Component` | `"div"` | ແທັກທີ່ຈະ render. |
| `@select` | `(event: MouseEvent) => void` | — | ເອີ້ນເມື່ອຄລິກ ຫຼື ເປີດໃຊ້ງານດ້ວຍແປ້ນພິມ. ລາຍການຈະ render `role="menuitem"`, `aria-disabled` ແລະ `data-disabled`; ແອັດທຣິບິວອື່ນໆຈະຖືກສົ່ງຕໍ່. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` ແລະ `ContextMenuShortcut` ເປັນສ່ວນປະກອບໂຄງສ້າງ. Submenus, checkbox items ແລະ radio items ບໍ່ໄດ້ຢູ່ໃນແພັກເກັດນີ້; ໃຫ້ໃຊ້ React ສຳລັບສິ່ງເຫຼົ່ານັ້ນ.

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

`ContextMenu` ຮັບຕົວເລືອກ `animation` ດຽວກັນກັບ Popover: ສົ່ງ `true` ຫຼື config ເຊັ່ນ `{ duration: 160 }`. ເບິ່ງ [ຕົວເລືອກ Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md#popover).

### `as`

ທຸກສ່ວນຈະ render ແທັກເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ໂຟກັສໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ id, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

## Composables

ຄອມໂພເນັນຖືກສ້າງຂຶ້ນເທິງ composables ເຫຼົ່ານີ້. ໃຊ້ພວກມັນໂດຍກົງເມື່ອທ່ານຕ້ອງການ markup ຂອງຕົນເອງ.

| Export | Purpose |
| --- | --- |
| `usePopover(options)` / `useTooltip(options)` / `useDialog(options)` / `useContextMenu(options)` | Controller composables ເທິງ template refs. |
| `useOverlayComponent(kind, options)` | ຮູບແບບທົ່ວໄປຂອງສີ່ composables ຂ້າງເທິງ. |
| `usePositioner(options)` | Reactive positioner ທີ່ສົ່ງຄືນຜົນລັບ `shallowRef`. |
| `useLayer(options)` | ລົງທະບຽນຊັ້ນຂະນະ mounted; ຊັ້ນຊ້ອນກັນຜ່ານ `parent`. |
| `useOverlay(options)` | ສະຖານະເປີດແບບບໍ່ຄວບຄຸມທີ່ປະກອບຈາກ `usePositioner` ແລະ `useLayer`. |
| `useEscapeKey(handler, options?)` | ຕົວຟັງ Escape ພ້ອມ `enabled` ແລະ `target`. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Focus primitives ທີ່ re-export ຈາກ core. |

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

ທຸກຕົວເລືອກຮັບ `ref` ຫຼື getter (`MaybeRefOrGetter`) ຍົກເວັ້ນ callbacks. ຄ່າທີ່ສົ່ງຄືນມີ `isOpen` (`Ref<boolean>`), `controller`, `contentId`, `open()`, `close()`, `toggle()`, `setOpen()`, `update()` ແລະ `dispose()`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | ອົງປະກອບທີ່ຍຶດ ແລະ ເອີ້ນໃຊ້ overlay. |
| `content` | `HTMLElement` | **required** | ອົງປະກອບລອຍທີ່ທ່ານເປັນເຈົ້າຂອງ. ຕົວຄວບຄຸມຈະສະຫຼັບ `hidden` ແລະ `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | ອົງປະກອບ backdrop ຂອງ Dialog. |
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ; ສະທ້ອນສະຖານະພາຍນອກດ້ວຍ `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ triggers. |
| `onOpenChange` | `(open, reason) => void` | — | ຖືກເອີ້ນໃນທຸກການປ່ຽນແປງຈາກຜູ້ໃຊ້ ຫຼື ໂປຣແກຣມ. |
| `onSelect` | `(item, event) => void` | — | ສະເພາະ ContextMenu: ລາຍການໜຶ່ງຖືກເປີດໃຊ້ງານ. |
| `portal` | `Element \| null` | — | ຍ້າຍ content (ແລະ backdrop) ມາທີ່ນີ້ຂະນະເປີດ. |
| `stack` | `LayerStack` | per-document | ໃຊ້ layer stack ທີ່ລະບຸຊັດເຈນຮ່ວມກັນ. |
| `parentLayer` | `LayerStackHandle \| null` | — | ຊັ້ນພໍ່ສຳລັບ overlays ທີ່ຊ້ອນກັນ. |
| `boundaries` | `(Element \| null)[]` | — | ອົງປະກອບເພີ່ມເຕີມທີ່ນັບວ່າຢູ່ດ້ານໃນ. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip ຄ່າເລີ່ມຕົ້ນແມ່ນ `top`. Dialog ບໍ່ໄດ້ຖືກຍຶດຕິດ. |
| `offset` | `number` | `0` | ຊ່ອງຫວ່າງແກນຫຼັກເປັນພິກເຊລ. |
| `alignOffset` | `number` | `0` | ໄລຍະເຍື້ອງແກນຂວາງເປັນພິກເຊລ. |
| `flip` | `boolean` | `true` | ປີ້ນໄປດ້ານກົງກັນຂ້າມເມື່ອບໍ່ມີພື້ນທີ່. |
| `shift` | `boolean` | `true` | ເລື່ອນໄປຕາມແກນຂວາງເພື່ອໃຫ້ເບິ່ງເຫັນໄດ້. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດ fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | ຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll, resize ແລະ layout ປ່ຽນແປງ. |
| `arrow` | `{ element, size?, padding? } \| null` | — | ສະເພາະ Popover ແລະ Tooltip; ທ່ານເປັນເຈົ້າຂອງອົງປະກອບລູກສອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື config. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` | `boolean` | `true` | ປິດເມື່ອກົດ Escape (ສະເພາະຊັ້ນເທິງສຸດ). |
| `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດຫຼັກພາຍນອກ. |
| `modal` | `boolean` | `true` | ສະເພາະ Dialog: ພື້ນຫຼັງ inert, ການກັກໂຟກັສ, ການລັອກ scroll. |
| `lockScroll` | `boolean` | `true` | ສະເພາະ Dialog, ຂະນະທີ່ເປັນ `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog ປະຕິບັດຕາມ `modal`; Popover ຄ່າເລີ່ມຕົ້ນແມ່ນ `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: container ເມື່ອເປັນ modal. ContextMenu: ລາຍການທຳອິດ. Popover: ບໍ່ມີ. |
| `finalFocus` | `Element \| null` | — | ບ່ອນທີ່ໂຟກັສກັບຄືນເມື່ອປິດ; ຄ່າເລີ່ມຕົ້ນແມ່ນ trigger. |
| `restoreFocus` | `boolean` | `true` | ກູ້ຄືນໂຟກັສເມື່ອປິດ. |
| `delay` | `number` | `500` | ສະເພາະ Tooltip: ຄວາມຊັກຊ້າໃນການເປີດເປັນມິນລິວິນາທີ. |
| `closeDelay` | `number` | `100` | ສະເພາະ Tooltip: ຄວາມຊັກຊ້າໃນການປິດເປັນມິນລິວິນາທີ. |
| `hoverableContent` | `boolean` | `true` | ສະເພາະ Tooltip: ເປີດຄ້າງໄວ້ຂະນະທີ່ຕົວຊີ້ຢູ່ເທິງ content. |
| `labelledBy` / `describedBy` | `string` | — | ສະເພາະ Dialog: id ສຳລັບ `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover ແລະ Dialog: ສະຫຼັບເມື່ອຄລິກ trigger. |
| `...` | — | — | ບໍ່ມີແອັດທຣິບິວອື່ນຖືກສົ່ງຕໍ່; ຕັ້ງຄ່າພວກມັນໃສ່ອົງປະກອບຂອງທ່ານເອງ. |

## Lifecycle

- ບໍ່ມີການເຮັດວຽກກັບ DOM ລະຫວ່າງ render ຫຼື SSR setup; ຕົວຄວບຄຸມຖືກສ້າງໃນ `onMounted`.
- ແຕ່ລະ composable ຈະຖືກຍົກເລີກໃນ `onScopeDispose`; ນອກ scope ໃຫ້ເອີ້ນ `dispose()` ທີ່ສົ່ງຄືນ.
- `dispose()` ເປັນ idempotent, ດັ່ງນັ້ນການເອີ້ນຄັ້ງທີສອງ ຫຼື ການ remount ຈະບໍ່ເຮັດຫຍັງເພີ່ມເຕີມ.
- Overlays ທີ່ຊ້ອນກັນຈະໃຊ້ layer stack ທີ່ນັບການອ້າງອີງອັນດຽວກັນຕໍ່ໜຶ່ງເອກະສານ, ດັ່ງນັ້ນ Escape ຈະປິດອັນເທິງສຸດກ່ອນ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ຫຼື `"closed"`. |
| `data-open` / `data-closed` | Content | ແຟລັກການມີຢູ່ສຳລັບ CSS selectors. |
| `data-side` / `data-align` / `data-placement` | Content | ຕຳແໜ່ງທີ່ແກ້ໄຂແລ້ວຫຼັງຈາກ flip ແລະ shift. |
| `data-animating` | Content | `"enter"` ຫຼື `"exit"` ຂະນະທີ່ແອນິເມຊັນກຳລັງຫຼິ້ນ. |
| `--overlay-transform-origin` | Content | ຈຸດກຳເນີດຂອບຕົວຍຶດສຳລັບແອນິເມຊັນແບບ class. |
| `--overlay-arrow-*` | Panel or ancestor | ສີພື້ນຫຼັງລູກສອນ, ຄວາມໜາຂອບ ແລະ ສີຂອບ. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Nuxt

ການ import ແພັກເກັດຢູ່ເທິງເຊີບເວີແມ່ນປອດໄພ, ແລະ ເນື້ອຫາ overlay ຈະສາມາດໂຕ້ຕອບໄດ້ຫຼັງຈາກ mount ເທົ່ານັ້ນ. ຫໍ່ຄອມໂພເນັນທີ່ສ້າງຕົວຄວບຄຸມດ້ວຍຕົນເອງໄວ້ໃນ `<ClientOnly>`.

## Agent Skill

ເພີ່ມ [Overlay Vue skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) ໃສ່ໄດເຣັກທໍຣີ skills ຂອງ agent ຂອງທ່ານ ເພື່ອໃຫ້ມັນປະຕິບັດຕາມກົດລະບຽບຂອງຄອມໂພເນັນ, ສະໄຕລ໌ ແລະ ການເຂົ້າເຖິງສຳລັບແພັກເກັດນີ້.

## License

MIT © Zealakit
