# @zealakit/overlay-react

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Popover, Tooltip, Dialog ແລະ ContextMenu ແບບ headless ສຳລັບ React. ສະໜອງ compound component, ການຈັດຕຳແໜ່ງ, ການປິດເປັນຊັ້ນ, ການຈັດການ focus ແລະ hook ລະດັບຕ່ຳ. ທ່ານເປັນຜູ້ຄວບຄຸມຮູບແບບການສະແດງຜົນເອງ.

ກຳນົດສະໄຕລ໌ສ່ວນຕ່າງໆຜ່ານ `className`, `style` ແລະ hook `data-*` ດ້ານລຸ່ມ. ເນື້ອຫາທີ່ປິດແລ້ວຈະຖືກ unmount (ຫຼືເກັບໄວ້ດ້ວຍ `keepMounted`), ດັ່ງນັ້ນ animation ຕອນອອກຈຶ່ງຕ້ອງການ prop `animation` ເພື່ອຫຍໍ້ປິດຢ່າງລຽບຮ້ອຍ.

> **Note**
> Overlay ແມ່ນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນສະເພາະສຳລັບ Popover, Tooltip, Dialog ແລະ ContextMenu. ມັນບໍ່ມີ CSS ມານຳ ແລະ ບໍ່ render markup ທີ່ມີສະໄຕລ໌, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມດ້ານ visual ໄດ້ຢ່າງເຕັມທີ່. Select, Combobox, DatePicker, DropdownMenu, Menubar ແລະ command palette ຍັງບໍ່ໄດ້ພັດທະນາ.
>
> Overlay ບໍ່ແມ່ນສິ່ງທົດແທນ UI library ຫຼື design system ແບບຄົບຊຸດ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ overlay primitive ທີ່ເຂົ້າເຖິງໄດ້ງ່າຍໂດຍບໍ່ຕ້ອງໃຊ້ຊຸດ UI ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອ overlay ໃນ library ປັດຈຸບັນຂອງທ່ານປັບສະໄຕລ໌ໃໝ່ໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine

# or npm, yarn, ...
```

Peer dependency: `react` ແລະ `react-dom` `^18.0.0 || ^19.0.0` (ແອັບ React ມີໃຫ້ຢູ່ແລ້ວ), ພ້ອມກັບ `@zealakit/overlay` ແລະ `@zealakit/ui-engine`. ຮອງຮັບ ESM ເທົ່ານັ້ນ. ຈຸດເຂົ້າທັງໝົດມີ `"use client"` ສຳລັບ Next.js App Router.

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
| `open` | `boolean` | — | ການສະແດງຜົນແບບຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ແມ່ນ `trigger`, `outside-press`, `escape`, `close-button` ຫຼື `programmatic`. |
| `dismissOnEscape` | `boolean` | `true` | ປິດເມື່ອກົດ Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດຫຼັກຢູ່ດ້ານນອກ. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | ທິດທາງສຳລັບການຈັດວາງ start/end. |
| `parentLayer` | `LayerStackHandle \| null` | — | ຊັ້ນແມ່ເມື່ອຊ້ອນຢູ່ໃນຊັ້ນທີ່ກຳນົດເອງ. |
| `children` | `ReactNode` | — | `Popover` ບໍ່ render ອົງປະກອບໃດໆ, ດັ່ງນັ້ນຈຶ່ງບໍ່ສົ່ງຕໍ່ prop ອື່ນ. |

Root ເປັນຜູ້ເກັບ state ແລະ id ທີ່ສ້າງຂຶ້ນ. Popover ທີ່ຊ້ອນກັນຈະສືບທອດຊັ້ນແມ່, ດັ່ງນັ້ນ Escape ຈະປິດໂຕລູກກ່ອນ.

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | ລວມພຶດຕິກຳ trigger ເຂົ້າກັບລູກພຽງໂຕດຽວແທນທີ່ຈະຫໍ່ມັນ. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | ສົ່ງຕໍ່ໄປຫາ `button` ຕົ້ນສະບັບ. ຕັ້ງຄ່າ `aria-expanded` ແລະ, ຂະນະເປີດ, `aria-controls`. |

`onClick` ຂອງທ່ານຈະແລ່ນກ່ອນ; ການເອີ້ນ `event.preventDefault()` ຈະລະງັບການສະຫຼັບ. trigger ທີ່ຖືກປິດໃຊ້ງານຈະບໍ່ເປີດ.

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | ອົງປະກອບອ້າງອີງທີ່ລະບຸຊັດເຈນ. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | ດ້ານທາງກາຍະພາບຂອງຈຸດຍຶດ. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | ປະຕິບັດຕາມ `dir` ສຳລັບດ້ານ top ແລະ bottom. |
| `sideOffset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກເປັນພິກເຊວ. |
| `alignOffset` | `number` | `0` | ໄລຍະເລື່ອນແກນຕັດເປັນພິກເຊວ. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `collisionPadding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດ. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | ເປີດ/ປິດ flip ແລະ shift ແຍກກັນ. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຈຸດຍຶດ fixed/sticky. |
| `arrow` | `boolean` | `false` | render ສ່ວນລູກສອນເລີ່ມຕົ້ນ. |
| `arrowSize` | `number` | `8` | ຄວາມຍາວຂອບລູກສອນເປັນພິກເຊວ. |
| `arrowPadding` | `number` | `0` | ໄລຍະຫ່າງລະຫວ່າງລູກສອນ ແລະ ຂອບ popup. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | class ແລະ inline style ສຳລັບລູກສອນເລີ່ມຕົ້ນ. |
| `initialFocus` | `boolean` | `false` | focus ອົງປະກອບທຳອິດທີ່ focus ໄດ້ເມື່ອເປີດ. |
| `trapFocus` | `boolean` | `false` | ກັກ focus ໄວ້ຂະນະທີ່ຊັ້ນນີ້ຢູ່ເທິງສຸດ. |
| `restoreFocus` | `boolean` | `true` | ສົ່ງ focus ຄືນໄປຫາ trigger ເມື່ອປິດຈາກດ້ານໃນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດຢູ່ ເວັ້ນເສຍແຕ່ຈະສົ່ງ `true` ຫຼື config. |
| `portal` | `boolean \| Element \| null` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ອົງປະກອບເລືອກ container, `false` render ຢູ່ບ່ອນເດີມ. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາ `div` ຂອງ popup; prop ຈັດຕຳແໜ່ງຈະຖືກໃຊ້ ແລະ ບໍ່ໄປຮອດ DOM. |

ບໍ່ມີການເພີ່ມ `role`, `aria-modal` ຫຼື ການກັກ focus ໂດຍຄ່າເລີ່ມຕົ້ນ; ເລືອກ role ທີ່ເໝາະສົມກັບເນື້ອຫາຂອງທ່ານ. `PopoverTitle` ແລະ `PopoverDescription` ເຊື່ອມຕໍ່ `aria-labelledby` ແລະ `aria-describedby`. `PopoverPortal`, `PopoverPositioner` ແລະ `PopoverPopup` ຖືກ export ສຳລັບການປະກອບຂັ້ນສູງ.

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
| `enabled` | `boolean` | `true` with a config | ຕັ້ງ `false` ເພື່ອປິດ animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` ຂະຫຍາຍອອກຈາກຂອບຈຸດຍຶດ; `custom` ຈະຖືກອະນຸມານເມື່ອຕັ້ງຄ່າ `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | ທິດທາງການເຄື່ອນທີ່; `auto` ປະຕິບັດຕາມຕຳແໜ່ງທີ່ແກ້ໄຂແລ້ວ. |
| `duration` | `number` | `160` | ມິນລິວິນາທີ. |
| `delay` | `number` | `0` | ມິນລິວິນາທີ. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear` ຫຼື ຟັງຊັນຈັງຫວະ CSS ໃດກໍໄດ້. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS class ຫຼື Web Animations keyframes (array ຫຼື ຟັງຊັນ). |
| `...` | — | — | ສົ່ງ `true` ສຳລັບຄ່າເລີ່ມຕົ້ນ. ຕອນອອກຈະຫຼິ້ນຕອນເຂົ້າແບບປີ້ນກັບ; reduced motion ຈະຮັກສາໄວ້ພຽງ opacity. |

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

`asChild` ໂຄລນລູກພຽງໂຕດຽວ ແລະ ຮັກສາ ref ແລະ handler ຂອງທ່ານໄວ້. component ທີ່ກຳນົດເອງຕ້ອງສົ່ງຕໍ່ ref ເພື່ອໃຫ້ popup ສາມາດຈັດຕຳແໜ່ງທຽບກັບພວກມັນໄດ້.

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
| `delay` | `number` | `500` | ຄວາມຊ້າໃນການເປີດເມື່ອ hover ເປັນມິນລິວິນາທີ. |
| `closeDelay` | `number` | `100` | ຄວາມຊ້າກ່ອນປິດຫຼັງຈາກຕົວຊີ້ ຫຼື focus ອອກໄປ. |
| `skipDelayDuration` | `number` | `300` | ຊ່ວງເວລາຫຼັງຈາກເປີດທີ່ Tooltip ຖັດໄປຈະເປີດທັນທີ. |
| `disableHoverableContent` | `boolean` | `false` | ປິດເມື່ອອອກຈາກ trigger ເຖິງແມ່ນວ່າຕົວຊີ້ຈະເຂົ້າໄປໃນເນື້ອຫາກໍຕາມ. |
| `children` | `ReactNode` | — | Provider ບໍ່ render ອົງປະກອບໃດໆ. ມັນເປັນທາງເລືອກ; Tooltip ທີ່ບໍ່ມີມັນຈະໃຊ້ຄ່າເລີ່ມຕົ້ນ. |

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | ການສະແດງຜົນແບບຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ແມ່ນ `hover`, `focus`, `escape`, `outside-press`, `trigger` ຫຼື `programmatic`. |
| `disabled` | `boolean` | `false` | ບໍ່ເປີດເລີຍ. |
| `delay` / `closeDelay` / `disableHoverableContent` | — | provider value | ຂຽນທັບຄ່າ provider ສຳລັບ Tooltip ນີ້. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | ທິດທາງສຳລັບການຈັດວາງ start/end. |
| `children` | `ReactNode` | — | `Tooltip` ບໍ່ render ອົງປະກອບໃດໆ, ດັ່ງນັ້ນຈຶ່ງບໍ່ສົ່ງຕໍ່ prop ອື່ນ. |

ການ hover ຈະເປີດຫຼັງຈາກ `delay`, ການ focus ຈະເປີດທັນທີ, ແລະ Escape ຫຼື ການກົດດ້ານນອກຈະປິດ. ການ hover ແບບສຳຜັດຈະຖືກຂ້າມ. Tooltip ບໍ່ລົງທະບຽນຊັ້ນ, ດັ່ງນັ້ນມັນຈຶ່ງບໍ່ບລັອກ Popover ຫຼື Dialog ແມ່.

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | ລວມພຶດຕິກຳ trigger ເຂົ້າກັບລູກພຽງໂຕດຽວ. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | ສົ່ງຕໍ່ໄປຫາ `button` ຕົ້ນສະບັບ. ຂະນະເປີດຈະໄດ້ຮັບ `aria-describedby`; ການຄລິກຈະປິດແຕ່ບໍ່ເຄີຍເປີດ. |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | ອົງປະກອບອ້າງອີງທີ່ລະບຸຊັດເຈນ. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | ດ້ານທາງກາຍະພາບຂອງຈຸດຍຶດ. |
| `align` | `"start" \| "center" \| "end"` | `"center"` | ປະຕິບັດຕາມ `dir` ສຳລັບດ້ານ top ແລະ bottom. |
| `sideOffset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກເປັນພິກເຊວ. |
| `alignOffset` | `number` | `0` | ໄລຍະເລື່ອນແກນຕັດເປັນພິກເຊວ. |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `collisionPadding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດ. |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | ເປີດ/ປິດ flip ແລະ shift ແຍກກັນ. |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຈຸດຍຶດ fixed/sticky. |
| `arrow` | `boolean` | `false` | render ສ່ວນລູກສອນເລີ່ມຕົ້ນ. |
| `arrowSize` | `number` | `8` | ຄວາມຍາວຂອບລູກສອນເປັນພິກເຊວ. |
| `arrowPadding` | `number` | `0` | ໄລຍະຫ່າງລະຫວ່າງລູກສອນ ແລະ ຂອບ popup. |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | class ແລະ inline style ສຳລັບລູກສອນເລີ່ມຕົ້ນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດຢູ່ ເວັ້ນເສຍແຕ່ຈະສົ່ງ `true` ຫຼື config. |
| `portal` | `boolean \| Element \| null` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ອົງປະກອບເລືອກ container, `false` render ຢູ່ບ່ອນເດີມ. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາ `div` ຂອງ popup ພ້ອມ `role="tooltip"`. popup ບໍ່ສາມາດ focus ໄດ້. |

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

ຕົວເລືອກແມ່ນຄືກັນກັບ [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md#arrow-and-animation-configuration).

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

ປຸ່ມ disabled ຕົ້ນສະບັບບໍ່ສາມາດຮັບ focus ໄດ້, ດັ່ງນັ້ນໃຫ້ຫໍ່ມັນໄວ້ໃນອົງປະກອບທີ່ focus ໄດ້. ໃຊ້ Popover ແທນເມື່ອເນື້ອຫາມີການໂຕ້ຕອບ.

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
| `open` | `boolean` | — | ການສະແດງຜົນແບບຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ແມ່ນ `trigger`, `outside-press`, `escape`, `close-button` ຫຼື `programmatic`. |
| `modal` | `boolean` | `true` | Modal: `aria-modal`, ການກັກ focus, ພື້ນຫຼັງ inert, ການລັອກ scroll. |
| `lockScroll` | `boolean` | `modal` | ລັອກການເລື່ອນເອກະສານຂະນະເປີດ. |
| `dismissOnEscape` | `boolean` | `true` | ປິດເມື່ອກົດ Escape. |
| `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດໃສ່ backdrop ຫຼື ດ້ານນອກ. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | ທິດທາງທີ່ສົ່ງໄປຫາ popup. |
| `parentLayer` | `LayerStackHandle \| null` | — | ຊັ້ນແມ່ເມື່ອຊ້ອນຢູ່ໃນຊັ້ນທີ່ກຳນົດເອງ. |
| `children` | `ReactNode` | — | `Dialog` ບໍ່ render ອົງປະກອບໃດໆ, ດັ່ງນັ້ນຈຶ່ງບໍ່ສົ່ງຕໍ່ prop ອື່ນ. |

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | ລວມພຶດຕິກຳ trigger ເຂົ້າກັບລູກພຽງໂຕດຽວ. |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | ສົ່ງຕໍ່ໄປຫາ `button` ຕົ້ນສະບັບ. ຕັ້ງຄ່າ `aria-haspopup="dialog"`, `aria-expanded` ແລະ `aria-controls`. |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean` | `modal` | render backdrop ໂຄງສ້າງ. |
| `initialFocus` | `"container" \| "first" \| Element \| (() => Element \| null) \| null` | `"container"` when modal | ບ່ອນທີ່ focus ໄປຕົກເມື່ອເປີດ; `null` ຈະຮັກສາ focus ໄວ້ບ່ອນເດີມ. |
| `finalFocus` | `Element \| (() => Element \| null) \| null` | — | ບ່ອນທີ່ focus ກັບຄືນເມື່ອປິດ; ຄ່າເລີ່ມຕົ້ນແມ່ນ trigger. |
| `restoreFocus` | `boolean` | `true` | ກູ້ຄືນ focus ເມື່ອປິດ. |
| `keepMounted` | `boolean` | `false` | ເກັບເນື້ອຫາທີ່ປິດໄວ້ໃນ DOM ເປັນ `hidden` ສຳລັບ transition ຂອງຜູ້ໃຊ້. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດຢູ່ ເວັ້ນເສຍແຕ່ຈະສົ່ງ `true` ຫຼື config. |
| `portal` | `boolean \| Element \| null` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ອົງປະກອບເລືອກ container, `false` render ຢູ່ບ່ອນເດີມ. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາ `div` ຂອງ popup ພ້ອມ `role="dialog"`. |

ເພີ່ມ `DialogTitle` ຫຼື `aria-label`; dialog ຈະບໍ່ມີຊື່ທີ່ເຂົ້າເຖິງໄດ້ຖ້າບໍ່ມີອັນໃດອັນໜຶ່ງ. `DialogHeader`, `DialogFooter` ແລະ `DialogClose` ແມ່ນຕົວຊ່ວຍຈັດວາງ ແລະ ປິດ; ບໍ່ມີການແຊກປຸ່ມປິດໂດຍອັດຕະໂນມັດ. `DialogPortal`, `DialogBackdrop`, `DialogViewport` ແລະ `DialogPopup` ຖືກ export ສຳລັບການປະກອບຂັ້ນສູງ.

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

ຕົວເລືອກແມ່ນຄືກັນກັບ [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md#arrow-and-animation-configuration). Dialog ຈະຊູມຈາກໃຈກາງ ແລະ backdrop ຈະຈາງເຂົ້າອອກເທົ່ານັ້ນ.

### `keepMounted`

ເນື້ອຫາທີ່ປິດແລ້ວຈະຖືກ unmount ໂດຍຄ່າເລີ່ມຕົ້ນ. ດ້ວຍ `keepMounted` ມັນຈະຍັງຄົງຢູ່ເປັນ `hidden` ພ້ອມ `data-state="closed"`. ການກັກ focus ແລະ ການລັອກ scroll ຈະປ່ອຍອອກທັນທີທີ່ dialog ປິດ, ດັ່ງນັ້ນ transition ຕອນອອກຈຶ່ງບໍ່ປ່ອຍໃຫ້ໜ້າເວັບຢູ່ໃນສະຖານະ modal.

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
| `open` | `boolean` | — | ການສະແດງຜົນແບບຄວບຄຸມ. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` ແມ່ນ `trigger`, `outside-press`, `escape`, `select` ຫຼື `programmatic`. |
| `disabled` | `boolean` | `false` | ປະເມນູຕົ້ນສະບັບຂອງ browser ໄວ້ຄືເກົ່າ. |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | ທິດທາງ; ປີ້ນດ້ານຂອງເມນູຍ່ອຍ ແລະ ປຸ່ມລູກສອນ. |
| `parentLayer` | `LayerStackHandle \| null` | — | ຊັ້ນແມ່ເມື່ອຊ້ອນຢູ່ໃນຊັ້ນທີ່ກຳນົດເອງ. |
| `children` | `ReactNode` | — | `ContextMenu` ບໍ່ render ອົງປະກອບໃດໆ, ດັ່ງນັ້ນຈຶ່ງບໍ່ສົ່ງຕໍ່ prop ອື່ນ. |

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | ໃຊ້ອົງປະກອບທີ່ມີຢູ່ແລ້ວເປັນເປົ້າໝາຍ. |
| `disabled` | `boolean` | `false` | ຂ້າມການເອີ້ນໃຊ້. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | ສົ່ງຕໍ່ໄປຫາ `div` ທີ່ focus ໄດ້. ຄລິກຂວາ, ປຸ່ມ Context Menu ແລະ Shift+F10 ຈະເປີດເມນູ. |

ການເອີ້ນດ້ວຍຕົວຊີ້ຈະຍຶດຕາມຕຳແໜ່ງເຄີເຊີ; ການເອີ້ນດ້ວຍແປ້ນພິມຈະຍຶດຕາມ trigger. ໃຫ້ role ຫຼື label ແກ່ trigger ທີ່ເໝາະສົມກັບເປົ້າໝາຍຂອງທ່ານ.

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | ດ້ານທາງກາຍະພາບຂອງຈຸດຍຶດ. |
| `align` | `"start" \| "center" \| "end"` | `"start"` | ປະຕິບັດຕາມ `dir` ສຳລັບດ້ານ top ແລະ bottom. |
| `sideOffset` / `alignOffset` / `collisionPadding` | `number` | `0` | ໄລຍະເລື່ອນ ແລະ ໄລຍະຫ່າງຂອບເຂດເປັນພິກເຊວ. |
| `collisionBoundary` / `collisionAvoidance` / `positionMethod` | — | — | ຄືກັນກັບ Popover. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດຢູ່ ເວັ້ນເສຍແຕ່ຈະສົ່ງ `true` ຫຼື config. |
| `portal` | `boolean \| Element \| null` | `true` | `true` ຈະ portal ໄປທີ່ `document.body`, ອົງປະກອບເລືອກ container, `false` render ຢູ່ບ່ອນເດີມ. |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ສົ່ງຕໍ່ໄປຫາ `div` ຂອງ popup ພ້ອມ `role="menu"`. ປຸ່ມລູກສອນ, Home, End ແລະ ການພິມຄົ້ນຫາຈະຍ້າຍ focus; ເມນູບໍ່ກັກ focus. |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | ຖືກຂ້າມໂດຍການນຳທາງດ້ວຍແປ້ນພິມ ແລະ ບໍ່ຖືກເປີດໃຊ້ງານເລີຍ. |
| `onSelect` | `(event) => void` | — | ຮັບ event ທີ່ມີ `preventDefault()` ແລະ `originalEvent`. |
| `closeOnSelect` | `boolean` | `true` | ຕັ້ງ `false` ຫຼື ເອີ້ນ `event.preventDefault()` ເພື່ອໃຫ້ເມນູເປີດຢູ່. |
| `asChild` | `boolean` | `false` | ໃຊ້ອົງປະກອບຂອງທ່ານເອງເປັນລາຍການ. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | ສົ່ງຕໍ່ໄປຫາ `div` ຂອງລາຍການພ້ອມ `role="menuitem"`. |

### `ContextMenuCheckboxItem` / `ContextMenuRadioGroup` / `ContextMenuRadioItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | — | ສະຖານະລາຍການ checkbox, ແບບຄວບຄຸມ ຫຼື ບໍ່ຄວບຄຸມ. |
| `onCheckedChange` | `(checked: boolean) => void` | — | ຖືກເອີ້ນເມື່ອລາຍການ checkbox ສະຫຼັບ. |
| `value` / `defaultValue` | `string` | — | ຄ່າທີ່ເລືອກຂອງ `RadioGroup`; `RadioItem` ຕ້ອງການ `value`. |
| `onValueChange` | `(value: string) => void` | — | ຖືກເອີ້ນເມື່ອການເລືອກ radio ປ່ຽນແປງ. |
| `closeOnSelect` | `boolean` | `false` | ລາຍການ checkbox ແລະ radio ຈະເປີດເມນູໄວ້ຕາມຄ່າເລີ່ມຕົ້ນ. |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | ສົ່ງຕໍ່ພ້ອມ `role="menuitemcheckbox"` ຫຼື `role="menuitemradio"` ແລະ `aria-checked`. |

`ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator` ແລະ `ContextMenuShortcut` ແມ່ນສ່ວນໂຄງສ້າງ. ເມນູຍ່ອຍໃຊ້ `ContextMenuSub` (`defaultOpen`, ບໍ່ຄວບຄຸມ), `ContextMenuSubTrigger` ແລະ `ContextMenuSubContent`, ເຊິ່ງຮັບ prop ຈັດຕຳແໜ່ງຄືກັນກັບ `ContextMenuContent` ແລະ ເປີດໄປທາງຂວາໃນ LTR ແລະ ທາງຊ້າຍໃນ RTL.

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

ຕົວເລືອກແມ່ນຄືກັນກັບ [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md#arrow-and-animation-configuration). ContextMenu ບໍ່ມີລູກສອນ.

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

ການເລືອກລາຍການຈະປິດທັງໂຄງສ້າງເມນູ. Escape ແລະ ການກົດດ້ານນອກຈະປິດສະເພາະເມນູຍ່ອຍເທິງສຸດກ່ອນ.

## Hooks

| Export | Purpose |
| --- | --- |
| `usePositioner(options)` | Callback ref ພ້ອມ `PositionerResult` ຫຼ້າສຸດ; ຮັບຕົວເລືອກ core positioner ແລະ `reference` ທີ່ລະບຸຊັດເຈນ. |
| `useLayer(options)` | ລົງທະບຽນຊັ້ນຂະນະ mount: `element`, `reference`, `parent`, `boundaries`, `dismissOnEscape`, `dismissOnOutsidePress`, `onDismiss`. |
| `useOverlay(options)` | ສະຖານະເປີດແບບບໍ່ຄວບຄຸມທີ່ປະກອບຈາກສອງ hook ຂ້າງເທິງ; ສົ່ງຄືນ `isOpen`, `open`, `close`, `toggle`, ref ແລະ `floatingStyles`. |
| `useEscapeKey(handler, options?)` | ຕົວຟັງ Escape ພ້ອມ `enabled` ແລະ `target`. |
| `Portal` | render children ເຂົ້າໃນ `document.body` ຫຼື container ຫຼັງຈາກ mount; render `null` ຢູ່ server. |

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

Hook ຈະສ້າງ core object ໃນ effect, ບໍ່ແມ່ນໃນລະຫວ່າງ render, ແລະ ປອດໄພພາຍໃຕ້ Strict Mode. ຕົວຊ່ວຍ focus ຂອງ core (`createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus`) ຖືກ re-export.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Popup, trigger | `"open"` ຫຼື `"closed"`; `"closed"` ສັງເກດໄດ້ດ້ວຍ `keepMounted` ຫຼື `animation`. |
| `data-open` / `data-closed` | Popup | flag ການມີຢູ່ສຳລັບ CSS selector. |
| `data-side` / `data-align` | Popup, arrow | ຕຳແໜ່ງທີ່ແກ້ໄຂແລ້ວຫຼັງຈາກ flip ແລະ shift. |
| `data-animating` | Popup | `"enter"` ຫຼື `"exit"` ຂະນະທີ່ animation ກຳລັງແລ່ນ. |
| `data-modal` / `data-non-modal` / `data-nested` / `data-nested-dialog-open` | Dialog popup | ໂໝດ ແລະ ສະຖານະການຊ້ອນ. |
| `data-disabled` | Menu items | ຕັ້ງຢູ່ໃນລາຍການທີ່ຖືກປິດໃຊ້ງານ. |
| `--popover-anchor-width` / `--popover-anchor-height` | Popover popup | ຂະໜາດຂອງ trigger, ເພື່ອໃຫ້ຄວາມກວ້າງກົງກັນ. |
| `--tooltip-anchor-width` / `--tooltip-anchor-height` | Tooltip popup | ຂະໜາດຂອງ trigger. |
| `--overlay-transform-origin` | Popup | ຈຸດກຳເນີດຂອບຈຸດຍຶດສຳລັບ animation ທີ່ອີງໃສ່ class. |
| `--overlay-arrow-*` | Panel or ancestor | ພື້ນຫຼັງ, ຄວາມໜາຂອບ ແລະ ສີຂອບຂອງລູກສອນ. |

## Next.js App Router

ທຸກຈຸດເຂົ້າມີ `"use client"`, ດັ່ງນັ້ນໃຫ້ import component ຈາກ client component. ການ import ແມ່ນປອດໄພຢູ່ server, ແລະ ເນື້ອຫາ overlay ຈະ render ຫຼັງຈາກ mount ເທົ່ານັ້ນ.

```tsx
"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@zealakit/overlay-react";
```

## Agent Skill

ເພີ່ມ [Overlay React skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) ໃສ່ໄດເຣັກທໍຣີ skills ຂອງ agent ຂອງທ່ານ ເພື່ອໃຫ້ມັນປະຕິບັດຕາມກົດລະບຽບ component, styling ແລະ accessibility ສຳລັບ package ນີ້.

## License

MIT © Zealakit