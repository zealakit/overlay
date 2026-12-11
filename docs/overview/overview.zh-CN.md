# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

无样式（headless）的 overlay 原语，用于在 Vanilla TypeScript、React、Vue 和 Svelte 中构建 popover、tooltip、dialog 和 context menu。

- **Core (`@zealakit/overlay`)** — 无框架依赖的内核，负责定位、layer、焦点和 DOM 控制器，已发布到 npm，可直接使用（headless）或配合适配器使用。
- **适配器** — React 组件、Vue composable、Svelte controller 与 action，以及 Vanilla controller。
- **SSR 安全** — 导入 package 不会访问浏览器全局对象。

Overlay 仅处理定位、分层、关闭、焦点和无障碍属性，不提供样式、主题或表单控件。

> **Note**
> Overlay 是一组专注的 headless 浮层原语，涵盖 Popover、Tooltip、Dialog 和 ContextMenu。它不附带 CSS，也不渲染带样式的标记，所有视觉细节都由你掌控。Select、Combobox、DatePicker、DropdownMenu、Menubar 和命令面板尚未实现。
>
> Overlay 不能替代完整的 UI 库或设计系统。当你需要无障碍的浮层基础组件、又不想引入大型 UI 套件，或现有库中的浮层组件难以重设样式时，可以使用它。

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Headless 核心（无框架依赖） | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) |

安装 `@zealakit/overlay`、`@zealakit/ui-engine` 与对应框架的适配器（或仅安装 `@zealakit/overlay` + `@zealakit/ui-engine` 用于 headless 场景）。应用已经提供框架运行时。适配器之间不共享运行时。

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

每个包都将 `@zealakit/ui-engine`（适配器还将 `@zealakit/overlay`）声明为 **peer** 依赖：每个 app 只安装一次，所有 Zealakit 包共享同一个 layer stack、focus stack 和 live region。overlay 本身没有运行时依赖，也不会打包 engine。

## Examples

[`examples/`](https://github.com/zealakit/overlay/blob/main/examples) 目录包含 Vanilla、React、Vue、Svelte、Next.js 和 Astro 的可运行集成项目。它们导入已编译的工作区 package，因此请先构建。

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

将对应框架的集成 skill 添加到 agent 的 skills 目录：

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — 组件、受控状态、样式和 Next.js 规则。
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — 组件、v-model 状态、composable 和 Nuxt 规则。
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — 组件、bind:open 状态、controller 和 SvelteKit 规则。
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — data-* 标记、controller 和生命周期。

## License

MIT © Zealakit
