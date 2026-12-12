# @zealakit/overlay-react

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

React 向けのヘッドレス Popover、Tooltip、Dialog、ContextMenu です。コンパウンドコンポーネント、ポジショニング、レイヤー単位の閉じる制御、フォーカス管理、低レベルフックを提供します。見た目のスタイリングはすべて利用者が制御します。

各パーツのスタイルは `className`、`style`、および下記の `data-*` フックで設定します。閉じたコンテンツはアンマウントされる（または `keepMounted` で保持される）ため、終了アニメーションをきれいに収束させるには `animation` prop が必要です。

> **Note**
> Overlay は Popover、Tooltip、Dialog、ContextMenu に特化したヘッドレスプリミティブ集です。CSS を同梱せずスタイル付きマークアップも描画しないため、ビジュアルの制御権を完全に保持できます。Select、Combobox、DatePicker、DropdownMenu、Menubar、command palette は実装されていません。
>
> Overlay はフル機能の UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルなオーバーレイプリミティブが必要な場合や、既存ライブラリのオーバーレイが再スタイルしにくい場合に使用してください。

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-react @zealakit/ui-engine

# or npm, yarn, ...
```

ピア依存関係：`react` と `react-dom` `^18.0.0 || ^19.0.0`（React アプリ側で提供済み）、および `@zealakit/overlay` と `@zealakit/ui-engine`。ESM のみ対応。Next.js App Router 向けにエントリーへ `"use client"` を付与しています。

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
| `open` | `boolean` | — | 制御された表示状態。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` は `trigger`、`outside-press`、`escape`、`close-button`、または `programmatic` です。 |
| `dismissOnEscape` | `boolean` | `true` | Escape で閉じます。 |
| `dismissOnOutsidePress` | `boolean` | `true` | 外部のプライマリ押下で閉じます。 |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | start/end 配置の方向です。 |
| `parentLayer` | `LayerStackHandle \| null` | — | カスタムレイヤー内にネストする際の親レイヤーです。 |
| `children` | `ReactNode` | — | `Popover` は要素を描画しないため、他の prop は転送されません。 |

ルートが状態と生成された id を管理します。ネストされた Popover は親レイヤーを継承するため、Escape は子から先に閉じます。

### `PopoverTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | ラップする代わりに単一の子要素へトリガーの挙動を統合します。 |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | ネイティブの `button` に転送されます。`aria-expanded` と、開いている間は `aria-controls` を設定します。 |

利用者の `onClick` が先に実行され、`event.preventDefault()` を呼ぶとトグルが抑制されます。無効化されたトリガーは開きません。

### `PopoverContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | 明示的な参照要素です。 |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | アンカーの物理的な辺です。 |
| `align` | `"start" \| "center" \| "end"` | `"center"` | top と bottom の辺では `dir` に従います。 |
| `sideOffset` | `number` | `0` | 主軸方向の間隔（ピクセル）。 |
| `alignOffset` | `number` | `0` | 交差軸方向のオフセット（ピクセル）。 |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界です。 |
| `collisionPadding` | `number` | `0` | 境界からの余白です。 |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | flip と shift を個別に切り替えます。 |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | 自動：`absolute`、または fixed/sticky アンカーでは `fixed`。 |
| `arrow` | `boolean` | `false` | デフォルトの矢印パーツを描画します。 |
| `arrowSize` | `number` | `8` | 矢印の辺の長さ（ピクセル）。 |
| `arrowPadding` | `number` | `0` | 矢印とポップアップ端の間の余白です。 |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | デフォルト矢印のクラスとインラインスタイルです。 |
| `initialFocus` | `boolean` | `false` | 開いたときに最初のフォーカス可能要素へフォーカスします。 |
| `trapFocus` | `boolean` | `false` | このレイヤーが最前面の間フォーカスを閉じ込めます。 |
| `restoreFocus` | `boolean` | `true` | 内部から閉じたときにトリガーへフォーカスを戻します。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `portal` | `boolean \| Element \| null` | `true` | `true` で `document.body` へポータル、要素指定でコンテナ選択、`false` でその場に描画します。 |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | ポップアップの `div` に転送されます。ポジショニング用 prop は消費され DOM には渡りません。 |

デフォルトでは `role`、`aria-modal`、フォーカストラップは付与されません。コンテンツに合うロールを選択してください。`PopoverTitle` と `PopoverDescription` が `aria-labelledby` と `aria-describedby` を接続します。高度な構成向けに `PopoverPortal`、`PopoverPositioner`、`PopoverPopup` がエクスポートされています。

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
| `enabled` | `boolean` | `true` with a config | アニメーションを無効にするには `false` を設定します。 |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` はアンカーの端から展開します。`custom` が指定された場合は `custom` が推論されます。 |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | 移動方向。`auto` は解決された配置に従います。 |
| `duration` | `number` | `160` | ミリ秒。 |
| `delay` | `number` | `0` | ミリ秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear`、または任意の CSS タイミング関数。 |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS クラスまたは Web Animations キーフレーム（配列または関数）。 |
| `...` | — | — | デフォルトを使う場合は `true` を渡します。終了時は開始を逆再生します。reduced motion では不透明度のみ保持します。 |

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

`asChild` はちょうど 1 つの子要素をクローンし、利用者の ref とハンドラーを保持します。カスタムコンポーネントはポップアップが相対配置できるよう ref を転送する必要があります。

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
| `delay` | `number` | `500` | ホバーで開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | ポインターまたはフォーカスが離れてから閉じるまでの遅延。 |
| `skipDelayDuration` | `number` | `300` | 開いた後、次の Tooltip が即座に開く時間枠。 |
| `disableHoverableContent` | `boolean` | `false` | ポインターがコンテンツに入ってもトリガーから離れたら閉じます。 |
| `children` | `ReactNode` | — | プロバイダーは要素を描画しません。省略可能で、ない場合はデフォルト値を使用します。 |

### `Tooltip` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` | — | 制御された表示状態。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` は `hover`、`focus`、`escape`、`outside-press`、`trigger`、または `programmatic` です。 |
| `disabled` | `boolean` | `false` | 一切開きません。 |
| `delay` / `closeDelay` / `disableHoverableContent` | — | provider value | この Tooltip に対してプロバイダー設定を上書きします。 |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | start/end 配置の方向です。 |
| `children` | `ReactNode` | — | `Tooltip` は要素を描画しないため、他の prop は転送されません。 |

ホバーは `delay` 後に開き、フォーカスは即座に開き、Escape または外部の押下で閉じます。タッチでのホバーは無視されます。Tooltip はレイヤーを登録しないため、親の Popover や Dialog をブロックしません。

### `TooltipTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | 単一の子要素へトリガーの挙動を統合します。 |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | ネイティブの `button` に転送されます。開いている間は `aria-describedby` が付与され、クリックでは閉じるのみで開きません。 |

### `TooltipContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `anchor` | `Element \| null` | trigger | 明示的な参照要素です。 |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | アンカーの物理的な辺です。 |
| `align` | `"start" \| "center" \| "end"` | `"center"` | top と bottom の辺では `dir` に従います。 |
| `sideOffset` | `number` | `0` | 主軸方向の間隔（ピクセル）。 |
| `alignOffset` | `number` | `0` | 交差軸方向のオフセット（ピクセル）。 |
| `collisionBoundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界です。 |
| `collisionPadding` | `number` | `0` | 境界からの余白です。 |
| `collisionAvoidance` | `{ flip?: boolean; shift?: boolean }` | `{ flip: true, shift: true }` | flip と shift を個別に切り替えます。 |
| `positionMethod` | `"absolute" \| "fixed"` | automatic | 自動：`absolute`、または fixed/sticky アンカーでは `fixed`。 |
| `arrow` | `boolean` | `false` | デフォルトの矢印パーツを描画します。 |
| `arrowSize` | `number` | `8` | 矢印の辺の長さ（ピクセル）。 |
| `arrowPadding` | `number` | `0` | 矢印とポップアップ端の間の余白です。 |
| `arrowClassName` / `arrowStyle` | `string` / `CSSProperties` | — | デフォルト矢印のクラスとインラインスタイルです。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `portal` | `boolean \| Element \| null` | `true` | `true` で `document.body` へポータル、要素指定でコンテナ選択、`false` でその場に描画します。 |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | `role="tooltip"` 付きでポップアップの `div` に転送されます。ポップアップはフォーカス不可です。 |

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

オプションは [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md#arrow-and-animation-configuration) と同じです。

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

ネイティブの disabled ボタンはフォーカスを受け取れないため、フォーカス可能な要素でラップしてください。コンテンツがインタラクティブな場合は代わりに Popover を使用してください。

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
| `open` | `boolean` | — | 制御された表示状態。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` は `trigger`、`outside-press`、`escape`、`close-button`、または `programmatic` です。 |
| `modal` | `boolean` | `true` | モーダル：`aria-modal`、フォーカス閉じ込め、背景の inert 化、スクロールロック。 |
| `lockScroll` | `boolean` | `modal` | 開いている間ドキュメントのスクロールをロックします。 |
| `dismissOnEscape` | `boolean` | `true` | Escape で閉じます。 |
| `dismissOnOutsidePress` | `boolean` | `true` | バックドロップまたは外部の押下で閉じます。 |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | ポップアップに渡される方向です。 |
| `parentLayer` | `LayerStackHandle \| null` | — | カスタムレイヤー内にネストする際の親レイヤーです。 |
| `children` | `ReactNode` | — | `Dialog` は要素を描画しないため、他の prop は転送されません。 |

### `DialogTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | 単一の子要素へトリガーの挙動を統合します。 |
| `...button props` | `ComponentPropsWithoutRef<"button">` | — | ネイティブの `button` に転送されます。`aria-haspopup="dialog"`、`aria-expanded`、`aria-controls` を設定します。 |

### `DialogContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backdrop` | `boolean` | `modal` | 構造用バックドロップを描画します。 |
| `initialFocus` | `"container" \| "first" \| Element \| (() => Element \| null) \| null` | `"container"` when modal | 開いたときのフォーカス先。`null` の場合は現在のフォーカスを維持します。 |
| `finalFocus` | `Element \| (() => Element \| null) \| null` | — | 閉じたときのフォーカス戻り先。デフォルトはトリガーです。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `keepMounted` | `boolean` | `false` | 利用者側のトランジション用に、閉じたコンテンツを DOM 上に `hidden` のまま保持します。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `portal` | `boolean \| Element \| null` | `true` | `true` で `document.body` へポータル、要素指定でコンテナ選択、`false` でその場に描画します。 |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | `role="dialog"` 付きでポップアップの `div` に転送されます。 |

`DialogTitle` または `aria-label` を追加してください。どちらもなければダイアログにアクセシブルネームが付きません。`DialogHeader`、`DialogFooter`、`DialogClose` はレイアウトおよび閉じるためのヘルパーであり、閉じるボタンは自動挿入されません。高度な構成向けに `DialogPortal`、`DialogBackdrop`、`DialogViewport`、`DialogPopup` がエクスポートされています。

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

オプションは [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md#arrow-and-animation-configuration) と同じです。ダイアログは中央からズームし、バックドロップはフェードのみ行います。

### `keepMounted`

閉じたコンテンツはデフォルトでアンマウントされます。`keepMounted` を指定すると `data-state="closed"` を伴う `hidden` として保持されます。フォーカス閉じ込めとスクロールロックはダイアログが閉じた瞬間に解除されるため、終了トランジション中にページがモーダル状態のまま残ることはありません。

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
| `open` | `boolean` | — | 制御された表示状態。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `onOpenChange` | `(open: boolean, reason) => void` | — | `reason` は `trigger`、`outside-press`、`escape`、`select`、または `programmatic` です。 |
| `disabled` | `boolean` | `false` | ブラウザー標準のメニューをそのまま残します。 |
| `dir` | `"ltr" \| "rtl"` | `"ltr"` | 方向。サブメニューの展開側と矢印キーを反転します。 |
| `parentLayer` | `LayerStackHandle \| null` | — | カスタムレイヤー内にネストする際の親レイヤーです。 |
| `children` | `ReactNode` | — | `ContextMenu` は要素を描画しないため、他の prop は転送されません。 |

### `ContextMenuTrigger` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | 既存の要素をターゲットとして使用します。 |
| `disabled` | `boolean` | `false` | 呼び出しを無視します。 |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | フォーカス可能な `div` に転送されます。右クリック、Context Menu キー、Shift+F10 でメニューが開きます。 |

ポインター呼び出しはカーソル位置にアンカーし、キーボード呼び出しはトリガーにアンカーします。ターゲットに適したロールまたはラベルをトリガーに付与してください。

### `ContextMenuContent` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | アンカーの物理的な辺です。 |
| `align` | `"start" \| "center" \| "end"` | `"start"` | top と bottom の辺では `dir` に従います。 |
| `sideOffset` / `alignOffset` / `collisionPadding` | `number` | `0` | オフセットと境界からの余白（ピクセル）。 |
| `collisionBoundary` / `collisionAvoidance` / `positionMethod` | — | — | Popover と同じです。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフです。 |
| `portal` | `boolean \| Element \| null` | `true` | `true` で `document.body` へポータル、要素指定でコンテナ選択、`false` でその場に描画します。 |
| `...div props` | `HTMLAttributes<HTMLDivElement>` | — | `role="menu"` 付きでポップアップの `div` に転送されます。矢印キー、Home、End、タイプアヘッドでフォーカスを移動し、メニュー自体はフォーカスを閉じ込めません。 |

### `ContextMenuItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | キーボードナビゲーションでスキップされ、有効化されません。 |
| `onSelect` | `(event) => void` | — | `preventDefault()` と `originalEvent` を持つイベントを受け取ります。 |
| `closeOnSelect` | `boolean` | `true` | メニューを開いたままにするには `false` を設定するか `event.preventDefault()` を呼びます。 |
| `asChild` | `boolean` | `false` | 独自の要素を項目として使用します。 |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | `role="menuitem"` 付きで項目の `div` に転送されます。 |

### `ContextMenuCheckboxItem` / `ContextMenuRadioGroup` / `ContextMenuRadioItem` props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` / `defaultChecked` | `boolean` | — | チェックボックス項目の状態（制御または非制御）。 |
| `onCheckedChange` | `(checked: boolean) => void` | — | チェックボックス項目が切り替わったときに呼ばれます。 |
| `value` / `defaultValue` | `string` | — | `RadioGroup` の選択値。`RadioItem` には `value` が必須です。 |
| `onValueChange` | `(value: string) => void` | — | ラジオ選択が変更されたときに呼ばれます。 |
| `closeOnSelect` | `boolean` | `false` | チェックボックス項目とラジオ項目はデフォルトでメニューを開いたままにします。 |
| `...div props` | `ComponentPropsWithoutRef<"div">` | — | `role="menuitemcheckbox"` または `role="menuitemradio"` と `aria-checked` 付きで転送されます。 |

`ContextMenuGroup`、`ContextMenuLabel`、`ContextMenuSeparator`、`ContextMenuShortcut` は構造用コンポーネントです。サブメニューは `ContextMenuSub`（`defaultOpen`、非制御）、`ContextMenuSubTrigger`、`ContextMenuSubContent` を使用し、`ContextMenuSubContent` は `ContextMenuContent` と同じポジショニング prop を受け取り、LTR では右、RTL では左に開きます。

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

オプションは [Popover](https://github.com/zealakit/overlay/blob/main/docs/packages/react/overview.ja-JP.md#arrow-and-animation-configuration) と同じです。ContextMenu には矢印がありません。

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

項目を選択するとメニューツリー全体が閉じます。Escape と外部の押下では最前面のサブメニューのみが先に閉じます。

## Hooks

| Export | Purpose |
| --- | --- |
| `usePositioner(options)` | コールバック ref と最新の `PositionerResult`。コアの positioner オプションと明示的な `reference` を受け取ります。 |
| `useLayer(options)` | マウント中にレイヤーを登録します：`element`、`reference`、`parent`、`boundaries`、`dismissOnEscape`、`dismissOnOutsidePress`、`onDismiss`。 |
| `useOverlay(options)` | 上記 2 つのフックから構成される非制御の開閉状態。`isOpen`、`open`、`close`、`toggle`、ref、`floatingStyles` を返します。 |
| `useEscapeKey(handler, options?)` | `enabled` と `target` を持つ Escape リスナーです。 |
| `Portal` | マウント後に children を `document.body` またはコンテナへ描画します。サーバーでは `null` を描画します。 |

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

フックはコアオブジェクトをエフェクト内で生成し、レンダー中には決して生成しないため Strict Mode でも安全です。コアのフォーカスヘルパー（`createFocusContainment`、`focusElement`、`focusFirst`、`getFocusableElements`、`isFocusable`、`getActiveElement`、`restoreFocus`）も再エクスポートされています。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Popup, trigger | `"open"` または `"closed"`。`"closed"` は `keepMounted` または `animation` 使用時に観測できます。 |
| `data-open` / `data-closed` | Popup | CSS セレクター用の存在フラグです。 |
| `data-side` / `data-align` | Popup, arrow | flip と shift 後の解決済み配置です。 |
| `data-animating` | Popup | アニメーション実行中の `"enter"` または `"exit"` です。 |
| `data-modal` / `data-non-modal` / `data-nested` / `data-nested-dialog-open` | Dialog popup | モードとネスト状態です。 |
| `data-disabled` | Menu items | 無効化された項目に設定されます。 |
| `--popover-anchor-width` / `--popover-anchor-height` | Popover popup | 幅を合わせるためのトリガーサイズです。 |
| `--tooltip-anchor-width` / `--tooltip-anchor-height` | Tooltip popup | トリガーサイズです。 |
| `--overlay-transform-origin` | Popup | クラスベースアニメーション用のアンカー端オリジンです。 |
| `--overlay-arrow-*` | Panel or ancestor | 矢印の背景、ボーダー幅、ボーダー色です。 |

## Next.js App Router

すべてのエントリーに `"use client"` が付与されているため、クライアントコンポーネントからインポートしてください。サーバーでのインポートは安全で、オーバーレイのコンテンツはマウント後にのみ描画されます。

```tsx
"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@zealakit/overlay-react";
```

## Agent Skill

[Overlay React skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-react.md) をエージェントの skills ディレクトリに追加すると、このパッケージのコンポーネント、スタイリング、アクセシビリティのルールに従うようになります。

## License

MIT © Zealakit