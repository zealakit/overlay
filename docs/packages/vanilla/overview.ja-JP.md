# @zealakit/overlay-vanilla

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/vanilla/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

素の TypeScript および JavaScript 向けの headless な Popover、Tooltip、Dialog、ContextMenu です。宣言的な `data-*` マークアップ、命令型コントローラー、配置、レイヤースタック、フォーカス管理、ARIA の接続を所有要素上で提供します。見た目のスタイリングはすべて自由に行えます。

独自の CSS と下記の `data-*` フックを使ってトリガーとコンテンツをスタイリングしてください。コントローラーはコンテンツの `hidden` を切り替えるため、終了アニメーションは `display: none` に頼らず `animation` で指定してください。

> **Note**
> Overlay は Popover、Tooltip、Dialog、ContextMenu に特化した headless プリミティブ集です。CSS を含まずスタイル付きマークアップも描画しないため、見た目はすべて自分で制御できます。Select、Combobox、DatePicker、DropdownMenu、Menubar、command palette は実装されていません。
>
> Overlay は完全な UI ライブラリやデザインシステムの代替ではありません。大規模な UI キットを導入せずにアクセシブルなオーバーレイプリミティブが必要な場合や、既存ライブラリのオーバーレイを再スタイリングしにくい場合に使用してください。

## Install

```bash
pnpm add @zealakit/overlay @zealakit/overlay-vanilla @zealakit/ui-engine

# or npm, yarn, ...
```

ピア依存関係: `@zealakit/overlay` および `@zealakit/ui-engine`。ESM のみ。

## Public API

| Export | Purpose |
| --- | --- |
| `initOverlays(root?)` | `[data-overlay]` マークアップをコントローラーに変換し、`{ get, refresh, destroy }` を返します。 |
| `createPopover(options)` | クリックで開閉する非モーダルのアンカー付きパネル。 |
| `createTooltip(options)` | 遅延と `role="tooltip"` を備えたホバーおよびフォーカス用のツールチップ。 |
| `createDialog(options)` | フォーカス閉じ込めとスクロールロックを備えたモーダル／非モーダルダイアログ。 |
| `createContextMenu(options)` | roving focus と typeahead を備えた右クリック／キーボードメニュー。 |
| `createOverlay(options)` | 参照要素とフローティング要素に対する低レベルのクリック起動型ポップオーバー。 |
| `createFloating(options)` | `position`、`left`、`top`、`data-placement` を書き込むコアポジショナー。 |
| `createLayerStack(options?)` | 1 つのドキュメント向けのレイヤーレジストリ：順序、ネスト、Escape および外部操作のルーティング。 |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | カスタムオーバーレイ向けのフォーカスプリミティブ。 |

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
| `data-overlay` | `"popover" \| "tooltip" \| "dialog" \| "context-menu"` | **required** | ホストが作成するオーバーレイの種類。 |
| `data-placement` | `Placement` | `"bottom-start"` | Tooltip のデフォルトは `top`。Dialog はアンカーされません。 |
| `data-offset` / `data-align-offset` / `data-padding` | `number` | `0` | ピクセル単位の間隔とオフセット。 |
| `data-flip` / `data-shift` / `data-auto-update` | `boolean` | `true` | オフにするには `false` を指定します。 |
| `data-strategy` | `"absolute" \| "fixed"` | automatic | 自動：`absolute`、fixed/sticky アンカーでは `fixed`。 |
| `data-dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `data-dismiss-on-escape` / `data-dismiss-on-outside-press` | `boolean` | `true` | オフにするには `false` を指定します。 |
| `data-portal` | `"inline" \| "#selector"` | `document.body` | `inline` はコンテンツを元の位置に保ち、セレクターはコンテナーを指定します。 |
| `data-animation` / `data-animation-duration` | `"true" \| "fade" \| "expand"` / `number` | — | 指定しない限りオフ。時間はミリ秒単位です。 |
| `data-arrow-size` | `number` | `8` | コンテンツに `[data-arrow]` があるときに使用されます。 |
| `data-delay` / `data-close-delay` / `data-hoverable-content` | `number` / `boolean` | `500` / `100` / `true` | Tooltip のみ。 |
| `data-modal` / `data-lock-scroll` / `data-trap-focus` | `boolean` | `true` / `modal` / `modal` | Dialog のみ。 |
| `data-initial-focus` / `data-restore-focus` | `"container" \| "first" \| "none"` / `boolean` | モーダル時は `"container"` / `true` | 開いたときのフォーカス先と、閉じたときに戻すかどうか。 |
| `data-default-open` / `data-disabled` | `boolean` | `false` | 初期状態と無効状態。 |
| `...` | — | — | その他の属性はホストに残ります。ホストは `{ open, reason }` を持つ `overlay-change`、コンテキストメニューでは `{ item, event }` を持つ `overlay-select` を発火し、どちらもバブリングします。 |

> モーダル Dialog の内部では、Popover や Tooltip は `document.body` ではなく Dialog のコンテンツ内にポータルされるため、Dialog のフォーカストラップに含まれます。その際 Dialog のスタイルと `overflow` が適用されます。明示的なターゲットやポータルの無効化は尊重されます。

### Child markers

| Attribute | Where | Purpose |
| --- | --- | --- |
| `[data-trigger]` | ホストの直接の子要素 | オーバーレイを開く要素。欠けている場合は非表示の代替要素が使われます。 |
| `[data-content]` | ホストの直接の子要素、または `[data-backdrop]` の内部 | フローティング要素。マークアップで `hidden` を付けてください。 |
| `[data-backdrop]` | ホストの直接の子要素 | Dialog ラッパー。コンテンツを含めることができ、その場合は両方が一体としてポータル・切り替えされます。 |
| `[data-arrow]` | コンテンツの内部 | Popover と Tooltip の矢印要素。コントローラーが配置します。 |
| `[data-title]` / `[data-description]` | コンテンツの内部 | id が付与され、コンテンツの `aria-labelledby` / `aria-describedby` に接続されます。 |
| `[data-close]` | コンテンツの内部 | クリックすると属するオーバーレイを閉じます。 |
| `[data-item]` | context-menu のコンテンツ内部 | `role="menuitem"` になります。無効化には `data-disabled`、開いたままにするには `data-keep-open` を追加します。 |

`initOverlays()` はすでにコントローラーを持つホストをスキップするため、2 回呼び出しても安全です。マークアップを追加・削除した後は `refresh()` を呼び出し、ページ破棄時には `destroy()` を呼び出してください。`get(idOrElement)` はホストのコントローラーを返します。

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
| `trigger` | `HTMLElement` | **required** | オーバーレイのアンカー兼トリガーとなる要素。 |
| `content` | `HTMLElement` | **required** | ユーザーが所有するフローティング要素。コントローラーが `hidden` と `data-state` を切り替えます。 |
| `backdrop` | `HTMLElement \| null` | — | Dialog の背景要素。 |
| `open` | `boolean` | — | 制御された表示状態。外部状態は `setOpen()` で反映します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `onOpenChange` | `(open, reason) => void` | — | ユーザーまたはプログラムによる変更のたびに呼び出されます。 |
| `onSelect` | `(item, event) => void` | — | ContextMenu のみ：項目がアクティブ化されたときに呼ばれます。 |
| `portal` | `Element \| null` | — | 開いている間、コンテンツ（と backdrop）をここへ移動します。 |
| `stack` | `LayerStack` | per-document | 明示的なレイヤースタックを共有します。 |
| `parentLayer` | `LayerStackHandle \| null` | — | ネストされたオーバーレイの親レイヤー。 |
| `boundaries` | `(Element \| null)[]` | — | 内側として扱う追加の要素。 |
| `placement` | `Placement` | `"bottom-start"` | Tooltip のデフォルトは `top`。Dialog はアンカーされません。 |
| `offset` | `number` | `0` | 主軸方向の間隔（ピクセル）。 |
| `alignOffset` | `number` | `0` | 交差軸方向のオフセット（ピクセル）。 |
| `flip` | `boolean` | `true` | スペースがない場合に反対側へ反転します。 |
| `shift` | `boolean` | `true` | 見切れないように交差軸に沿って移動します。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動：`absolute`、fixed/sticky アンカーでは `fixed`。 |
| `autoUpdate` | `boolean` | `true` | スクロール、リサイズ、レイアウト変更時に再配置します。 |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover と Tooltip のみ。矢印要素はユーザーが所有します。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限りオフ。 |
| `dir` | `"ltr" \| "rtl"` | — | コンテンツ要素に適用されます。 |
| `dismissOnEscape` | `boolean` | `true` | Escape キーで閉じます（最上位レイヤーのみ）。 |
| `dismissOnOutsidePress` | `boolean` | `true` | 外部のプライマリ押下で閉じます。 |
| `modal` | `boolean` | `true` | Dialog のみ：背景を inert 化、フォーカス閉じ込め、スクロールロック。 |
| `lockScroll` | `boolean` | `true` | Dialog のみ、`modal` 時に有効。 |
| `trapFocus` | `boolean` | `modal` | Dialog は `modal` に従い、Popover のデフォルトは `false` です。 |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog：モーダル時はコンテナー。ContextMenu：最初の項目。Popover：なし。 |
| `finalFocus` | `Element \| null` | — | 閉じたときにフォーカスを戻す先。デフォルトはトリガーです。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `delay` | `number` | `500` | Tooltip のみ：開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | Tooltip のみ：閉じるまでの遅延（ミリ秒）。 |
| `hoverableContent` | `boolean` | `true` | Tooltip のみ：ポインターがコンテンツ上にある間は開いたままにします。 |
| `labelledBy` / `describedBy` | `string` | — | Dialog のみ：`aria-labelledby` / `aria-describedby` 用の id。 |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover と Dialog：トリガーのクリックで切り替えます。 |
| `...` | — | — | その他の属性は転送されません。ご自身の要素に直接設定してください。 |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | 現在の表示状態（読み取り専用）。 |
| `contentId` | `string` | — | コンテンツ要素に割り当てられた id。 |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | 表示状態を変更し、`onOpenChange` を呼び出します。 |
| `openAt(point, reason?)` | `void` | — | ContextMenu：`{ x, y }` で開きます。`null` の場合はトリガーにアンカーします。 |
| `setOpen(open)` | `void` | — | `onOpenChange` を呼ばずに制御状態を反映します。 |
| `setOptions(patch)` | `void` | — | 作成後にオプションを更新します。 |
| `update()` | `Promise<PositionerResult \| null>` | — | 再計測します。閉じている間は `null` で解決されます。 |
| `subscribe(listener)` | `() => void` | — | 即座に呼び出され、変更のたびに `{ isOpen, placement, point }` で呼ばれます。 |
| `destroy()` | `void` | — | 冪等。リスナーを削除し、属性を復元します。 |

コントローラーはデフォルトで非制御です。独自の状態が表示を制御する場合は `open` を渡し、`setOpen()` を呼び出してください。`onOpenChange` は引き続きユーザーの意図を通知します。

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
| `enabled` | `boolean` | `true` with a config | アニメーションをオフにするには `false` を設定します。 |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` はアンカー端から展開します。`custom` が設定されると `custom` が推論されます。 |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | 移動方向。`auto` は解決済みの配置に従います。 |
| `duration` | `number` | `160` | ミリ秒。 |
| `delay` | `number` | `0` | ミリ秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear`、または任意の CSS タイミング関数。 |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS クラスまたは Web Animations キーフレーム（配列または関数）。 |
| `...` | — | — | デフォルト値には `true` を渡します。終了時は開始を逆再生し、reduced motion では不透明度のみを保持します。 |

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
| `reference` | `Element` | **required** | アンカー要素。`trigger` が `"click"` の場合、クリックで切り替わります。 |
| `floating` | `HTMLElement` | **required** | 配置する要素。閉じている間は非表示になります。 |
| `trigger` | `"click" \| "none"` | `"click"` | `none` にすると切り替えをユーザー側のコードに委ねます。 |
| `placement` / `offset` / `alignOffset` / `flip` / `shift` / `padding` / `boundary` / `strategy` / `autoUpdate` | — | — | 上記のコントローラーオプションと同じ。`placement` のデフォルトは `"bottom"` です。 |
| `portal` | `Element \| null` | — | 開いている間 `floating` をここへ移動し、閉じると元に戻します。 |
| `stack` / `boundaries` / `defaultOpen` / `dismissOnEscape` / `dismissOnOutsidePress` | — | — | 上記のコントローラーオプションと同じ。 |
| `onOpenChange` | `(open, reason?) => void` | — | `reason` は閉じるときの `"escape-key"` や `"reference-press"` などの理由です。 |

`createOverlay` は `isOpen`、`placement`、`open()`、`close(reason?)`、`toggle()`、`update()`、`subscribe(listener)`、`destroy()` を返します。popover コントローラーの薄いラッパーです。

## Lifecycle

- 要素が存在した後、かつブラウザー環境でのみコントローラーを作成してください。DOM がない場合、`initOverlays`、`createOverlay`、および各コントローラーは何もしないか例外を投げます。
- 二重初期化を防いでください：`initOverlays` は初期化済みのホストをスキップし、手動コントローラーはトリガーごとに 1 つにして `setOptions()` で再利用してください。
- 要素がなくなるときは `destroy()` を呼び出してください。冪等であり、属性、ポータル位置、フォーカスを復元します。
- `stack` を渡さない限り、コントローラーはドキュメントごとに 1 つの参照カウント付きレイヤースタックを共有します。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` または `"closed"`。 |
| `data-open` / `data-closed` | Content | CSS セレクター用の存在フラグ。 |
| `data-side` / `data-align` / `data-placement` | Content | flip と shift の後に解決された配置。 |
| `data-animating` | Content | アニメーション実行中は `"enter"` または `"exit"`。 |
| `--overlay-transform-origin` | Content | クラスベースアニメーション用のアンカー端起点。 |
| `--overlay-arrow-*` | パネルまたは祖先 | 矢印の背景、枠線幅、枠線色。 |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## Agent Skill

[Overlay Vanilla skill](https://github.com/zealakit/overlay/blob/main/skills/overlay-vanilla.md) をエージェントの skills ディレクトリに追加すると、このパッケージのコンポーネント、スタイリング、アクセシビリティのルールに従うようになります。

## License

MIT © Zealakit
