# @zealakit/overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

ເຄີເນວສຳລັບການຈັດຕຳແໜ່ງ, ການຈັດຊັ້ນ, ໂຟກັສ ແລະ DOM controller ທີ່ບໍ່ຂຶ້ນກັບເຟຣມເວີກສຳລັບ Zealakit Overlay. ເຜີຍແຜ່ໄປຍັງ npm ໃນຊື່ `@zealakit/overlay` ເພື່ອໃຊ້ງານແບບ headless ໂດຍຕົງ ຫຼື ເປັນ peer dependency ຂອງ framework adapter ຕ່າງໆ.

Core ບໍ່ render ຫຍັງເລີຍ ແລະ ບໍ່ມີ CSS ມາໃຫ້. Controller ຈະຂຽນສະເພາະ `position`, `left`, `top` ແບບ inline ແລະ ແອັດທຣິບິວ `data-*` ເທົ່ານັ້ນ, ດັ່ງນັ້ນ CSS ຂອງທ່ານຈຶ່ງຄວບຄຸມທຸກຮູບແບບການສະແດງຜົນ ແລະ animation ຂາອອກຈະຈົບລົງຢ່າງຮຽບຮ້ອຍ.

> **Note**
> Overlay ເປັນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນສະເພາະ Popover, Tooltip, Dialog ແລະ ContextMenu. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີສະໄຕລ໌, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບແບບໄດ້ຢ່າງເຕັມທີ່. Select, Combobox, DatePicker, DropdownMenu, Menubar ແລະ command palette ຍັງບໍ່ທັນໄດ້ພັດທະນາ.
>
> Overlay ບໍ່ແມ່ນຕົວແທນຂອງ UI library ຫຼື design system ທີ່ສົມບູນ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ overlay primitive ທີ່ຮອງຮັບ accessibility ໂດຍບໍ່ຕ້ອງຕິດຕັ້ງຊຸດ UI ຂະໜາດໃຫຍ່, ຫຼື ເມື່ອ overlay ໃນ library ປັດຈຸບັນຂອງທ່ານປັບແຕ່ງສະໄຕລ໌ໄດ້ຍາກ.

## Install

```bash
pnpm add @zealakit/overlay @zealakit/ui-engine
```

`@zealakit/overlay` ບໍ່ມີ runtime dependency ແລະ ປະກາດ `@zealakit/ui-engine` ເປັນ peer dependency ເພື່ອໃຫ້ທຸກແພັກເກດ Zealakit ໃນໜ້າເວັບໃຊ້ layer stack, focus stack ແລະ live region ຮ່ວມກັນ.

## Public API

| Export | Purpose |
| --- | --- |
| `createPositioner(options)` | ຕົວຈັດຕຳແໜ່ງທີ່ຮອງຮັບການກວດຈັບການຊົນ: `setReference`, `setFloating`, `setOptions`, `update`, `subscribe`, `dispose`. |
| `computePosition`, `resolvePlacementCoordinates`, `parsePlacement`, `DEFAULT_PLACEMENT` | ການຄຳນວນ placement ແບບ synchronous ໂດຍບໍ່ຈັດການການຊົນ. |
| `getArrowStyles`, `applyArrowStyles`, `resetArrowStyles`, `snapshotArrowStyles` | ຕົວຊ່ວຍຄຳນວນເລຂາຄະນິດຂອງລູກສອນສຳລັບການເຊື່ອມຕໍ່ແບບກຳນົດເອງ. |
| `createLayerStack`, `acquireSharedLayerStack`, `createLayerStackRegistry` | ການຈັດລຳດັບຊັ້ນ ພ້ອມດ້ວຍຄູ່ listener Escape/outside ໜຶ່ງຄູ່ຕໍ່ document. |
| `createLayer` | State machine ເປີດ/ປິດ ທີ່ຮອງຮັບການ subscribe. |
| `createOverlayController` | DOM controller ທີ່ໃຊ້ຮ່ວມກັນສຳລັບ popover, tooltip, dialog ແລະ context menu. |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | ຟັງຊັນພື້ນຖານສຳລັບໂຟກັສ. |
| `acquireModalBackground` | ກຳນົດໃຫ້ອົງປະກອບຂ້າງຄຽງຂອງ body ເປັນ inert ໃນຂະນະທີ່ modal ເປີດຢູ່; ຊ້ອນກັນຕາມ document. |
| `moveToPortal`, `restorePortal` | ຍ້າຍອົງປະກອບເຂົ້າໄປໃນ portal ປາຍທາງ ແລະ ນຳກັບຄືນບ່ອນເກົ່າ. |
| `getMenuItems`, `moveMenuFocus`, `focusFirstMenuItem`, `focusLastMenuItem`, `focusMenuTypeahead`, `createTypeaheadBuffer` | Roving focus ແລະ typeahead ສຳລັບເມນູ. |
| `lockBodyScroll` | ລັອກການເລື່ອນຂອງ body ແບບນັບການອ້າງອີງ. |
| `runOverlayAnimation`, `createFadeKeyframes`, `createExpandKeyframes`, `normalizeAnimationConfig` | ຕົວເປີດໃຊ້ງານ animation ເຂົ້າ/ອອກ ແລະ ຕົວຊ່ວຍຕ່າງໆ. |
| `listen`, `isEscapeKey`, `isOutsidePress`, `isPointerOutside`, `isPrimaryPointer`, `isBrowser` | ຕົວຊ່ວຍສຳລັບອີເວັ້ນ ແລະ ສະພາບແວດລ້ອມ. |
| `isSamePositionerResult` | ປຽບທຽບຜົນລັບຂອງ positioner ເພື່ອຂ້າມການອັບເດດທີ່ຊ້ຳຊ້ອນ. |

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
| `reference` | `ReferenceElement \| null` | — | ອົງປະກອບຍຶດຕິດ ຫຼື `{ getBoundingClientRect }` ແບບສະເໝືອນ. |
| `floating` | `HTMLElement \| null` | — | ອົງປະກອບທີ່ຕ້ອງການຈັດວາງ. |
| `placement` | `Placement` | `"bottom"` | ດ້ານ ແລະ `-start` ຫຼື `-end` ທີ່ເລືອກໄດ້. |
| `offset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກເປັນພິກເຊວ. |
| `alignOffset` | `number` | `0` | ຄ່າເລື່ອນແກນຂວາງເປັນພິກເຊວ. |
| `flip` | `boolean` | `true` | ພິກໄປດ້ານກົງກັນຂ້າມເມື່ອລົ້ນຂອບ. |
| `shift` | `boolean` | `true` | ເລື່ອນຕາມແກນຂວາງເພື່ອໃຫ້ຍັງເບິ່ງເຫັນໄດ້. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການກວດຈັບການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | ຈັດຕຳແໜ່ງໃໝ່ເມື່ອເລື່ອນ, ປັບຂະໜາດ ແລະ ປ່ຽນ layout. |
| `arrow` | `{ element, padding? } \| null` | `null` | ວັດແທກອົງປະກອບລູກສອນ ແລະ ລາຍງານຄ່າເລື່ອນຂອງມັນ. |
| `...` | — | — | Positioner ຮັບສະເພາະຕົວເລືອກເຫຼົ່ານີ້ ແລະ ຈະບໍ່ແຕະຕ້ອງໂຟກັສ, ARIA ຫຼື `hidden` ເດັດຂາດ. |

`update()` ຈະຄືນຄ່າ `null` ເມື່ອຂາດອົງປະກອບ, ອົງປະກອບຖືກຕັດອອກຈາກ DOM, ຫຼື ເມື່ອມີການອັບເດດໃໝ່ກວ່າມາແທນທີ່. Subscriber ຈະໄດ້ຮັບສະເພາະຜົນການວັດແທກຫຼ້າສຸດເທົ່ານັ້ນ.

### Controller options

`createOverlayController({ kind, ... })` ຮັບ `kind` (`"popover" | "tooltip" | "dialog" | "context-menu"`) ພ້ອມກັບຕົວເລືອກດ້ານລຸ່ມນີ້.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | ອົງປະກອບທີ່ຍຶດຕິດ ແລະ ເອີ້ນໃຊ້ overlay. |
| `content` | `HTMLElement` | **required** | ອົງປະກອບລອຍທີ່ທ່ານເປັນເຈົ້າຂອງ. Controller ຈະສະຫຼັບ `hidden` ແລະ `data-state`. |
| `backdrop` | `HTMLElement \| null` | — | ອົງປະກອບ backdrop ຂອງ Dialog. |
| `open` | `boolean` | — | ການສະແດງຜົນແບບຄວບຄຸມ; ສະທ້ອນສະຖານະພາຍນອກດ້ວຍ `setOpen()`. |
| `defaultOpen` | `boolean` | `false` | ການສະແດງຜົນເລີ່ມຕົ້ນເມື່ອບໍ່ໄດ້ຄວບຄຸມ. |
| `disabled` | `boolean` | `false` | ປິດ overlay ແລະ ບໍ່ສົນໃຈ trigger. |
| `onOpenChange` | `(open, reason) => void` | — | ເອີ້ນໃຊ້ທຸກຄັ້ງທີ່ມີການປ່ຽນແປງຈາກຜູ້ໃຊ້ ຫຼື ໂປຣແກຣມ. |
| `onSelect` | `(item, event) => void` | — | ສະເພາະ ContextMenu: ລາຍການໜຶ່ງຖືກເປີດໃຊ້ງານ. |
| `portal` | `Element \| null` | — | ຍ້າຍ content (ແລະ backdrop) ມາທີ່ນີ້ໃນຂະນະທີ່ເປີດຢູ່. |
| `stack` | `LayerStack` | per-document | ໃຊ້ layer stack ທີ່ລະບຸໄວ້ຮ່ວມກັນ. |
| `parentLayer` | `LayerStackHandle \| null` | — | ຊັ້ນແມ່ສຳລັບ overlay ທີ່ຊ້ອນກັນ. |
| `boundaries` | `(Element \| null)[]` | — | ອົງປະກອບເພີ່ມເຕີມທີ່ນັບວ່າຢູ່ດ້ານໃນ. |
| `placement` | `Placement` | `"bottom-start"` | Tooltip ຄ່າເລີ່ມຕົ້ນແມ່ນ `top`. Dialog ບໍ່ໄດ້ຍຶດຕິດກັບຕົວຍຶດ. |
| `offset` | `number` | `0` | ໄລຍະຫ່າງແກນຫຼັກເປັນພິກເຊວ. |
| `alignOffset` | `number` | `0` | ຄ່າເລື່ອນແກນຂວາງເປັນພິກເຊວ. |
| `flip` | `boolean` | `true` | ພິກໄປດ້ານກົງກັນຂ້າມເມື່ອບໍ່ມີພື້ນທີ່. |
| `shift` | `boolean` | `true` | ເລື່ອນຕາມແກນຂວາງເພື່ອໃຫ້ຍັງເບິ່ງເຫັນໄດ້. |
| `padding` | `number` | `0` | ໄລຍະຫ່າງຈາກຂອບເຂດການຊົນ. |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | ຂອບເຂດການກວດຈັບການຊົນ. |
| `strategy` | `"absolute" \| "fixed"` | automatic | ອັດຕະໂນມັດ: `absolute`, ຫຼື `fixed` ສຳລັບຕົວຍຶດແບບ fixed/sticky. |
| `autoUpdate` | `boolean` | `true` | ຈັດຕຳແໜ່ງໃໝ່ເມື່ອເລື່ອນ, ປັບຂະໜາດ ແລະ ປ່ຽນ layout. |
| `arrow` | `{ element, size?, padding? } \| null` | — | ສະເພາະ Popover ແລະ Tooltip; ທ່ານເປັນເຈົ້າຂອງອົງປະກອບລູກສອນ. |
| `animation` | `boolean \| AnimationConfig` | — | ປິດໄວ້ ເວັ້ນເສຍແຕ່ຈະສົ່ງ `true` ຫຼື config. |
| `dir` | `"ltr" \| "rtl"` | — | ນຳໃຊ້ກັບອົງປະກອບ content. |
| `dismissOnEscape` | `boolean` | `true` | ປິດເມື່ອກົດ Escape (ສະເພາະຊັ້ນເທິງສຸດ). |
| `dismissOnOutsidePress` | `boolean` | `true` | ປິດເມື່ອກົດປຸ່ມຫຼັກດ້ານນອກ. |
| `modal` | `boolean` | `true` | ສະເພາະ Dialog: ພື້ນຫຼັງ inert, ກັກໂຟກັສ, ລັອກການເລື່ອນ. |
| `lockScroll` | `boolean` | `true` | ສະເພາະ Dialog, ໃນຂະນະທີ່ `modal` ເປີດຢູ່. |
| `trapFocus` | `boolean` | `modal` | Dialog ຕາມຄ່າ `modal`; Popover ຄ່າເລີ່ມຕົ້ນແມ່ນ `false`. |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: container ເມື່ອເປັນ modal. ContextMenu: ລາຍການທຳອິດ. Popover: ບໍ່ມີ. |
| `finalFocus` | `Element \| null` | — | ບ່ອນທີ່ໂຟກັສກັບຄືນເມື່ອປິດ; ຄ່າເລີ່ມຕົ້ນແມ່ນ trigger. |
| `restoreFocus` | `boolean` | `true` | ກູ້ຄືນໂຟກັສເມື່ອປິດ. |
| `delay` | `number` | `500` | ສະເພາະ Tooltip: ຄວາມໜ່ວງກ່ອນເປີດເປັນມິລິວິນາທີ. |
| `closeDelay` | `number` | `100` | ສະເພາະ Tooltip: ຄວາມໜ່ວງກ່ອນປິດເປັນມິລິວິນາທີ. |
| `hoverableContent` | `boolean` | `true` | ສະເພາະ Tooltip: ເປີດຄ້າງໄວ້ໃນຂະນະທີ່ຕົວຊີ້ຢູ່ເທິງ content. |
| `labelledBy` / `describedBy` | `string` | — | ສະເພາະ Dialog: id ສຳລັບ `aria-labelledby` / `aria-describedby`. |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover ແລະ Dialog: ສະຫຼັບເປີດ/ປິດເມື່ອຄລິກ trigger. |
| `...` | — | — | ບໍ່ມີການສົ່ງຕໍ່ແອັດທຣິບິວອື່ນ; ໃຫ້ຕັ້ງຄ່າເທິງອົງປະກອບຂອງທ່ານເອງ. |

Controller ຈະຕັ້ງຄ່າ `role`, `aria-expanded`, `aria-controls`, `aria-haspopup`, `hidden` ແລະ `data-state` ສຳລັບປະເພດທີ່ເລືອກ. ການກົດ Escape ແລະ ການກົດດ້ານນອກຈະສົ່ງເຖິງສະເພາະຊັ້ນເທິງສຸດເທົ່ານັ້ນ.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | ການສະແດງຜົນປັດຈຸບັນ (ອ່ານຢ່າງດຽວ). |
| `contentId` | `string` | — | Id ທີ່ກຳນົດໃຫ້ກັບອົງປະກອບ content. |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | ປ່ຽນການສະແດງຜົນ ແລະ ເອີ້ນ `onOpenChange`. |
| `openAt(point, reason?)` | `void` | — | ContextMenu: ເປີດທີ່ `{ x, y }`; `null` ຈະຍຶດຕິດກັບ trigger. |
| `setOpen(open)` | `void` | — | ສະທ້ອນສະຖານະທີ່ຄວບຄຸມໂດຍບໍ່ເອີ້ນ `onOpenChange`. |
| `setOptions(patch)` | `void` | — | ອັບເດດຕົວເລືອກຫຼັງຈາກສ້າງແລ້ວ. |
| `update()` | `Promise<PositionerResult \| null>` | — | ວັດແທກໃໝ່; ຄືນຄ່າ `null` ໃນຂະນະທີ່ປິດຢູ່. |
| `subscribe(listener)` | `() => void` | — | ເອີ້ນທັນທີ ແລະ ທຸກຄັ້ງທີ່ປ່ຽນແປງພ້ອມ `{ isOpen, placement, point }`. |
| `destroy()` | `void` | — | Idempotent; ລຶບ listener ແລະ ກູ້ຄືນແອັດທຣິບິວ. |

### Animation configuration

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | ຕັ້ງເປັນ `false` ເພື່ອປິດ animation. |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` ຂະຫຍາຍອອກຈາກຂອບຕົວຍຶດ; `custom` ຈະຖືກອະນຸມານເມື່ອຕັ້ງຄ່າ `custom`. |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | ທິດທາງການເຄື່ອນທີ່; `auto` ຕາມ placement ທີ່ໄດ້ຮັບການແກ້ໄຂແລ້ວ. |
| `duration` | `number` | `160` | ມິລິວິນາທີ. |
| `delay` | `number` | `0` | ມິລິວິນາທີ. |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`, `linear`, ຫຼື CSS timing function ໃດກໍໄດ້. |
| `custom` | `{ enter, exit } \| keyframes` | — | ຄລາສ CSS ຫຼື Web Animations keyframes (array ຫຼື function). |
| `...` | — | — | ສົ່ງ `true` ເພື່ອໃຊ້ຄ່າເລີ່ມຕົ້ນ. ຂາອອກຈະຫຼິ້ນຂາເຂົ້າແບບປີ້ນກັບ; reduced motion ຈະຮັກສາໄວ້ສະເພາະ opacity. |

## Lifecycle

- ສ້າງ positioner ແລະ controller ສະເພາະໃນບຣາວເຊີເທົ່ານັ້ນ, ຫຼັງຈາກທີ່ອົງປະກອບມີຢູ່ແລ້ວ.
- ເອີ້ນ `update()` ຫຼື `setOptions()` ໃນຂະນະທີ່ mount ຢູ່; ທັງສອງປອດໄພທີ່ຈະເອີ້ນຊ້ຳ.
- ເອີ້ນ `dispose()` ຫຼື `destroy()` ເມື່ອຖອດຖອນ. ທັງສອງແມ່ນ idempotent, ດັ່ງນັ້ນການເອີ້ນສອງຄັ້ງ ຫຼື ການເລີ່ມຕົ້ນຄັ້ງທີສອງຈະບໍ່ເຮັດຫຍັງ.
- ການ import ແພັກເກດແມ່ນປອດໄພໃນລະຫວ່າງ SSR; `createOverlayController` ຈະໂຍນ error ເມື່ອບໍ່ມີ DOM.

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` ຫຼື `"closed"`. |
| `data-open` / `data-closed` | Content | ຕົວຊີ້ບອກການມີຢູ່ສຳລັບ CSS selector. |
| `data-side` / `data-align` / `data-placement` | Content | Placement ສຸດທ້າຍຫຼັງຈາກ flip ແລະ shift. |
| `data-animating` | Content | `"enter"` ຫຼື `"exit"` ໃນຂະນະທີ່ animation ກຳລັງເຮັດວຽກ. |
| `--overlay-transform-origin` | Content | ຈຸດກຳເນີດທີ່ຂອບຕົວຍຶດສຳລັບ animation ທີ່ໃຊ້ class. |
| `--overlay-arrow-*` | Panel or ancestor | ສີພື້ນຫຼັງ, ຄວາມໜາຂອບ ແລະ ສີຂອບຂອງລູກສອນ. |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## License

MIT © Zealakit
