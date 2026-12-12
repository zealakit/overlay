# @zealakit/overlay-svelte

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

ຄອມໂພເນັນ Popover, Tooltip, Dialog ແລະ ContextMenu ແບບ headless ສຳລັບ Svelte 5.20 ຂຶ້ນໄປ. ໃຫ້ compound components, ການຈັດຕຳແໜ່ງ, ການປິດຕາມຊັ້ນ, ການຈັດການ focus ພ້ອມດ້ວຍ controller ແລະ action ລະດັບຕ່ຳ. ທ່ານເປັນຜູ້ກຳນົດຮູບແບບການສະແດງຜົນເອງ.

ຕົກແຕ່ງແຕ່ລະສ່ວນດ້ວຍ `class`, `style` ແລະ `data-*` hooks ດ້ານລຸ່ມ. ເນື້ອຫາຈະຢູ່ໃນ DOM ໃນຮູບແບບ `hidden` ເມື່ອປິດ ແລະ controller ເປັນຜູ້ຄວບຄຸມ `hidden`, ສະນັ້ນຢ່າ bind ມັນດ້ວຍຕົວເອງ; ເມື່ອໃຊ້ `animation`, ເນື້ອຫາຈະຍັງສະແດງຢູ່ຈົນກວ່າການອອກຈະສິ້ນສຸດ.

> **Note**
> Overlay ເປັນຊຸດ headless primitives ທີ່ເນັ້ນສະເພາະ Popover, Tooltip, Dialog ແລະ ContextMenu. ມັນບໍ່ໄດ້ມາພ້ອມ CSS ແລະ ບໍ່ render markup ທີ່ມີ style, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມໜ້າຕາໄດ້ຢ່າງເຕັມທີ່. Select, Combobox, DatePicker, DropdownMenu, Menubar ແລະ command palette ຍັງບໍ່ໄດ້ພັດທະນາ.
>
> Overlay ບໍ່ແມ່ນສິ່ງທີ່ມາແທນ UI library ຫຼື design system ເຕັມຮູບແບບ. ໃຫ້ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ overlay primitives ທີ່ເຂົ້າເຖິງໄດ້ໂດຍບໍ່ຕ້ອງນຳເອົາຊຸດໃຫຍ່ມາໃຊ້, ຫຼື ເມື່ອ overlays ຂອງ library ປັດຈຸບັນປັບ style ໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

Peer dependencies: `svelte` `^5.20.0` (ແອັບ Svelte ມີໃຫ້ຢູ່ແລ້ວ), ພ້ອມກັບ `@zealakit/overlay` ແລະ `@zealakit/ui-engine`. ຮອງຮັບ Svelte 5 ເທົ່ານັ້ນ; ESM ເທົ່ານັ້ນ. ຄອມໂພເນັນ, controller ແລະ action ໃຊ້ຈຸດເຂົ້າດຽວກັນຄື `@zealakit/overlay-svelte`. ຄອມໂພເນັນຖືກສົ່ງອອກເປັນໄຟລ໌ `.svelte`, ສະນັ້ນໃຫ້ໃຊ້ Vite ກັບ `@sveltejs/vite-plugin-svelte` (SvelteKit ມີມາໃຫ້ແລ້ວ).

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `bind:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | ດ້ານ ພ້ອມ `-start` ຫຼື `-end` ຕາມຕ້ອງການ. |
| `offset` / `alignOffset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກ ແລະ ຄ່າເຍື້ອງແກນຂວາງເປັນພິກເຊວ. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | ການຈັດການການຊົນ ແລະ ຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll ແລະ resize. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກຢູ່ດ້ານນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປຫາ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` ຈະ render ຢູ່ກັບບ່ອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າ. |
| `arrow` | `boolean` | `false` | ຈັດຕຳແໜ່ງສ່ວນລູກສອນ. ໃຫ້ render ຄອມໂພເນັນລູກສອນພາຍໃນ content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | ຄວາມຍາວຂອບລູກສອນ ແລະ ໄລຍະຫ່າງຈາກຂອບ popup ເປັນພິກເຊວ. |
| `trapFocus` | `boolean` | `false` | ກັກ focus ໄວ້ໃນຂະນະທີ່ຊັ້ນນີ້ຢູ່ເທິງສຸດ. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | ຈຸດທີ່ focus ຈະໄປຢູ່ເມື່ອເປີດ; ຄ່າເລີ່ມຕົ້ນຄືບໍ່ມີ. |
| `restoreFocus` | `boolean` | `true` | ສົ່ງ focus ກັບຄືນຫາ trigger ເມື່ອປິດຈາກດ້ານໃນ. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | ຖືກເອີ້ນທຸກຄັ້ງທີ່ມີການປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. children snippet ຈະໄດ້ຮັບ `{ open }`; ບໍ່ມີ props ອື່ນຖືກສົ່ງຕໍ່. |

> ພາຍໃນ Dialog ແບບ modal, Popover ຫຼື Tooltip ຈະ portal ເຂົ້າໄປໃນ content ຂອງ Dialog ແທນທີ່ຈະເປັນ `document.body`, ເພື່ອໃຫ້ການກັກ focus ຂອງ Dialog ລວມເອົາມັນໄວ້ນຳ. ຈາກນັ້ນ style ແລະ `overflow` ຂອງ Dialog ຈະມີຜົນກັບມັນ. ເປົ້າໝາຍທີ່ລະບຸຢ່າງຊັດເຈນ, ຫຼື ການປິດ portal, ຈະຖືກປະຕິບັດຕາມ.

Root ບໍ່ render ອົງປະກອບໃດໆ. ມັນເປັນຜູ້ຖື state ແລະ ແບ່ງປັນໃຫ້ກັບສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໃດໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນອອກມາ.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Tag ທີ່ຈະ render. ໃຫ້ໃຊ້ອົງປະກອບທີ່ focus ໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຕັ້ງຄ່າ `type="button"`, `aria-expanded`, ແລະ ຂະນະເປີດຈະຕັ້ງ `aria-controls`. |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Tag ທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content. ບໍ່ມີການເພີ່ມ `role` ຫຼື focus trap; `PopoverTitle` ແລະ `PopoverDescription` ຈະເຊື່ອມຕໍ່ `aria-labelledby` ແລະ `aria-describedby`. |

`PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `PopoverClose` ແລະ `PopoverArrow` ຮັບ `as` ແລະ ສົ່ງຕໍ່ attributes ທີ່ເຫຼືອ. `PopoverClose` ໃຊ້ປິດ popover.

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
| `enabled` | `boolean` | `true` with a config | ຕັ້ງເປັນ `false` ເພື່ອປິດ animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` ຈະຂະຫຍາຍອອກຈາກຂອບຕົວຍຶດ; `custom` ຈະຖືກອະນຸມານເມື່ອມີການກຳນົດ `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | ທິດທາງການເຄື່ອນທີ່; `auto` ຈະຕາມ placement ທີ່ຖືກກຳນົດແລ້ວ. |
| `duration` | `number` | `160` | ມິນລິວິນາທີ. |
| `delay` | `number` | `0` | ມິນລິວິນາທີ. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດກໍໄດ້. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS classes ຫຼື Web Animations keyframes (array ຫຼື function). |
| `...` | — | — | ສົ່ງ `true` ສຳລັບຄ່າເລີ່ມຕົ້ນ. ການອອກຈະຫຼິ້ນການເຂົ້າແບບປີ້ນກັບ; reduced motion ຈະຮັກສາໄວ້ພຽງແຕ່ opacity. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

ທຸກສ່ວນຈະ render tag ເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດການໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ focus ໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ ids, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `bind:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | ດ້ານ ພ້ອມ `-start` ຫຼື `-end` ຕາມຕ້ອງການ. |
| `offset` / `alignOffset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກ ແລະ ຄ່າເຍື້ອງແກນຂວາງເປັນພິກເຊວ. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | ການຈັດການການຊົນ ແລະ ຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll ແລະ resize. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກຢູ່ດ້ານນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປຫາ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` ຈະ render ຢູ່ກັບບ່ອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າ. |
| `arrow` | `boolean` | `false` | ຈັດຕຳແໜ່ງສ່ວນລູກສອນ. ໃຫ້ render ຄອມໂພເນັນລູກສອນພາຍໃນ content. |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | ຄວາມຍາວຂອບລູກສອນ ແລະ ໄລຍະຫ່າງຈາກຂອບ popup ເປັນພິກເຊວ. |
| `delay` | `number` | `500` | ຄວາມໜ່ວງເວລາການເປີດເມື່ອ hover ເປັນມິນລິວິນາທີ. |
| `closeDelay` | `number` | `100` | ຄວາມໜ່ວງເວລາກ່ອນປິດຫຼັງຈາກຕົວຊີ້ ຫຼື focus ອອກໄປ. |
| `hoverableContent` | `boolean` | `true` | ເປີດຄ້າງໄວ້ໃນຂະນະທີ່ຕົວຊີ້ຢູ່ເທິງ content. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | ຖືກເອີ້ນທຸກຄັ້ງທີ່ມີການປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. children snippet ຈະໄດ້ຮັບ `{ open }`; ບໍ່ມີ props ອື່ນຖືກສົ່ງຕໍ່. |

Root ບໍ່ render ອົງປະກອບໃດໆ. ມັນເປັນຜູ້ຖື state ແລະ ແບ່ງປັນໃຫ້ກັບສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໃດໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນອອກມາ.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Tag ທີ່ຈະ render. ໃຫ້ໃຊ້ອົງປະກອບທີ່ focus ໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຂະນະເປີດຈະໄດ້ຮັບ `aria-describedby`; ການຄລິກຈະປິດແຕ່ບໍ່ເຄີຍເປີດ. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Tag ທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content ທີ່ມີ `role="tooltip"`. ເນື້ອຫາບໍ່ສາມາດ focus ໄດ້. |

ການ hover ຈະເປີດຫຼັງຈາກ `delay`, focus ຈະເປີດທັນທີ, ແລະ Escape ຫຼື ການກົດດ້ານນອກຈະປິດ. ການ hover ດ້ວຍການສຳຜັດຈະຖືກລະເວັ້ນ. `TooltipArrow` ຮັບ `as` ແລະ ສົ່ງຕໍ່ attributes ທີ່ເຫຼືອ.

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

`Tooltip` ຮັບຕົວເລືອກ `animation` ແບບດຽວກັນກັບ Popover: ສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າເຊັ່ນ `{ duration: 160 }`. ເບິ່ງ [ຕົວເລືອກ Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md#popover).

### `as`

ທຸກສ່ວນຈະ render tag ເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດການໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ focus ໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ ids, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `bind:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | — | Dialogs ບໍ່ໄດ້ຖືກຍຶດຕິດກັບຈຸດອ້າງອີງ. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກຢູ່ດ້ານນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປຫາ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` ຈະ render ຢູ່ກັບບ່ອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າ. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, ການກັກ focus, ພື້ນຫຼັງ inert, ການລັອກ scroll. |
| `lockScroll` | `boolean` | `modal` | ລັອກການ scroll ຂອງເອກະສານຂະນະທີ່ເປີດຢູ່. |
| `trapFocus` | `boolean` | `modal` | ກັກ focus ໄວ້ໃນຂະນະທີ່ຊັ້ນນີ້ຢູ່ເທິງສຸດ. |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | `"container"` ເມື່ອເປັນ modal | ຈຸດທີ່ focus ຈະໄປຢູ່ເມື່ອເປີດ; `null` ຈະຮັກສາ focus ໄວ້ບ່ອນເກົ່າ. |
| `restoreFocus` | `boolean` | `true` | ຄືນຄ່າ focus ເມື່ອປິດ. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | ຖືກເອີ້ນທຸກຄັ້ງທີ່ມີການປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. children snippet ຈະໄດ້ຮັບ `{ open }`; ບໍ່ມີ props ອື່ນຖືກສົ່ງຕໍ່. |

Root ບໍ່ render ອົງປະກອບໃດໆ. ມັນເປັນຜູ້ຖື state ແລະ ແບ່ງປັນໃຫ້ກັບສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໃດໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນອອກມາ.

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | Tag ທີ່ຈະ render. ໃຫ້ໃຊ້ອົງປະກອບທີ່ focus ໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຕັ້ງຄ່າ `aria-haspopup="dialog"`, `aria-expanded` ແລະ `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Tag ທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content ທີ່ມີ `role="dialog"`. ເພີ່ມ `DialogTitle` ຫຼື `aria-label` ເພື່ອໃຫ້ມີຊື່ທີ່ເຂົ້າເຖິງໄດ້. |

`DialogBackdrop` ຫໍ່ viewport ແລະ content, ດັ່ງນັ້ນ backdrop, viewport ແລະ content ຈຶ່ງ portal ແລະ ສະຫຼັບການສະແດງຜົນເປັນໜ່ວຍດຽວກັນ. `DialogHeader` ແລະ `DialogFooter` ເປັນຕົວຫໍ່ຈັດວາງ; `DialogTitle` ແລະ `DialogDescription` ເຊື່ອມຕໍ່ `aria-labelledby` ແລະ `aria-describedby`; `DialogClose` ໃຊ້ປິດ dialog. ທັງໝົດຮັບ `as`.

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

`Dialog` ຮັບຕົວເລືອກ `animation` ແບບດຽວກັນກັບ Popover: ສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າເຊັ່ນ `{ duration: 160 }`. ເບິ່ງ [ຕົວເລືອກ Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md#popover).

### `as`

ທຸກສ່ວນຈະ render tag ເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດການໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ focus ໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ ids, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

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
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ. ໃຊ້ `bind:open`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | ດ້ານ ພ້ອມ `-start` ຫຼື `-end` ຕາມຕ້ອງການ. |
| `offset` / `alignOffset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກ ແລະ ຄ່າເຍື້ອງແກນຂວາງເປັນພິກເຊວ. |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | ການຈັດການການຊົນ ແລະ ຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll ແລະ resize. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດ Escape ຫຼື ກົດຫຼັກຢູ່ດ້ານນອກ. |
| `portal` | `boolean \| HTMLElement` | `true` | `true` ຈະ portal ໄປຫາ `document.body`, ການສົ່ງ element ຈະເລືອກ container, `false` ຈະ render ຢູ່ກັບບ່ອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າ. |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | ຖືກເອີ້ນທຸກຄັ້ງທີ່ມີການປ່ຽນແປງ; `reason` ແມ່ນ `trigger`, `escape-key`, `outside-press`, `reference-press`, `select`, ຫຼື `programmatic`. children snippet ຈະໄດ້ຮັບ `{ open }`; ບໍ່ມີ props ອື່ນຖືກສົ່ງຕໍ່. |

Root ບໍ່ render ອົງປະກອບໃດໆ. ມັນເປັນຜູ້ຖື state ແລະ ແບ່ງປັນໃຫ້ກັບສ່ວນຕ່າງໆຂອງມັນ, ດັ່ງນັ້ນການໃຊ້ສ່ວນໃດໜຶ່ງນອກ root ຈະໂຍນຂໍ້ຜິດພາດທີ່ຊັດເຈນອອກມາ.

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Tag ທີ່ຈະ render. ໃຫ້ໃຊ້ອົງປະກອບທີ່ focus ໄດ້. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງອົງປະກອບ. ຕັ້ງຄ່າ `tabindex="0"`; ການຄລິກຂວາ, ປຸ່ມ Context Menu ແລະ Shift+F10 ຈະເປີດເມນູ. |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | Tag ທີ່ຈະ render. |
| `...attrs` | `HTMLAttributes` | — | ສົ່ງຕໍ່ໄປຍັງ `div` ຂອງ content ທີ່ມີ `role="menu"`. ປຸ່ມລູກສອນ, Home, End ແລະ ການພິມເພື່ອຄົ້ນຫາຈະຍ້າຍ focus; ເມນູບໍ່ໄດ້ກັກ focus. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | ຖືກຂ້າມໂດຍການນຳທາງດ້ວຍແປ້ນພິມ ແລະ ບໍ່ຖືກເປີດໃຊ້ງານເລີຍ. |
| `closeOnSelect` | `boolean` | `true` | ຕັ້ງເປັນ `false` ເພື່ອໃຫ້ເມນູເປີດຄ້າງໄວ້ຫຼັງຈາກເລືອກ. |
| `as` | `string` | `"div"` | Tag ທີ່ຈະ render. |
| `onselect` | `(event: MouseEvent) => void` | — | ຖືກເອີ້ນເມື່ອຄລິກ ຫຼື ເປີດໃຊ້ງານດ້ວຍແປ້ນພິມ. ລາຍການຈະ render `role="menuitem"`, `aria-disabled` ແລະ `data-disabled`; attributes ອື່ນໆຈະຖືກສົ່ງຕໍ່. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` ແລະ `ContextMenuShortcut` ແມ່ນສ່ວນປະກອບໂຄງສ້າງ. Submenus, ລາຍການ checkbox ແລະ ລາຍການ radio ບໍ່ແມ່ນສ່ວນໜຶ່ງຂອງແພັກເກັດນີ້; ໃຫ້ໃຊ້ React ສຳລັບພວກມັນ.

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

`ContextMenu` ຮັບຕົວເລືອກ `animation` ແບບດຽວກັນກັບ Popover: ສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າເຊັ່ນ `{ duration: 160 }`. ເບິ່ງ [ຕົວເລືອກ Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md#popover).

### `as`

ທຸກສ່ວນຈະ render tag ເລີ່ມຕົ້ນທີ່ເໝາະສົມ. ສົ່ງ `as` ເພື່ອປ່ຽນມັນ, ຕົວຢ່າງ `as="span"` ເພື່ອຫໍ່ປຸ່ມທີ່ຖືກປິດການໃຊ້ງານໄວ້ໃນອົງປະກອບທີ່ focus ໄດ້. ສ່ວນນັ້ນຍັງຄົງຮັກສາ ids, ARIA attributes ແລະ refs ຂອງມັນໄວ້.

## Controllers and actions

ຄອມໂພເນັນຖືກສ້າງຂຶ້ນເທິງ APIs ລະດັບຕ່ຳເຫຼົ່ານີ້. ໃຊ້ພວກມັນໂດຍກົງເມື່ອທ່ານຕ້ອງການ markup ຂອງຕົນເອງ.

| Export | Purpose |
| --- | --- |
| `createPopover(options)` / `createTooltip(options)` / `createDialog(options)` / `createContextMenu(options)` | Controllers ເທິງ overlay controller ທີ່ໃຊ້ຮ່ວມກັນ. |
| `createPositioner(options)` | Readable store ຂອງຕຳແໜ່ງຫຼ້າສຸດ ພ້ອມດ້ວຍ `update`, `setOptions`, `dispose`. |
| `createLayer(options)` | Readable store `{ id, isTopmost, handle }`. |
| `use:floating` | ຈັດຕຳແໜ່ງ node ທຽບກັບ `reference`. |
| `use:layer` | ລົງທະບຽນ node ໃນ layer stack. |
| `use:overlay` | ການປະສົມການເປີດ/ປິດຂອງ `floating` ແລະ `layer`. |
| `use:outsideInteraction` / `use:escapeKey` / `use:portal` | Actions ແຍກຕ່າງຫາກສຳລັບການກົດດ້ານນອກ, Escape ແລະ portal. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Focus primitives ທີ່ຖືກສົ່ງອອກຄືນຈາກ core. |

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
| `trigger` | `HTMLElement` | **required** | ອົງປະກອບທີ່ຍຶດຕິດ ແລະ ເອີ້ນ overlay. |
| `content` | `HTMLElement` | **required** | ອົງປະກອບລອຍທີ່ທ່ານເປັນເຈົ້າຂອງ. Controller ຈະສະຫຼັບ `hidden` ແລະ `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | ອົງປະກອບ backdrop ຂອງ Dialog. |
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ; ສະທ້ອນ state ພາຍນອກດ້ວຍ `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ triggers. |
| `onOpenChange` | `(open, reason) => void` | — | ຖືກເອີ້ນທຸກຄັ້ງທີ່ມີການປ່ຽນແປງຈາກຜູ້ໃຊ້ ຫຼື ໂປຣແກຣມ. |
| `onSelect` | `(item, event) => void` | — | ContextMenu ເທົ່ານັ້ນ: ລາຍການໜຶ່ງຖືກເປີດໃຊ້ງານ. |
| `portal` | `Element \| null` | — | ຍ້າຍ content (ແລະ backdrop) ມາທີ່ນີ້ຂະນະເປີດ. |
| `stack` | `LayerStack` | per-document | ໃຊ້ layer stack ທີ່ລະບຸຊັດເຈນຮ່ວມກັນ. |
| `parentLayer` | `LayerStackHandle \| null` | — | ຊັ້ນແມ່ສຳລັບ overlays ທີ່ຊ້ອນກັນ. |
| `boundaries` | `(Element \| null)[]` | — | ອົງປະກອບເພີ່ມເຕີມທີ່ນັບວ່າຢູ່ດ້ານໃນ. |
| `placement` | `Placement` | `"bottom-start"` | ຄ່າເລີ່ມຕົ້ນຂອງ Tooltip ແມ່ນ `top`. Dialog ບໍ່ໄດ້ຖືກຍຶດຕິດ. |
| `offset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກເປັນພິກເຊວ. |
| `alignOffset` | `number` | `0` | ຄ່າເຍື້ອງແກນຂວາງເປັນພິກເຊວ. |
| `flip` | `boolean` | `true` | ປີ້ນໄປດ້ານກົງກັນຂ້າມເມື່ອບໍ່ມີພື້ນທີ່. |
| `shift` | `boolean` | `true` | ເລື່ອນຕາມແກນຂວາງເພື່ອໃຫ້ຍັງເບິ່ງເຫັນໄດ້. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | ຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll, resize ແລະ ການປ່ຽນແປງ layout. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover ແລະ Tooltip ເທົ່ານັ້ນ; ທ່ານເປັນເຈົ້າຂອງອົງປະກອບລູກສອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ຍົກເວັ້ນຈະສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າ. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` | `boolean` | `true` | ປິດເມື່ອກົດ Escape (ສະເພາະຊັ້ນເທິງສຸດ). |
| `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດຫຼັກຢູ່ດ້ານນອກ. |
| `modal` | `boolean` | `true` | Dialog ເທົ່ານັ້ນ: ພື້ນຫຼັງ inert, ການກັກ focus, ການລັອກ scroll. |
| `lockScroll` | `boolean` | `true` | Dialog ເທົ່ານັ້ນ, ຂະນະທີ່ເປັນ `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog ປະຕິບັດຕາມ `modal`; ຄ່າເລີ່ມຕົ້ນຂອງ Popover ແມ່ນ `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: container ເມື່ອເປັນ modal. ContextMenu: ລາຍການທຳອິດ. Popover: ບໍ່ມີ. |
| `finalFocus` | `Element \| null` | — | ຈຸດທີ່ focus ກັບຄືນເມື່ອປິດ; ຄ່າເລີ່ມຕົ້ນຄື trigger. |
| `restoreFocus` | `boolean` | `true` | ຄືນຄ່າ focus ເມື່ອປິດ. |
| `delay` | `number` | `500` | Tooltip ເທົ່ານັ້ນ: ຄວາມໜ່ວງເວລາການເປີດເປັນມິນລິວິນາທີ. |
| `closeDelay` | `number` | `100` | Tooltip ເທົ່ານັ້ນ: ຄວາມໜ່ວງເວລາການປິດເປັນມິນລິວິນາທີ. |
| `hoverableContent` | `boolean` | `true` | Tooltip ເທົ່ານັ້ນ: ເປີດຄ້າງໄວ້ໃນຂະນະທີ່ຕົວຊີ້ຢູ່ເທິງ content. |
| `labelledBy` / `describedBy` | `string` | — | Dialog ເທົ່ານັ້ນ: ids ສຳລັບ `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover ແລະ Dialog: ສະຫຼັບເມື່ອຄລິກທີ່ trigger. |
| `...` | — | — | ບໍ່ມີ attributes ອື່ນຖືກສົ່ງຕໍ່; ໃຫ້ຕັ້ງຄ່າໃສ່ອົງປະກອບຂອງທ່ານເອງ. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | ການສະແດງຜົນປັດຈຸບັນ (ອ່ານຢ່າງດຽວ). |
| `contentId` | `string` | — | Id ທີ່ກຳນົດໃຫ້ອົງປະກອບ content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | ປ່ຽນການສະແດງຜົນ ແລະ ເອີ້ນ `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: ເປີດທີ່ `{ x, y }`; `null` ຈະຍຶດຕິດກັບ trigger. |
| `setOpen(open)` | `void` | — | ສະທ້ອນ state ທີ່ຖືກຄວບຄຸມໂດຍບໍ່ເອີ້ນ `onOpenChange`. |
| `setOptions(patch)` | `void` | — | ອັບເດດຕົວເລືອກຫຼັງຈາກສ້າງ. |
| `update()` | `Promise<PositionerResult \| null>` | — | ວັດແທກໃໝ່; ຈະ resolve ເປັນ `null` ຂະນະປິດ. |
| `subscribe(listener)` | `() => void` | — | ຖືກເອີ້ນທັນທີ ແລະ ທຸກຄັ້ງທີ່ມີການປ່ຽນແປງດ້ວຍ `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotent; ລຶບ listeners ແລະ ຄືນຄ່າ attributes. |

## Lifecycle

- ຄອມໂພເນັນຈະສ້າງ controller ຂອງຕົນຫຼັງຈາກ mount ແລະ ທຳລາຍມັນພ້ອມກັບຄອມໂພເນັນ; ບໍ່ມີຫຍັງເຮັດວຽກລະຫວ່າງ SSR.
- ສ້າງ controller ດ້ວຍຕົນເອງໃນ `onMount` ແລະ ເອີ້ນ `destroy()` ໃນ `onDestroy`. ມັນເປັນ idempotent, ດັ່ງນັ້ນການເອີ້ນຊ້ຳ ຫຼື ການເລີ່ມຕົ້ນສອງຄັ້ງຈະບໍ່ເຮັດຫຍັງ.
- Actions ຈະເຮັດວຽກໃນບຣາວເຊີເທົ່ານັ້ນ ແລະ ລ້າງຄ່າເມື່ອ node ຖືກທຳລາຍ.
- ຊັ້ນຕ່າງໆໃຊ້ stack ທີ່ນັບການອ້າງອີງອັນດຽວຕໍ່ໜຶ່ງເອກະສານ.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ຫຼື `"closed"`. |
| `data-open` / `data-closed` | Content | ທຸງບອກການມີຢູ່ສຳລັບ CSS selectors. |
| `data-side` / `data-align` / `data-placement` | Content | Placement ທີ່ຖືກກຳນົດແລ້ວຫຼັງຈາກ flip ແລະ shift. |
| `data-animating` | Content | `"enter"` ຫຼື `"exit"` ຂະນະທີ່ animation ກຳລັງເຮັດວຽກ. |
| `--overlay-transform-origin` | Content | ຈຸດກຳເນີດຂອບຕົວຍຶດສຳລັບ animation ທີ່ອີງໃສ່ class. |
| `--overlay-arrow-*` | Panel ຫຼື ancestor | ສີພື້ນຫຼັງ, ຄວາມໜາຂອບ ແລະ ສີຂອບຂອງລູກສອນ. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## SvelteKit

ບໍ່ມີ entry ສະເພາະສຳລັບ SvelteKit. ການນຳເຂົ້າແພັກເກັດແມ່ນປອດໄພໃນ server, ແລະ ຄອມໂພເນັນຈະ render markup ຂອງຕົນລະຫວ່າງ SSR ໂດຍທີ່ content ຢູ່ໃນສະຖານະ `hidden`.

## Agent Skill

ເພີ່ມ [Overlay Svelte skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) ໃສ່ໄດເຣັກທໍຣີ skills ຂອງ agent ຂອງທ່ານ ເພື່ອໃຫ້ມັນປະຕິບັດຕາມກົດລະບຽບຂອງຄອມໂພເນັນ, ການຕົກແຕ່ງ ແລະ ການເຂົ້າເຖິງສຳລັບແພັກເກັດນີ້.

## License

MIT © Zealakit
