# @zealakit/overlay-vanilla

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Popover, Tooltip, Dialog ແລະ ContextMenu ແບບ headless ສຳລັບ TypeScript ແລະ JavaScript ທຳມະດາ. ໃຫ້ markup `data-*` ແບບປະກາດ, controller ແບບຄຳສັ່ງ, ການຈັດຕຳແໜ່ງ, layer stack, ການຈັດການໂຟກັສ ແລະ ການເຊື່ອມຕໍ່ ARIA ໃນອົງປະກອບທີ່ທ່ານເປັນເຈົ້າຂອງ. ທ່ານເປັນຜູ້ກຳນົດຮູບແບບການສະແດງຜົນເອງ.

ກຳນົດສະຕາຍໃຫ້ trigger ແລະ content ດ້ວຍ CSS ຂອງທ່ານເອງ ແລະ hooks `data-*` ດ້ານລຸ່ມ. controller ຈະສະຫຼັບ `hidden` ຢູ່ໃນ content, ດັ່ງນັ້ນໃຫ້ໃສ່ animation ຕອນອອກໄວ້ໃນ `animation` ແທນທີ່ຈະອາໄສ `display: none`.

> **Note**
> Overlay ແມ່ນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນສະເພາະ Popover, Tooltip, Dialog ແລະ ContextMenu. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີສະຕາຍ, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ເຕັມທີ່. Select, Combobox, DatePicker, DropdownMenu, Menubar ແລະ command palette ຍັງບໍ່ໄດ້ຖືກພັດທະນາ.
>
> Overlay ບໍ່ແມ່ນສິ່ງທີ່ມາທົດແທນ UI library ຫຼື design system ເຕັມຮູບແບບ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ overlay primitives ທີ່ມີ accessibility ໂດຍບໍ່ຕ້ອງໃຊ້ຊຸດໃຫຍ່, ຫຼື ເມື່ອ overlay ໃນ library ປັດຈຸບັນຂອງທ່ານປັບສະຕາຍຍາກ.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine

# or npm, yarn, ...
```

Peer dependencies: `@zealakit/overlay` ແລະ `@zealakit/ui-engine`. ຮອງຮັບສະເພາະ ESM.

## Public API

| Export | Purpose |
| --- | --- |
| `initOverlays(root?)` | ປ່ຽນ markup `[data-overlay]` ໃຫ້ເປັນ controllers; ສົ່ງຄືນ `{ get, refresh, destroy }`. |
| `createPopover(options)` | ແຜງທີ່ຍຶດຕຳແໜ່ງແບບບໍ່ແມ່ນ modal ພ້ອມການສະຫຼັບດ້ວຍການຄລິກ. |
| `createTooltip(options)` | Tooltip ຕອນ hover ແລະ focus ພ້ອມຄວາມໜ່ວງເວລາ ແລະ `role="tooltip"`. |
| `createDialog(options)` | Dialog ແບບ modal ຫຼື ບໍ່ແມ່ນ modal ພ້ອມການຄວບຄຸມໂຟກັສ ແລະ ການລັອກ scroll. |
| `createContextMenu(options)` | ເມນູຄລິກຂວາ ແລະ ແປ້ນພິມພ້ອມ roving focus ແລະ typeahead. |
| `createOverlay(options)` | Popover ລະດັບຕ່ຳທີ່ເປີດດ້ວຍການຄລິກເທິງອົງປະກອບ reference ແລະ floating. |
| `createFloating(options)` | ຕົວຈັດຕຳແໜ່ງຫຼັກທີ່ຂຽນ `position`, `left`, `top` ແລະ `data-placement`. |
| `createLayerStack(options?)` | ທະບຽນ layer ສຳລັບໜຶ່ງ document: ການຈັດລຳດັບ, ການຊ້ອນກັນ, ການສົ່ງຕໍ່ Escape ແລະ ການກົດພາຍນອກ. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | Primitives ໂຟກັສສຳລັບ overlays ທີ່ກຳນົດເອງ. |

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
| `data-overlay` | `"popover" \| "tooltip" \| "dialog" \| "context-menu"` | **required** | ປະເພດຂອງ overlay ທີ່ host ສ້າງ. |
| `data-placement` | `Placement` | `"bottom-start"` | Tooltip ຄ່າເລີ່ມຕົ້ນແມ່ນ `top`. Dialog ບໍ່ໄດ້ຍຶດຕຳແໜ່ງ. |
| `data-offset` / `data-align-offset` / `data-padding` | `number` | `0` | ໄລຍະຫ່າງ ແລະ ຄ່າຊົດເຊີຍເປັນ pixels. |
| `data-flip` / `data-shift` / `data-auto-update` | `boolean` | `true` | ຂຽນ `false` ເພື່ອປິດ. |
| `data-strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `data-dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `data-dismiss-on-escape` / `data-dismiss-on-outside-press` | `boolean` | `true` | ຂຽນ `false` ເພື່ອປິດ. |
| `data-portal` | `"inline" \| "#selector"` | `document.body` | `inline` ຮັກສາ content ໄວ້ບ່ອນເກົ່າ; selector ເລືອກ container. |
| `data-animation` / `data-animation-duration` | `"true" \| "fade" \| "expand"` / `number` | — | ປິດໄວ້ຈົນກວ່າຈະກຳນົດ. ໄລຍະເວລາເປັນ milliseconds. |
| `data-arrow-size` | `number` | `8` | ໃຊ້ເມື່ອ content ມີ `[data-arrow]`. |
| `data-delay` / `data-close-delay` / `data-hoverable-content` | `number` / `boolean` | `500` / `100` / `true` | Tooltip ເທົ່ານັ້ນ. |
| `data-modal` / `data-lock-scroll` / `data-trap-focus` | `boolean` | `true` / `modal` / `modal` | Dialog ເທົ່ານັ້ນ. |
| `data-initial-focus` / `data-restore-focus` | `"container" \| "first" \| "none"` / `boolean` | `"container"` ເມື່ອເປັນ modal / `true` | ບ່ອນທີ່ໂຟກັສໄປຕົກເມື່ອເປີດ, ແລະ ຈະສົ່ງຄືນເມື່ອປິດຫຼືບໍ່. |
| `data-default-open` / `data-disabled` | `boolean` | `false` | ສະຖານະເລີ່ມຕົ້ນ ແລະ ສະຖານະປິດການໃຊ້ງານ. |
| `...` | — | — | attributes ອື່ນໆຍັງຄົງຢູ່ເທິງ host. host ຈະສົ່ງ `overlay-change` ພ້ອມ `{ open, reason }` ແລະ ສຳລັບ context menus ຈະສົ່ງ `overlay-select` ພ້ອມ `{ item, event }`; ທັງສອງອັນຈະ bubble. |

> ພາຍໃນ Dialog ແບບ modal, Popover ຫຼື Tooltip ຈະ portal ເຂົ້າໄປໃນ content ຂອງ Dialog ແທນທີ່ຈະເປັນ `document.body`, ເພື່ອໃຫ້ focus trap ຂອງ Dialog ລວມມັນເຂົ້ານຳ. ສະຕາຍ ແລະ `overflow` ຂອງ Dialog ຈຶ່ງນຳໃຊ້ກັບມັນ. ເປົ້າໝາຍທີ່ລະບຸໄວ້ຢ່າງຊັດເຈນ, ຫຼື ການປິດ portal, ຍັງຄົງໄດ້ຮັບການເຄົາລົບ.

### Child markers

| Attribute | Where | Purpose |
| --- | --- | --- |
| `[data-trigger]` | ລູກໂດຍກົງຂອງ host | ອົງປະກອບທີ່ເປີດ overlay. ຈະໃຊ້ຕົວແທນທີ່ເຊື່ອງໄວ້ເມື່ອບໍ່ມີ. |
| `[data-content]` | ລູກໂດຍກົງຂອງ host, ຫຼື ຢູ່ພາຍໃນ `[data-backdrop]` | ອົງປະກອບທີ່ລອຍຢູ່; ໃຫ້ໃສ່ `hidden` ໃນ markup. |
| `[data-backdrop]` | ລູກໂດຍກົງຂອງ host | ຕົວຫຸ້ມ Dialog. ມັນອາດຈະບັນຈຸ content, ແລະ ຈາກນັ້ນທັງສອງຈະ portal ແລະ ສະຫຼັບເປັນໜ່ວຍດຽວ. |
| `[data-arrow]` | ພາຍໃນ content | ອົງປະກອບລູກສອນສຳລັບ Popover ແລະ Tooltip; ຈັດຕຳແໜ່ງໂດຍ controller. |
| `[data-title]` / `[data-description]` | ພາຍໃນ content | ໄດ້ຮັບ id ແລະ ເຊື່ອມຕໍ່ `aria-labelledby` / `aria-describedby` ເທິງ content. |
| `[data-close]` | ພາຍໃນ content | ປິດ overlay ທີ່ມັນສັງກັດຢູ່ເມື່ອຖືກຄລິກ. |
| `[data-item]` | ພາຍໃນ content ຂອງ context-menu | ກາຍເປັນ `role="menuitem"`; ເພີ່ມ `data-disabled` ເພື່ອປິດການໃຊ້ງານ ແລະ `data-keep-open` ເພື່ອໃຫ້ເປີດຄ້າງໄວ້. |

`initOverlays()` ຈະຂ້າມ hosts ທີ່ມີ controller ຢູ່ແລ້ວ, ດັ່ງນັ້ນການເອີ້ນສອງຄັ້ງຈຶ່ງປອດໄພ. ຫຼັງຈາກເພີ່ມ ຫຼື ລຶບ markup ໃຫ້ເອີ້ນ `refresh()`; ເອີ້ນ `destroy()` ເມື່ອໜ້າຖືກທຳລາຍ. `get(idOrElement)` ຈະສົ່ງຄືນ controller ສຳລັບ host.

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
| `trigger` | `HTMLElement` | **required** | ອົງປະກອບທີ່ຍຶດຕຳແໜ່ງ ແລະ ເອີ້ນ overlay. |
| `content` | `HTMLElement` | **required** | ອົງປະກອບລອຍທີ່ທ່ານເປັນເຈົ້າຂອງ. controller ຈະສະຫຼັບ `hidden` ແລະ `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | ອົງປະກອບ backdrop ຂອງ Dialog. |
| `open` | `boolean` | — | ການສະແດງຜົນທີ່ຖືກຄວບຄຸມ; ສະທ້ອນສະຖານະພາຍນອກດ້ວຍ `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ triggers. |
| `onOpenChange` | `(open, reason) => void` | — | ຖືກເອີ້ນໃນທຸກການປ່ຽນແປງຈາກຜູ້ໃຊ້ ຫຼື ຈາກໂປຣແກຣມ. |
| `onSelect` | `(item, event) => void` | — | ContextMenu ເທົ່ານັ້ນ: ລາຍການໜຶ່ງຖືກເປີດໃຊ້. |
| `portal` | `Element \| null` | — | ຍ້າຍ content (ແລະ backdrop) ມາທີ່ນີ້ໃນຂະນະທີ່ເປີດ. |
| `stack` | `LayerStack` | per-document | ໃຊ້ layer stack ທີ່ລະບຸໄວ້ຮ່ວມກັນ. |
| `parentLayer` | `LayerStackHandle \| null` | — | Layer ແມ່ສຳລັບ overlays ທີ່ຊ້ອນກັນ. |
| `boundaries` | `(Element \| null)[]` | — | ອົງປະກອບເພີ່ມເຕີມທີ່ນັບວ່າຢູ່ພາຍໃນ. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip ຄ່າເລີ່ມຕົ້ນແມ່ນ `top`. Dialog ບໍ່ໄດ້ຍຶດຕຳແໜ່ງ. |
| `offset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກເປັນ pixels. |
| `alignOffset` | `number` | `0` | ຄ່າຊົດເຊີຍແກນຕັດຂວາງເປັນ pixels. |
| `flip` | `boolean` | `true` | ປີ້ນໄປດ້ານກົງກັນຂ້າມເມື່ອບໍ່ມີພື້ນທີ່. |
| `shift` | `boolean` | `true` | ເລື່ອນໄປຕາມແກນຕັດຂວາງເພື່ອໃຫ້ຍັງເຫັນໄດ້. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | ຈັດຕຳແໜ່ງໃໝ່ເມື່ອ scroll, ປັບຂະໜາດ ແລະ ປ່ຽນ layout. |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover ແລະ Tooltip ເທົ່ານັ້ນ; ທ່ານເປັນເຈົ້າຂອງອົງປະກອບລູກສອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ຈົນກວ່າຈະສົ່ງ `true` ຫຼື ການຕັ້ງຄ່າ. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` | `boolean` | `true` | ປິດເມື່ອກົດ Escape (ສະເພາະ layer ເທິງສຸດ). |
| `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດປຸ່ມຫຼັກຢູ່ພາຍນອກ. |
| `modal` | `boolean` | `true` | Dialog ເທົ່ານັ້ນ: ພື້ນຫຼັງ inert, ການຄວບຄຸມໂຟກັສ, ການລັອກ scroll. |
| `lockScroll` | `boolean` | `true` | Dialog ເທົ່ານັ້ນ, ໃນຂະນະທີ່ເປັນ `modal`. |
| `trapFocus` | `boolean` | `modal` | Dialog ຕາມ `modal`; Popover ຄ່າເລີ່ມຕົ້ນແມ່ນ `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: container ເມື່ອເປັນ modal. ContextMenu: ລາຍການທຳອິດ. Popover: ບໍ່ມີ. |
| `finalFocus` | `Element \| null` | — | ບ່ອນທີ່ໂຟກັສກັບຄືນເມື່ອປິດ; ຄ່າເລີ່ມຕົ້ນແມ່ນ trigger. |
| `restoreFocus` | `boolean` | `true` | ກູ້ຄືນໂຟກັສເມື່ອປິດ. |
| `delay` | `number` | `500` | Tooltip ເທົ່ານັ້ນ: ຄວາມໜ່ວງເວລາເປີດເປັນ milliseconds. |
| `closeDelay` | `number` | `100` | Tooltip ເທົ່ານັ້ນ: ຄວາມໜ່ວງເວລາປິດເປັນ milliseconds. |
| `hoverableContent` | `boolean` | `true` | Tooltip ເທົ່ານັ້ນ: ເປີດຄ້າງໄວ້ໃນຂະນະທີ່ຕົວຊີ້ຢູ່ເທິງ content. |
| `labelledBy` / `describedBy` | `string` | — | Dialog ເທົ່ານັ້ນ: ids ສຳລັບ `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover ແລະ Dialog: ສະຫຼັບເມື່ອຄລິກ trigger. |
| `...` | — | — | ບໍ່ມີ attributes ອື່ນຖືກສົ່ງຕໍ່; ກຳນົດພວກມັນເທິງອົງປະກອບຂອງທ່ານເອງ. |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | ການສະແດງຜົນປັດຈຸບັນ (ອ່ານໄດ້ຢ່າງດຽວ). |
| `contentId` | `string` | — | Id ທີ່ກຳນົດໃຫ້ອົງປະກອບ content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | ປ່ຽນການສະແດງຜົນ ແລະ ເອີ້ນ `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: ເປີດຢູ່ `{ x, y }`; `null` ຈະຍຶດກັບ trigger. |
| `setOpen(open)` | `void` | — | ສະທ້ອນສະຖານະທີ່ຖືກຄວບຄຸມໂດຍບໍ່ເອີ້ນ `onOpenChange`. |
| `setOptions(patch)` | `void` | — | ອັບເດດຕົວເລືອກຫຼັງຈາກສ້າງ. |
| `update()` | `Promise<PositionerResult \| null>` | — | ວັດແທກໃໝ່; ສົ່ງຄືນ `null` ໃນຂະນະທີ່ປິດ. |
| `subscribe(listener)` | `() => void` | — | ຖືກເອີ້ນທັນທີ ແລະ ໃນທຸກການປ່ຽນແປງດ້ວຍ `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotent; ລຶບ listeners ແລະ ກູ້ຄືນ attributes. |

Controllers ເປັນແບບບໍ່ຄວບຄຸມໂດຍຄ່າເລີ່ມຕົ້ນ. ສົ່ງ `open` ແລະ ເອີ້ນ `setOpen()` ເມື່ອສະຖານະຂອງທ່ານເອງກຳນົດການສະແດງຜົນ; `onOpenChange` ຍັງຄົງລາຍງານຄວາມຕັ້ງໃຈຂອງຜູ້ໃຊ້.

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
| `enabled` | `boolean` | `true` with a config | ຕັ້ງເປັນ `false` ເພື່ອປິດ animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` ຂະຫຍາຍອອກຈາກຂອບຕົວຍຶດ; `custom` ຖືກອະນຸມານເມື່ອຕັ້ງ `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | ທິດທາງການເຄື່ອນທີ່; `auto` ຕາມ placement ທີ່ຖືກແກ້ໄຂແລ້ວ. |
| `duration` | `number` | `160` | Milliseconds. |
| `delay` | `number` | `0` | Milliseconds. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດໜຶ່ງ. |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS classes ຫຼື Web Animations keyframes (array ຫຼື function). |
| `...` | — | — | ສົ່ງ `true` ສຳລັບຄ່າເລີ່ມຕົ້ນ. ຕອນອອກຈະຫຼິ້ນຕອນເຂົ້າແບບປີ້ນກັບ; reduced motion ຈະຮັກສາໄວ້ພຽງ opacity. |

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
| `reference` | `Element` | **required** | ອົງປະກອບຍຶດຕຳແໜ່ງ; ການຄລິກມັນຈະສະຫຼັບເມື່ອ `trigger` ແມ່ນ `"click"`. |
| `floating` | `HTMLElement` | **required** | ອົງປະກອບທີ່ຕ້ອງຈັດຕຳແໜ່ງ. ມັນຖືກເຊື່ອງໃນຂະນະທີ່ປິດ. |
| `trigger` | `"click" \| "none"` | `"click"` | `none` ປ່ອຍໃຫ້ການສະຫຼັບເປັນໜ້າທີ່ຂອງໂຄ້ດທ່ານ. |
| `placement` / `offset` / `alignOffset` / `flip` / `shift` / `padding` / `boundary` / `strategy` / `autoUpdate` | — | — | ຄືກັນກັບຕົວເລືອກ controller ຂ້າງເທິງ; `placement` ຄ່າເລີ່ມຕົ້ນແມ່ນ `"bottom"`. |
| `portal` | `Element \| null` | — | ຍ້າຍ `floating` ມາທີ່ນີ້ໃນຂະນະທີ່ເປີດ; ກັບຄືນເມື່ອປິດ. |
| `stack` / `boundaries` / `defaultOpen` / `dismissOnEscape` / `dismissOnOutsidePress` | — | — | ຄືກັນກັບຕົວເລືອກ controller ຂ້າງເທິງ. |
| `onOpenChange` | `(open, reason?) => void` | — | `reason` ແມ່ນເຫດຜົນການປິດ ເຊັ່ນ `"escape-key"` ຫຼື `"reference-press"` ເມື່ອປິດ. |

`createOverlay` ສົ່ງຄືນ `isOpen`, `placement`, `open()`, `close(reason?)`, `toggle()`, `update()`, `subscribe(listener)` ແລະ `destroy()`. ມັນເປັນຕົວຫຸ້ມບາງໆເທິງ popover controller.

## Lifecycle

- ສ້າງ controllers ຫຼັງຈາກອົງປະກອບມີຢູ່ແລ້ວ ແລະ ໃນບຣາວເຊີເທົ່ານັ້ນ; `initOverlays`, `createOverlay` ແລະ controllers ຈະບໍ່ເຮັດຫຍັງ ຫຼື ໂຍນຂໍ້ຜິດພາດເມື່ອບໍ່ມີ DOM.
- ປ້ອງກັນການ init ຊ້ຳ: `initOverlays` ຈະຂ້າມ hosts ທີ່ຖືກເລີ່ມຕົ້ນແລ້ວ, ແລະ controllers ແບບກຳນົດເອງຄວນມີອັນດຽວຕໍ່ໜຶ່ງ trigger, ໃຊ້ຊ້ຳດ້ວຍ `setOptions()`.
- ເອີ້ນ `destroy()` ເມື່ອອົງປະກອບຖືກລຶບອອກ. ມັນເປັນ idempotent ແລະ ກູ້ຄືນ attributes, ຕຳແໜ່ງ portal ແລະ ໂຟກັສ.
- Controllers ໃຊ້ layer stack ທີ່ນັບການອ້າງອີງອັນດຽວຕໍ່ໜຶ່ງ document ຮ່ວມກັນ ເວັ້ນເສຍແຕ່ທ່ານຈະສົ່ງ `stack`.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ຫຼື `"closed"`. |
| `data-open` / `data-closed` | Content | ທຸງການມີຢູ່ສຳລັບ CSS selectors. |
| `data-side` / `data-align` / `data-placement` | Content | placement ທີ່ຖືກແກ້ໄຂຫຼັງຈາກ flip ແລະ shift. |
| `data-animating` | Content | `"enter"` ຫຼື `"exit"` ໃນຂະນະທີ່ animation ກຳລັງຫຼິ້ນ. |
| `--overlay-transform-origin` | Content | ຈຸດເລີ່ມຕົ້ນທີ່ຂອບຕົວຍຶດສຳລັບ animation ທີ່ອີງໃສ່ class. |
| `--overlay-arrow-*` | Panel ຫຼື ancestor | ພື້ນຫຼັງລູກສອນ, ຄວາມກວ້າງຂອບ ແລະ ສີຂອບ. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Agent Skill

ເພີ່ມ [Overlay Vanilla skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) ເຂົ້າໃນໂຟນເດີ skills ຂອງ agent ທ່ານ ເພື່ອໃຫ້ມັນປະຕິບັດຕາມກົດລະບຽບຂອງ component, styling ແລະ accessibility ສຳລັບແພັກເກັດນີ້.

## License

MIT © Zealakit
