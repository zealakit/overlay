# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Các primitive overlay headless để xây popover, tooltip, dialog và context menu bằng Vanilla TypeScript, React, Vue và Svelte.

- **Core (`@zealakit/overlay`)** — kernel không phụ thuộc framework cho định vị, layer, focus và DOM controller, được publish lên npm để dùng trực tiếp (headless) hoặc qua adapter.
- **Adapter** — component React, composable Vue, controller và action Svelte, controller Vanilla.
- **An toàn SSR** — import package không bao giờ chạm vào biến toàn cục của trình duyệt.

Overlay chỉ xử lý định vị, phân lớp, đóng, focus và thuộc tính truy cập. Nó không kèm style, theme hay form control.

> **Note**
> Overlay là bộ primitive headless tập trung cho Popover, Tooltip, Dialog và ContextMenu. Không kèm CSS và không render markup có kiểu dáng, nên mọi quyết định visual đều thuộc về bạn. Select, Combobox, DatePicker, DropdownMenu, Menubar và command palette chưa được triển khai.
>
> Overlay không phải là bản thay thế cho một UI library hay design system đầy đủ. Hãy dùng khi bạn cần các primitive overlay có accessibility mà không phải kéo theo một bộ UI lớn, hoặc khi overlay trong thư viện hiện tại khó restyle.

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Core headless (không phụ thuộc framework) | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) |

Cài `@zealakit/overlay`, `@zealakit/ui-engine` và adapter cho framework của bạn (hoặc chỉ `@zealakit/overlay` + `@zealakit/ui-engine` để dùng headless). Ứng dụng đã có sẵn framework runtime. Các adapter không chia sẻ runtime với nhau.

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

Mọi gói đều khai báo `@zealakit/ui-engine` (và các adapter khai báo `@zealakit/overlay`) là **peer**: cài một lần cho toàn app để mọi gói Zealakit dùng chung một layer stack, một focus stack và một live region. Bản thân overlay không có runtime dependency và không bundle engine.

## Examples

Thư mục [`examples/`](https://github.com/zealakit/overlay/blob/main/examples) chứa các dự án tích hợp chạy được cho Vanilla, React, Vue, Svelte, Next.js và Astro. Chúng import package workspace đã build, nên hãy build trước.

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

Thêm skill tích hợp cho framework của bạn vào thư mục skills của agent:

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — component, controlled state, styling và quy tắc Next.js.
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — component, v-model state, composable và quy tắc Nuxt.
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — component, bind:open state, controller và quy tắc SvelteKit.
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — markup data-*, controller và lifecycle.

## License

MIT © Zealakit
