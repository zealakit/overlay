# @zealakit/overlay-vue

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

Vue 向けのヘッドレスな Popover、Tooltip、Dialog、ContextMenu コンポーネント。コンパウンドコンポーネント、リアクティブな配置、レイヤー単位の閉じる制御、フォーカス管理、低レベルコンポーザブルを提供します。ビジュアルのスタイリングはすべて自由に行えます。

各パーツは `class`、`style`、および下記の `data-*` フックでスタイリングしてください。閉じている間、コンテンツは `hidden` として DOM に残り、コントローラーが `hidden` を管理するため自身でバインドしないでください。`animation` を指定すると終了アニメーションが終わるまでコンテンツは表示されたままになります。

> **Note**
> Overlay は Popover、Tooltip、Dialog、ContextMenu に特化したヘッドレスプリミティブ集です。CSS を含まず、スタイル付きマークアップも描画しないため、見た目を完全に制御できます。Select、Combobox、DatePicker、DropdownMenu、Menubar、コマンドパレットは実装されていません。
>
> Overlay はフル機能の UI ライブラリやデザインシステムの代替ではありません。大きなキットを導入せずにアクセシブルなオーバーレイプリミティブが必要な場合や、既存ライブラリのオーバーレイを再スタイリングしづらい場合に使用してください。

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vue @zealakit/ui-engine

# or npm, yarn, ...
```

ピア依存関係: `vue` `^3.5.0`（Vue アプリ側で既に提供されます）、および `@zealakit/overlay` と `@zealakit/ui-engine`。ESM のみ。コンポーネントはプレーンなレンダー関数のため、追加のビルド手順は不要です。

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
| `open` | `boolean` | — | 制御された表示状態。`v-model:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | 辺と任意の `-start` または `-end`。 |
| `offset` / `alignOffset` | `number` | `0` | 主軸の隙間と交差軸のオフセット（ピクセル単位）。 |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | 衝突処理と、スクロールおよびリサイズ時の再配置。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーでは `fixed`。 |
| `dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部のプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータル、要素指定でコンテナ選択、`false` はその場で描画。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフ。 |
| `arrow` | `boolean` | `false` | 矢印パーツを配置します。コンテンツ内に矢印コンポーネントを描画してください。 |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | 矢印の辺の長さとポップアップ端からの余白（ピクセル単位）。 |
| `trapFocus` | `boolean` | `false` | このレイヤーが最前面の間フォーカスを閉じ込めます。 |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | — | 開いたときにフォーカスが移る先；デフォルトはなし。 |
| `restoreFocus` | `boolean` | `true` | 内部から閉じたときにトリガーへフォーカスを戻します。 |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | 変更のたびに発火します；`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic`。デフォルトスロットは `{ open }` を受け取ります。 |

> モーダル Dialog の内部では、Popover や Tooltip は `document.body` ではなく Dialog のコンテンツ内にポータルされ、Dialog のフォーカストラップに含まれるようになります。その結果、Dialog のスタイルと `overflow` も適用されます。明示的なターゲット指定やポータルの無効化は尊重されます。

ルートは要素を描画しません。状態を保持して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーが投げられます。

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | 描画するタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素へ転送されます。`type="button"`、`aria-expanded`、および開いている間は `aria-controls` を設定します。 |

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | 描画するタグ。 |
| `...attrs` | `HTMLAttributes` | — | コンテンツの `div` へ転送されます。`role` やフォーカストラップは追加されません；`PopoverTitle` と `PopoverDescription` が `aria-labelledby` と `aria-describedby` を接続します。 |

`PopoverHeader`、`PopoverTitle`、`PopoverDescription`、`PopoverClose`、`PopoverArrow` は `as` を受け取り、残りの属性を転送します。`PopoverClose` はポップオーバーを閉じます。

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
| `enabled` | `boolean` | `true` with a config | アニメーションをオフにするには `false` を設定します。 |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` はアンカー端から広がります；`custom` が設定されると `custom` と推論されます。 |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | 移動方向；`auto` は解決された placement に従います。 |
| `duration` | `number` | `160` | ミリ秒。 |
| `delay` | `number` | `0` | ミリ秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear`、または任意の CSS タイミング関数。 |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS クラスまたは Web Animations キーフレーム（配列または関数）。 |
| `...` | — | — | デフォルトを使うには `true` を渡します。終了は開始を逆再生します；視差効果の軽減時は不透明度のみを保ちます。 |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

### `as`

各パーツは適切なデフォルトタグを描画します。変更するには `as` を渡してください（例: 無効化されたボタンをフォーカス可能な要素で包む場合の `as="span"`）。パーツは id、ARIA 属性、ref を保持します。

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
| `open` | `boolean` | — | 制御された表示状態。`v-model:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | 辺と任意の `-start` または `-end`。 |
| `offset` / `alignOffset` | `number` | `0` | 主軸の隙間と交差軸のオフセット（ピクセル単位）。 |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | 衝突処理と、スクロールおよびリサイズ時の再配置。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーでは `fixed`。 |
| `dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部のプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータル、要素指定でコンテナ選択、`false` はその場で描画。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフ。 |
| `arrow` | `boolean` | `false` | 矢印パーツを配置します。コンテンツ内に矢印コンポーネントを描画してください。 |
| `arrowSize` / `arrowPadding` | `number` | `8` / `0` | 矢印の辺の長さとポップアップ端からの余白（ピクセル単位）。 |
| `delay` | `number` | `500` | ホバーで開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | ポインターまたはフォーカスが離れてから閉じるまでの遅延。 |
| `hoverableContent` | `boolean` | `true` | ポインターがコンテンツ上にある間は開いたままにします。 |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | 変更のたびに発火します；`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic`。デフォルトスロットは `{ open }` を受け取ります。 |

ルートは要素を描画しません。状態を保持して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーが投げられます。

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | 描画するタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素へ転送されます。開いている間は `aria-describedby` が付与されます；クリックで閉じますが、クリックで開くことはありません。 |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | 描画するタグ。 |
| `...attrs` | `HTMLAttributes` | — | `role="tooltip"` を持つコンテンツの `div` へ転送されます。コンテンツはフォーカス不可です。 |

ホバーでは `delay` 後に開き、フォーカスでは即座に開き、Escape または外部押下で閉じます。タッチでのホバーは無視されます。`TooltipArrow` は `as` を受け取り、残りの属性を転送します。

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

`Tooltip` は Popover と同じ `animation` オプションを受け取ります：`true` または `{ duration: 160 }` のような設定を渡してください。[Popover オプション](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md#popover)を参照してください。

### `as`

各パーツは適切なデフォルトタグを描画します。変更するには `as` を渡してください（例: 無効化されたボタンをフォーカス可能な要素で包む場合の `as="span"`）。パーツは id、ARIA 属性、ref を保持します。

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
| `open` | `boolean` | — | 制御された表示状態。`v-model:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `placement` | `Placement` | — | ダイアログはアンカーされません。 |
| `dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部のプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータル、要素指定でコンテナ選択、`false` はその場で描画。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフ。 |
| `modal` | `boolean` | `true` | モーダル: `aria-modal`、フォーカス閉じ込め、背景の inert 化、スクロールロック。 |
| `lockScroll` | `boolean` | `modal` | 開いている間ドキュメントのスクロールをロックします。 |
| `trapFocus` | `boolean` | `modal` | このレイヤーが最前面の間フォーカスを閉じ込めます。 |
| `initialFocus` | `boolean \| "container" \| "first" \| Element \| null` | モーダル時は `"container"` | 開いたときにフォーカスが移る先；`null` はフォーカスをそのまま保ちます。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | 変更のたびに発火します；`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic`。デフォルトスロットは `{ open }` を受け取ります。 |

ルートは要素を描画しません。状態を保持して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーが投げられます。

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"button"` | 描画するタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素へ転送されます。`aria-haspopup="dialog"`、`aria-expanded`、`aria-controls` を設定します。 |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | 描画するタグ。 |
| `...attrs` | `HTMLAttributes` | — | `role="dialog"` を持つコンテンツの `div` へ転送されます。アクセシブルな名前のために `DialogTitle` または `aria-label` を追加してください。 |

`DialogBackdrop` はビューポートとコンテンツをラップするため、バックドロップ、ビューポート、コンテンツが 1 つの単位としてポータルおよび切り替えられます。`DialogHeader` と `DialogFooter` はレイアウト用ラッパーです；`DialogTitle` と `DialogDescription` は `aria-labelledby` と `aria-describedby` を接続します；`DialogClose` はダイアログを閉じます。すべて `as` を受け取ります。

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

`Dialog` は Popover と同じ `animation` オプションを受け取ります：`true` または `{ duration: 160 }` のような設定を渡してください。[Popover オプション](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md#popover)を参照してください。

### `as`

各パーツは適切なデフォルトタグを描画します。変更するには `as` を渡してください（例: 無効化されたボタンをフォーカス可能な要素で包む場合の `as="span"`）。パーツは id、ARIA 属性、ref を保持します。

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
| `open` | `boolean` | — | 制御された表示状態。`v-model:open` を使用します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `placement` | `Placement` | `"bottom-start"` (Tooltip `"top"`) | 辺と任意の `-start` または `-end`。 |
| `offset` / `alignOffset` | `number` | `0` | 主軸の隙間と交差軸のオフセット（ピクセル単位）。 |
| `flip` / `shift` / `autoUpdate` | `boolean` | `true` | 衝突処理と、スクロールおよびリサイズ時の再配置。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーでは `fixed`。 |
| `dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `dismissOnEscape` / `dismissOnOutsidePress` | `boolean` | `true` | Escape キーまたは外部のプライマリ押下で閉じます。 |
| `portal` | `boolean \| HTMLElement` | `true` | `true` は `document.body` にポータル、要素指定でコンテナ選択、`false` はその場で描画。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフ。 |
| `@update:open` / `@open-change` | `(open, reason) => void` | — | 変更のたびに発火します；`reason` は `trigger`、`escape-key`、`outside-press`、`reference-press`、`select`、または `programmatic`。デフォルトスロットは `{ open }` を受け取ります。 |

ルートは要素を描画しません。状態を保持して各パーツと共有するため、ルート外でパーツを使用すると明確なエラーが投げられます。

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | 描画するタグ。フォーカス可能な要素を使用してください。 |
| `...attrs` | `HTMLAttributes` | — | 要素へ転送されます。`tabindex="0"` を設定します；右クリック、Context Menu キー、Shift+F10 でメニューが開きます。 |

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `as` | `string \| Component` | `"div"` | 描画するタグ。 |
| `...attrs` | `HTMLAttributes` | — | `role="menu"` を持つコンテンツの `div` へ転送されます。矢印キー、Home、End、先行入力でフォーカスが移動します；メニューはフォーカスを閉じ込めません。 |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | キーボードナビゲーションでスキップされ、アクティブ化されません。 |
| `closeOnSelect` | `boolean` | `true` | 選択後もメニューを開いたままにするには `false` を設定します。 |
| `as` | `string \| Component` | `"div"` | 描画するタグ。 |
| `@select` | `(event: MouseEvent) => void` | — | クリックまたはキーボードでのアクティブ化時に呼ばれます。項目は `role="menuitem"`、`aria-disabled`、`data-disabled` を描画します；その他の属性は転送されます。 |

`ContextMenuGroup`、`ContextMenuLabel`、`ContextMenuSeparator`、`ContextMenuShortcut` は構造用コンポーネントです。サブメニュー、チェックボックス項目、ラジオ項目はこのパッケージには含まれません；それらには React を使用してください。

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

`ContextMenu` は Popover と同じ `animation` オプションを受け取ります：`true` または `{ duration: 160 }` のような設定を渡してください。[Popover オプション](https://github.com/zealakit/overlay/blob/main/docs/packages/vue/overview.ja-JP.md#popover)を参照してください。

### `as`

各パーツは適切なデフォルトタグを描画します。変更するには `as` を渡してください（例: 無効化されたボタンをフォーカス可能な要素で包む場合の `as="span"`）。パーツは id、ARIA 属性、ref を保持します。

## Composables

コンポーネントはこれらのコンポーザブルの上に構築されています。独自のマークアップが必要な場合は直接使用してください。

| Export | Purpose |
| --- | --- |
| `usePopover(options)` / `useTooltip(options)` / `useDialog(options)` / `useContextMenu(options)` | テンプレート ref 上で動作するコントローラーコンポーザブル。 |
| `useOverlayComponent(kind, options)` | 上記 4 つのコンポーザブルの汎用形式。 |
| `usePositioner(options)` | `shallowRef` の結果を返すリアクティブなポジショナー。 |
| `useLayer(options)` | マウント中にレイヤーを登録します；`parent` でネストします。 |
| `useOverlay(options)` | `usePositioner` と `useLayer` から構成された非制御の開閉状態。 |
| `useEscapeKey(handler, options?)` | `enabled` と `target` を持つ Escape リスナー。 |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | core から再エクスポートされたフォーカスプリミティブ。 |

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

コールバック以外のすべてのオプションは `ref` またはゲッター（`MaybeRefOrGetter`）を受け付けます。戻り値には `isOpen`（`Ref<boolean>`）、`controller`、`contentId`、`open()`、`close()`、`toggle()`、`setOpen()`、`update()`、`dispose()` が含まれます。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | オーバーレイのアンカー兼トリガーとなる要素。 |
| `content` | `HTMLElement` | **required** | あなたが所有するフローティング要素。コントローラーが `hidden` と `data-state` を切り替えます。 |
| `backdrop` | `HTMLElement \| null` | — | Dialog のバックドロップ要素。 |
| `open` | `boolean` | — | 制御された表示状態；外部状態を `setOpen()` で反映します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `onOpenChange` | `(open, reason) => void` | — | ユーザーまたはプログラムによる変更のたびに呼ばれます。 |
| `onSelect` | `(item, event) => void` | — | ContextMenu のみ: 項目がアクティブ化されました。 |
| `portal` | `Element \| null` | — | 開いている間、コンテンツ（およびバックドロップ）をここへ移動します。 |
| `stack` | `LayerStack` | per-document | 明示的なレイヤースタックを共有します。 |
| `parentLayer` | `LayerStackHandle \| null` | — | ネストされたオーバーレイ用の親レイヤー。 |
| `boundaries` | `(Element \| null)[]` | — | 内側として扱う追加要素。 |
| `placement` | `Placement` | `"bottom-start"` | Tooltip のデフォルトは `top`。Dialog はアンカーされません。 |
| `offset` | `number` | `0` | 主軸の隙間（ピクセル単位）。 |
| `alignOffset` | `number` | `0` | 交差軸のオフセット（ピクセル単位）。 |
| `flip` | `boolean` | `true` | 収まらない場合に反対側へ反転します。 |
| `shift` | `boolean` | `true` | 画面内に収まるよう交差軸に沿って移動します。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、fixed/sticky アンカーでは `fixed`。 |
| `autoUpdate` | `boolean` | `true` | スクロール、リサイズ、レイアウト変更時に再配置します。 |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover と Tooltip のみ；矢印要素はあなたが所有します。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフ。 |
| `dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `dismissOnEscape` | `boolean` | `true` | Escape で閉じます（最前面レイヤーのみ）。 |
| `dismissOnOutsidePress` | `boolean` | `true` | 外部のプライマリ押下で閉じます。 |
| `modal` | `boolean` | `true` | Dialog のみ: 背景の inert 化、フォーカス閉じ込め、スクロールロック。 |
| `lockScroll` | `boolean` | `true` | Dialog のみ、`modal` 有効時。 |
| `trapFocus` | `boolean` | `modal` | Dialog は `modal` に従います；Popover のデフォルトは `false`。 |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: モーダル時はコンテナ。ContextMenu: 最初の項目。Popover: なし。 |
| `finalFocus` | `Element \| null` | — | 閉じたときにフォーカスが戻る先；デフォルトはトリガー。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `delay` | `number` | `500` | Tooltip のみ: 開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | Tooltip のみ: 閉じるまでの遅延（ミリ秒）。 |
| `hoverableContent` | `boolean` | `true` | Tooltip のみ: ポインターがコンテンツ上にある間は開いたままにします。 |
| `labelledBy` / `describedBy` | `string` | — | Dialog のみ: `aria-labelledby` / `aria-describedby` 用の id。 |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover と Dialog: トリガーのクリックで開閉を切り替えます。 |
| `...` | — | — | その他の属性は転送されません；ご自身の要素に設定してください。 |

## Lifecycle

- レンダー時や SSR セットアップ時に DOM 操作は行われません；コントローラーは `onMounted` で作成されます。
- 各コンポーザブルは `onScopeDispose` で破棄されます；スコープ外では返された `dispose()` を呼び出してください。
- `dispose()` はべき等なので、2 回目の呼び出しや再マウントでも余計な処理は行われません。
- ネストされたオーバーレイはドキュメントごとに 1 つの参照カウント付きレイヤースタックを共有するため、Escape は最前面から順に閉じます。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` または `"closed"`。 |
| `data-open` / `data-closed` | Content | CSS セレクター用の存在フラグ。 |
| `data-side` / `data-align` / `data-placement` | Content | flip と shift 後の解決済み placement。 |
| `data-animating` | Content | アニメーション実行中は `"enter"` または `"exit"`。 |
| `--overlay-transform-origin` | Content | クラスベースアニメーション用のアンカー端原点。 |
| `--overlay-arrow-*` | Panel or ancestor | 矢印の背景、ボーダー幅、ボーダー色。 |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Nuxt

サーバー側でパッケージをインポートしても安全であり、オーバーレイのコンテンツはマウント後にのみインタラクティブになります。コントローラーを手動で作成するコンポーネントは `<ClientOnly>` で囲んでください。

## Agent Skill

エージェントの skills ディレクトリに [Overlay Vue スキル](https://github.com/zealakit/overlay/blob/main/skills/overlay-vue.md)を追加すると、このパッケージのコンポーネント、スタイリング、アクセシビリティのルールに従うようになります。

## License

MIT © Zealakit
