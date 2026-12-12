# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Headless overlay primitives ສຳລັບສ້າງ popover, tooltip, dialog ແລະ context menu ໃນ Vanilla TypeScript, React, Vue ແລະ Svelte.

- **Core (`@zealakit/overlay`)** — ແກນກາງ (kernel) ທີ່ບໍ່ຂຶ້ນກັບເຟຣມເວີກ ສຳລັບການຈັດຕຳແໜ່ງ, layer, ໂຟກັສ ແລະ DOM controller, ເຜີຍແຜ່ໃນ npm ແລະ ສາມາດໃຊ້ໂດຍກົງ (headless) ຫຼື ຜ່ານ adapter.
- **Adapters** — ຄອມໂພເນັນ React, composables Vue, controllers ແລະ actions Svelte, ແລະ controllers Vanilla.
- **ປອດໄພສຳລັບ SSR** — ການ import ແພັກເກັດຈະບໍ່ແຕະຕ້ອງຕົວປ່ຽນ global ຂອງບຣາວເຊີເລີຍ.

Overlay ຈັດການສະເພາະການຈັດຕຳແໜ່ງ, ການແບ່ງຊັ້ນ, ການປິດ, ໂຟກັສ ແລະ ຄຸນສົມບັດການເຂົ້າເຖິງ (accessibility). ມັນບໍ່ມີສະຕາຍ, ທີມ ຫຼື form controls.

> **Note**
> Overlay ແມ່ນຊຸດ primitive ແບບ headless ທີ່ເນັ້ນສະເພາະ Popover, Tooltip, Dialog ແລະ ContextMenu. ມັນບໍ່ມີ CSS ແລະ ບໍ່ render markup ທີ່ມີສະຕາຍ, ດັ່ງນັ້ນທ່ານຈຶ່ງຄວບຄຸມຮູບລັກສະນະໄດ້ເຕັມທີ່. Select, Combobox, DatePicker, DropdownMenu, Menubar ແລະ command palette ຍັງບໍ່ໄດ້ຖືກພັດທະນາ.
>
> Overlay ບໍ່ແມ່ນສິ່ງທີ່ມາທົດແທນ UI library ຫຼື design system ເຕັມຮູບແບບ. ໃຊ້ມັນເມື່ອທ່ານຕ້ອງການ overlay primitives ທີ່ມີ accessibility ໂດຍບໍ່ຕ້ອງໃຊ້ຊຸດໃຫຍ່, ຫຼື ເມື່ອ overlay ໃນ library ປັດຈຸບັນຂອງທ່ານປັບສະຕາຍຍາກ.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Headless core (ບໍ່ຂຶ້ນກັບເຟຣມເວີກ) | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) |

ຕິດຕັ້ງ `@zealakit/overlay`, `@zealakit/ui-engine` ແລະ adapter ຂອງເຟຣມເວີກທ່ານ (ຫຼື `@zealakit/overlay` + `@zealakit/ui-engine` ສຳລັບການໃຊ້ແບບ headless). ແອັບຂອງທ່ານມີ framework runtime ຢູ່ແລ້ວ. ບໍ່ມີການແບ່ງປັນ runtime ລະຫວ່າງ adapters.

## Installation

```bash
# Headless core only
pnpm add @zealakit/overlay @zealakit/ui-engine

# Framework adapters (3-piece install: core + adapter + engine)
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

ທຸກແພັກເກັດປະກາດ `@zealakit/ui-engine` (ແລະ adapters ປະກາດ `@zealakit/overlay`) ເປັນ **peer**: ຕິດຕັ້ງຄັ້ງດຽວຕໍ່ແອັບ ເພື່ອໃຫ້ທຸກແພັກເກັດ Zealakit ໃຊ້ layer stack, focus stack ແລະ live region ອັນດຽວກັນ. ຕົວ Overlay ເອງບໍ່ມີ runtime dependencies ແລະ ບໍ່ bundle engine.

## Examples

ໂຟນເດີ [`examples/`](https://github.com/zealakit/overlay/blob/main/examples) ມີໂປຣເຈັກຕົວຢ່າງການເຊື່ອມຕໍ່ທີ່ສາມາດຣັນໄດ້ສຳລັບ Vanilla, React, Vue, Svelte, Next.js ແລະ Astro. ພວກມັນ import ແພັກເກັດ workspace ທີ່ຄອມພາຍແລ້ວ, ດັ່ງນັ້ນໃຫ້ build ກ່ອນ.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

ເພີ່ມ skill ການເຊື່ອມຕໍ່ສຳລັບເຟຣມເວີກຂອງທ່ານໃສ່ໂຟນເດີ skills ຂອງ agent:

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — ຄອມໂພເນັນ, controlled state, styling ແລະ ກົດລະບຽບ Next.js.
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — ຄອມໂພເນັນ, ສະຖານະ `v-model`, composables ແລະ ກົດລະບຽບ Nuxt.
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — ຄອມໂພເນັນ, ສະຖານະ `bind:open`, controllers ແລະ ກົດລະບຽບ SvelteKit.
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — ມາກອັບ `data-*`, controllers ແລະ ກົດລະບຽບ lifecycle.

## License

MIT © Zealakit
