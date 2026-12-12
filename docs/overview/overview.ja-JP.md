# Zealakit Overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/overview/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Vanilla TypeScript、React、Vue、Svelte 向けの popover、tooltip、dialog、context menu を構築するための headless オーバーレイプリミティブです。

- **Core (`@zealakit/overlay`)** — 配置、レイヤー、フォーカス、DOM コントローラーを担うフレームワーク非依存のカーネル。npm に公開されており、直接（headless）またはアダプター経由で利用できます。
- **アダプター** — React コンポーネント、Vue composable、Svelte コントローラーと action、Vanilla コントローラー。
- **SSR セーフ** — パッケージをインポートしてもブラウザーのグローバル変数には一切触れません。

Overlay は配置、レイヤー管理、閉じ動作、フォーカス、アクセシビリティ属性のみを扱います。スタイル、テーマ、フォームコントロールは含みません。

> **Note**
> Overlay は Popover、Tooltip、Dialog、ContextMenu に特化した headless プリミティブ集です。CSS を含まずスタイル付きマークアップも描画しないため、見た目はすべて自分で制御できます。Select、Combobox、DatePicker、DropdownMenu、Menubar、command palette は実装されていません。
>
> Overlay は完全な UI ライブラリやデザインシステムの代替ではありません。大規模な UI キットを導入せずにアクセシブルなオーバーレイプリミティブが必要な場合や、既存ライブラリのオーバーレイを再スタイリングしにくい場合に使用してください。

## Packages

| Package | Framework/Runtime | Documentation |
| --- | --- | --- |
| `@zealakit/overlay` | Headless コア（フレームワーク非依存） | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) |
| `@zealakit/overlay-vanilla` | Vanilla JS / TS | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) |
| `@zealakit/overlay-react` | React 18 / 19 | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) |
| `@zealakit/overlay-vue` | Vue 3.5+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) |
| `@zealakit/overlay-svelte` | Svelte 5.20+ | [Overview](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) |

`@zealakit/overlay`、`@zealakit/ui-engine`、およびお使いのフレームワーク用アダプターをインストールしてください（headless 利用の場合は `@zealakit/overlay` + `@zealakit/ui-engine`）。フレームワークのランタイムはアプリ側がすでに提供します。アダプター間でランタイムは共有されません。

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

すべてのパッケージは `@zealakit/ui-engine`（アダプターは `@zealakit/overlay` も）を **peer** として宣言しています。すべての Zealakit パッケージが単一のレイヤースタック、フォーカススタック、live region を共有できるよう、アプリごとに 1 度だけインストールしてください。Overlay 自体にランタイム依存はなく、エンジンをバンドルすることもありません。

## Examples

[`examples/`](https://github.com/zealakit/overlay/blob/main/examples) フォルダーには Vanilla、React、Vue、Svelte、Next.js、Astro 向けの実行可能な統合プロジェクトがあります。ビルド済みのワークスペースパッケージをインポートするため、先にビルドしてください。

```bash
pnpm install
pnpm build
pnpm dev:vanilla   # or dev:react, dev:vue, dev:svelte, dev:nextjs, dev:astro
```

## Agent Skills

お使いのフレームワーク向け統合スキルをエージェントの skills ディレクトリに追加してください。

- [Overlay React](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) — コンポーネント、制御された状態、スタイリング、Next.js のルール。
- [Overlay Vue](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md) — コンポーネント、`v-model` 状態、composable、Nuxt のルール。
- [Overlay Svelte](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) — コンポーネント、`bind:open` 状態、コントローラー、SvelteKit のルール。
- [Overlay Vanilla](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) — `data-*` マークアップ、コントローラー、ライフサイクルのルール。

## License

MIT © Zealakit
