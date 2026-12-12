# @zealakit/overlay-svelte

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Svelte 5.20 以降向けのヘッドレスな Popover、Tooltip、Dialog、ContextMenu コンポーネントです。コンパウンドコンポーネント、配置、レイヤー別の閉じ処理、フォーカス管理、および低レベルのコントローラーとアクションを提供します。視覚的なスタイルはすべてユーザー側で制御します。

各パーツは `class`、`style`、および以下の `data-*` フックでスタイル設定します。閉じている間、コンテンツは `hidden` として DOM に残り、コントローラーが `hidden` を管理するため自分でバインドしないでください。`animation` を有効にすると、終了アニメーションが終わるまでコンテンツは表示されたままになります。

> **Note**
> Overlay は、Popover、Tooltip、Dialog、ContextMenu のための焦点を絞ったヘッドレスプリミティブ集です。CSS を同梱せずスタイル付きマークアップもレンダリングしないため、見た目を完全にコントロールできます。Select、Combobox、DatePicker、DropdownMenu、Menubar、コマンドパレットは実装されていません。
>
> Overlay はフル機能の UI ライブラリやデザインシステムの代替ではありません。大きなキットを導入せずにアクセシブルなオーバーレイプリミティブが必要な場合や、現在のライブラリのオーバーレイが再スタイルしづらい場合に使用してください。

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-svelte @zealakit/ui-engine

# or npm, yarn, ...
```

ピア依存関係: `svelte` `^5.20.0`（Svelte アプリ側で提供済み）、および `@zealakit/overlay` と `@zealakit/ui-engine`。Svelte 5 専用、ESM 専用です。コンポーネント、コントローラー、アクションは単一エントリー `@zealakit/overlay-svelte` を共有します。コンポーネントは `.svelte` ファイルとして配布されるため、`@sveltejs/vite-plugin-svelte` を備えた Vite を使用してください（SvelteKit には含まれています）。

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
| `open` | `boolean` | — | 制御された表示状態。`bind:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、trigger を無視します。 |
| `placement` | `Placement` | `"bottom-start"`（Tooltip は `"top"`） | 辺と任意の `-start` または `-end`。 |
| `offset` / `alignOffset` | `number` | `0` | 主軸の間隔と交差軸のオフセット（ピクセル単位）。 |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | 衝突処理、およびスクロールとリサイズ時の再配置。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーの場合は `fixed`。 |
| `dir` | `"ltr" \| "rtl"` | — | content 要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部でのプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータルし、要素を渡すとそのコンテナーを選び、`false` はその場にレンダリングします。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `arrow` | `boolean` | `false` | 矢印パーツを配置します。content 内に矢印コンポーネントをレンダリングしてください。 |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | 矢印の辺の長さとポップアップ端からの間隔（ピクセル単位）。 |
| `trapFocus` | `boolean` | `false` | このレイヤーが最前面にある間フォーカスを閉じ込めます。 |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | 開いたときにフォーカスが移動する先。デフォルトでは移動しません。 |
| `restoreFocus` | `boolean` | `true` | 内部から閉じたときにフォーカスを trigger に戻します。 |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | 変更のたびに呼ばれます。`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic` です。children スニペットは `{ open }` を受け取り、他の props は転送されません。 |

> モーダル Dialog の内部では、Popover や Tooltip は `document.body` ではなく Dialog のコンテンツ要素へポータルされるため、Dialog のフォーカストラップに含まれます。その場合、Dialog のスタイルと `overflow` が適用されます。明示的なターゲットの指定やポータルの無効化は尊重されます。

ルートは要素をレンダリングしません。状態を所有して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーがスローされます。

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | レンダリングするタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素に転送されます。`type="button"`、`aria-expanded` を設定し、開いている間は `aria-controls` を設定します。 |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | レンダリングするタグ。 |
| `...attrs` | `HTMLAttributes` | — | content の `div` に転送されます。`role` やフォーカストラップは追加されません。`PopoverTitle` と `PopoverDescription` が `aria-labelledby` と `aria-describedby` を接続します。 |

`PopoverHeader`、`PopoverTitle`、`PopoverDescription`、`PopoverClose`、`PopoverArrow` は `as` を受け取り、残りの属性を転送します。`PopoverClose` はポップオーバーを閉じます。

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
| `enabled` | `boolean` | `true` with a config | アニメーションを無効にするには `false` を設定します。 |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` はアンカーの端から広がります。`custom` を設定すると `custom` が推論されます。 |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | 移動方向。`auto` は解決された placement に従います。 |
| `duration` | `number` | `160` | ミリ秒。 |
| `delay` | `number` | `0` | ミリ秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear`、または任意の CSS タイミング関数。 |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS クラスまたは Web Animations キーフレーム（配列または関数）。 |
| `...` | — | — | デフォルトを使う場合は `true` を渡します。終了時は開始を逆再生し、視差効果を減らす設定では不透明度のみを保持します。 |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

各パーツは適切なデフォルトタグをレンダリングします。変更するには `as` を渡します（例: 無効化されたボタンをフォーカス可能な要素で包む `as="span"`）。パーツは自身の id、ARIA 属性、および ref を保持します。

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
| `open` | `boolean` | — | 制御された表示状態。`bind:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、trigger を無視します。 |
| `placement` | `Placement` | `"bottom-start"`（Tooltip は `"top"`） | 辺と任意の `-start` または `-end`。 |
| `offset` / `alignOffset` | `number` | `0` | 主軸の間隔と交差軸のオフセット（ピクセル単位）。 |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | 衝突処理、およびスクロールとリサイズ時の再配置。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーの場合は `fixed`。 |
| `dir` | `"ltr" \| "rtl"` | — | content 要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部でのプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータルし、要素を渡すとそのコンテナーを選び、`false` はその場にレンダリングします。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `arrow` | `boolean` | `false` | 矢印パーツを配置します。content 内に矢印コンポーネントをレンダリングしてください。 |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | 矢印の辺の長さとポップアップ端からの間隔（ピクセル単位）。 |
| `delay` | `number` | `500` | ホバーで開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | ポインターまたはフォーカスが離れてから閉じるまでの遅延。 |
| `hoverableContent` | `boolean` | `true` | ポインターが content 上にある間は開いたままにします。 |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | 変更のたびに呼ばれます。`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic` です。children スニペットは `{ open }` を受け取り、他の props は転送されません。 |

ルートは要素をレンダリングしません。状態を所有して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーがスローされます。

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | レンダリングするタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素に転送されます。開いている間は `aria-describedby` が付与されます。クリックすると閉じますが、開くことはありません。 |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | レンダリングするタグ。 |
| `...attrs` | `HTMLAttributes` | — | `role="tooltip"` とともに content の `div` に転送されます。コンテンツはフォーカス不可です。 |

ホバーは `delay` 後に開き、フォーカスは即座に開き、Escape または外部の押下で閉じます。タッチによるホバーは無視されます。`TooltipArrow` は `as` を受け取り、残りの属性を転送します。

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

`Tooltip` は Popover と同じ `animation` オプションを受け取ります。`true` または `{ duration: 160 }` のような設定を渡してください。[Popover のオプション](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md#popover)を参照してください。

### `as`

各パーツは適切なデフォルトタグをレンダリングします。変更するには `as` を渡します（例: 無効化されたボタンをフォーカス可能な要素で包む `as="span"`）。パーツは自身の id、ARIA 属性、および ref を保持します。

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
| `open` | `boolean` | — | 制御された表示状態。`bind:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、trigger を無視します。 |
| `placement` | `Placement` | — | ダイアログはアンカー配置されません。 |
| `dir` | `"ltr" \| "rtl"` | — | content 要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部でのプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータルし、要素を渡すとそのコンテナーを選び、`false` はその場にレンダリングします。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `modal` | `boolean` | `true` | モーダル: `aria-modal`、フォーカス閉じ込め、背景の inert 化、スクロールロック。 |
| `lockScroll` | `boolean` | `modal` | 開いている間、ドキュメントのスクロールをロックします。 |
| `trapFocus` | `boolean` | `modal` | このレイヤーが最前面にある間フォーカスを閉じ込めます。 |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | モーダル時は `"container"` | 開いたときにフォーカスが移動する先。`null` はフォーカスをその場に維持します。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | 変更のたびに呼ばれます。`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic` です。children スニペットは `{ open }` を受け取り、他の props は転送されません。 |

ルートは要素をレンダリングしません。状態を所有して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーがスローされます。

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"button"` | レンダリングするタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素に転送されます。`aria-haspopup="dialog"`、`aria-expanded`、および `aria-controls` を設定します。 |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | レンダリングするタグ。 |
| `...attrs` | `HTMLAttributes` | — | `role="dialog"` とともに content の `div` に転送されます。アクセシブルな名前を付けるために `DialogTitle` または `aria-label` を追加してください。 |

`DialogBackdrop` は viewport と content をラップするため、backdrop、viewport、content は一体としてポータルおよび切り替えが行われます。`DialogHeader` と `DialogFooter` はレイアウト用ラッパーです。`DialogTitle` と `DialogDescription` は `aria-labelledby` と `aria-describedby` を接続します。`DialogClose` はダイアログを閉じます。すべて `as` を受け取ります。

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

`Dialog` は Popover と同じ `animation` オプションを受け取ります。`true` または `{ duration: 160 }` のような設定を渡してください。[Popover のオプション](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md#popover)を参照してください。

### `as`

各パーツは適切なデフォルトタグをレンダリングします。変更するには `as` を渡します（例: 無効化されたボタンをフォーカス可能な要素で包む `as="span"`）。パーツは自身の id、ARIA 属性、および ref を保持します。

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
| `open` | `boolean` | — | 制御された表示状態。`bind:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、trigger を無視します。 |
| `placement` | `Placement` | `"bottom-start"`（Tooltip は `"top"`） | 辺と任意の `-start` または `-end`。 |
| `offset` / `alignOffset` | `number` | `0` | 主軸の間隔と交差軸のオフセット（ピクセル単位）。 |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | 衝突処理、およびスクロールとリサイズ時の再配置。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーの場合は `fixed`。 |
| `dir` | `"ltr" \| "rtl"` | — | content 要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部でのプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータルし、要素を渡すとそのコンテナーを選び、`false` はその場にレンダリングします。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `onOpenChange` / `children` | `(open, reason) => void` / `Snippet` | — | 変更のたびに呼ばれます。`reason` は `trigger`、`escape-key`、`outside-press`, `reference-press`、`select`、または `programmatic` です。children スニペットは `{ open }` を受け取り、他の props は転送されません。 |

ルートは要素をレンダリングしません。状態を所有して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーがスローされます。

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | レンダリングするタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素に転送されます。`tabindex="0"` を設定します。右クリック、Context Menu キー、Shift+F10 でメニューが開きます。 |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string` | `"div"` | レンダリングするタグ。 |
| `...attrs` | `HTMLAttributes` | — | `role="menu"` とともに content の `div` に転送されます。矢印キー、Home、End、先行入力でフォーカスが移動します。メニューはフォーカスを閉じ込めません。 |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | キーボードナビゲーションでスキップされ、アクティブになりません。 |
| `closeOnSelect` | `boolean` | `true` | 選択後もメニューを開いたままにするには `false` を設定します。 |
| `as` | `string` | `"div"` | レンダリングするタグ。 |
| `onselect` | `(event: MouseEvent) => void` | — | クリックまたはキーボードでのアクティブ化時に呼ばれます。項目は `role="menuitem"`、`aria-disabled`、`data-disabled` をレンダリングし、その他の属性は転送されます。 |

`ContextMenuGroup`、`ContextMenuLabel`、`ContextMenuSeparator`、`ContextMenuShortcut` は構造用コンポーネントです。サブメニュー、チェックボックス項目、ラジオ項目はこのパッケージには含まれていません。それらには React を使用してください。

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

`ContextMenu` は Popover と同じ `animation` オプションを受け取ります。`true` または `{ duration: 160 }` のような設定を渡してください。[Popover のオプション](https://github.com/zealakit/overlay/blob/main/docs/packages/svelte/overview.ja-JP.md#popover)を参照してください。

### `as`

各パーツは適切なデフォルトタグをレンダリングします。変更するには `as` を渡します（例: 無効化されたボタンをフォーカス可能な要素で包む `as="span"`）。パーツは自身の id、ARIA 属性、および ref を保持します。

## Controllers and actions

コンポーネントはこれらの低レベル API 上に構築されています。独自のマークアップが必要な場合は直接使用してください。

| Export | Purpose |
| --- | --- |
| `createPopover(options)` / `createTooltip(options)` / `createDialog(options)` / `createContextMenu(options)` | 共有オーバーレイコントローラー上のコントローラー。 |
| `createPositioner(options)` | 最新位置の readable ストアと `update`、`setOptions`、`dispose`。 |
| `createLayer(options)` | `{ id, isTopmost, handle }` の readable ストア。 |
| `use:floating` | `reference` に対してノードを配置します。 |
| `use:layer` | レイヤースタックにノードを登録します。 |
| `use:overlay` | `floating` と `layer` の開閉合成。 |
| `use:outsideInteraction` / `use:escapeKey` / `use:portal` | スタンドアロンの外部押下、Escape、ポータルアクション。 |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | コアから再エクスポートされたフォーカスプリミティブ。 |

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
| `trigger` | `HTMLElement` | **required** | オーバーレイのアンカーおよび呼び出し元となる要素。 |
| `content` | `HTMLElement` | **required** | ユーザーが所有するフローティング要素。コントローラーが `hidden` と `data-state` を切り替えます。 |
| `backdrop` | `HTMLElement \| null` | — | Dialog の backdrop 要素。 |
| `open` | `boolean` | — | 制御された表示状態。外部状態は `setOpen()` で反映します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `onOpenChange` | `(open, reason) => void` | — | ユーザー操作またはプログラムによる変更のたびに呼ばれます。 |
| `onSelect` | `(item, event) => void` | — | ContextMenu 専用: 項目がアクティブ化されました。 |
| `portal` | `Element \| null` | — | 開いている間、content（および backdrop）をここへ移動します。 |
| `stack` | `LayerStack` | per-document | 明示的なレイヤースタックを共有します。 |
| `parentLayer` | `LayerStackHandle \| null` | — | ネストされたオーバーレイの親レイヤー。 |
| `boundaries` | `(Element \| null)[]` | — | 内部として扱う追加の要素。 |
| `placement` | `Placement` | `"bottom-start"` | Tooltip のデフォルトは `top` です。Dialog はアンカー配置されません。 |
| `offset` | `number` | `0` | 主軸の間隔（ピクセル単位）。 |
| `alignOffset` | `number` | `0` | 交差軸のオフセット（ピクセル単位）。 |
| `flip` | `boolean` | `true` | 十分なスペースがない場合に反対側へ反転します。 |
| `shift` | `boolean` | `true` | 表示を維持するために交差軸に沿って移動します。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーの場合は `fixed`。 |
| `autoUpdate` | `boolean` | `true` | スクロール、リサイズ、レイアウト変更時に再配置します。 |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover と Tooltip 専用。矢印要素はユーザー側で用意します。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `dir` | `"ltr" \| "rtl"` | — | content 要素に適用されます。 |
| `dismissOnEscape` | `boolean` | `true` | Escape で閉じます（最前面レイヤーのみ）。 |
| `dismissOnOutsidePress` | `boolean` | `true` | 外部でのプライマリ押下で閉じます。 |
| `modal` | `boolean` | `true` | Dialog 専用: 背景の inert 化、フォーカス閉じ込め、スクロールロック。 |
| `lockScroll` | `boolean` | `true` | Dialog 専用、`modal` が有効な間。 |
| `trapFocus` | `boolean` | `modal` | Dialog は `modal` に従い、Popover のデフォルトは `false` です。 |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: モーダル時はコンテナー。ContextMenu: 最初の項目。Popover: なし。 |
| `finalFocus` | `Element \| null` | — | 閉じたときにフォーカスが戻る先。デフォルトは trigger。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `delay` | `number` | `500` | Tooltip 専用: 開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | Tooltip 専用: 閉じるまでの遅延（ミリ秒）。 |
| `hoverableContent` | `boolean` | `true` | Tooltip 専用: ポインターが content 上にある間は開いたままにします。 |
| `labelledBy` / `describedBy` | `string` | — | Dialog 専用: `aria-labelledby` / `aria-describedby` 用の id。 |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover と Dialog: trigger クリック時に切り替えます。 |
| `...` | — | — | 他の属性は転送されません。独自の要素に直接設定してください。 |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | 現在の表示状態（読み取り専用）。 |
| `contentId` | `string` | — | content 要素に割り当てられた id。 |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | 表示状態を変更し、`onOpenChange` を呼び出します。 |
| `openAt(point, reason?)` | `void` | — | ContextMenu: `{ x, y }` で開きます。`null` は trigger にアンカーします。 |
| `setOpen(open)` | `void` | — | `onOpenChange` を呼ばずに制御された状態を反映します。 |
| `setOptions(patch)` | `void` | — | 作成後にオプションを更新します。 |
| `update()` | `Promise<PositionerResult \| null>` | — | 再計測します。閉じている間は `null` に解決します。 |
| `subscribe(listener)` | `() => void` | — | 即座に、および変更のたびに `{ isOpen, placement, point }` で呼ばれます。 |
| `destroy()` | `void` | — | べき等です。リスナーを削除し、属性を復元します。 |

## Lifecycle

- コンポーネントはマウント後にコントローラーを作成し、コンポーネントとともに破棄します。SSR 中は何も実行されません。
- 手動コントローラーは `onMount` で作成し、`onDestroy` で `destroy()` を呼び出してください。べき等であるため、重複呼び出しや二重初期化は何も行いません。
- アクションはブラウザー内でのみ実行され、ノードが破棄されるとクリーンアップされます。
- レイヤーはドキュメントごとに参照カウントされた単一のスタックを共有します。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` または `"closed"`。 |
| `data-open` / `data-closed` | Content | CSS セレクター用の存在フラグ。 |
| `data-side` / `data-align` / `data-placement` | Content | flip と shift 後の解決済み placement。 |
| `data-animating` | Content | アニメーション実行中は `"enter"` または `"exit"`。 |
| `--overlay-transform-origin` | Content | クラスベースのアニメーション用アンカー端の原点。 |
| `--overlay-arrow-*` | パネルまたは祖先 | 矢印の背景、ボーダー幅、ボーダー色。 |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## SvelteKit

SvelteKit 専用のエントリーはありません。パッケージのインポートはサーバー側で安全であり、コンポーネントは SSR 中にコンテンツを `hidden` にしてマークアップをレンダリングします。

## Agent Skill

[Overlay Svelte skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-svelte.md) をエージェントの skills ディレクトリに追加して、このパッケージのコンポーネント、スタイル、アクセシビリティのルールに従わせることができます。

## License

MIT © Zealakit
