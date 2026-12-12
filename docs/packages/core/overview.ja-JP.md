# @zealakit/overlay

[English](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.en-US.md) | [Tiếng Việt](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.vi-VN.md) | [中文](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.zh-CN.md) | [Русский](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ru-RU.md) | [Español](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.es-ES.md) | [日本語](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.ja-JP.md) | [ລາວ](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.lo-LA.md) | [Français](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.fr-FR.md) | [Deutsch](https://github.com/zealakit/overlay/blob/main/docs/packages/core/overview.de-DE.md)

![Zealakit Overlay cover](https://github.com/zealakit/overlay/blob/main/assets/images/overlay-cover.jpg?raw=true)

フレームワーク非依存の Zealakit Overlay 用ポジショニング、レイヤー管理、フォーカス、および DOM コントローラーカーネル。直接のヘッドレス利用、またはフレームワークアダプターの peer dependency として `@zealakit/overlay` の名前で npm に公開されています。

Core は何もレンダリングせず、CSS も同梱しません。コントローラーはインラインの `position`、`left`、`top` および `data-*` 属性のみを書き込むため、すべての見た目は自身の CSS で制御でき、終了アニメーションもきれいに完了します。

> **Note**
> Overlay は Popover、Tooltip、Dialog、ContextMenu に特化したヘッドレスプリミティブのセットです。CSS を同梱せずスタイル付きマークアップもレンダリングしないため、見た目を完全に制御できます。Select、Combobox、DatePicker、DropdownMenu、Menubar、コマンドパレットは実装されていません。
>
> Overlay は完全な UI ライブラリやデザインシステムの代替ではありません。大規模なキットを導入せずにアクセシブルなオーバーレイプリミティブが必要な場合や、現在のライブラリのオーバーレイを再スタイリングしにくい場合に使用してください。

## Install

```bash
pnpm add @zealakit/overlay @zealakit/ui-engine
```

`@zealakit/overlay` はランタイム依存がゼロで、`@zealakit/ui-engine` を peer dependency として宣言しているため、ページ上のすべての Zealakit パッケージが 1 つのレイヤースタック、1 つのフォーカススタック、1 つのライブリージョンを共有します。

## Public API

| Export | Purpose |
| --- | --- |
| `createPositioner(options)` | 衝突検知付きポジショナー: `setReference`、`setFloating`、`setOptions`、`update`、`subscribe`、`dispose`。 |
| `computePosition`, `resolvePlacementCoordinates`, `parsePlacement`, `DEFAULT_PLACEMENT` | 衝突処理なしの同期 placement 計算。 |
| `getArrowStyles`, `applyArrowStyles`, `resetArrowStyles`, `snapshotArrowStyles` | カスタム統合向けの矢印ジオメトリヘルパー。 |
| `createLayerStack`, `acquireSharedLayerStack`, `createLayerStackRegistry` | レイヤー順序制御と、ドキュメントごとに 1 組の Escape / outside リスナー。 |
| `createLayer` | サブスクリプション付きの開閉ステートマシン。 |
| `createOverlayController` | popover、tooltip、dialog、context menu 共通の DOM コントローラー。 |
| `createFocusContainment`, `focusElement`, `focusFirst`, `getFocusableElements`, `isFocusable`, `getActiveElement`, `restoreFocus` | フォーカスプリミティブ。 |
| `acquireModalBackground` | モーダルが開いている間、body の兄弟要素を inert にします。ドキュメントごとにスタックされます。 |
| `moveToPortal`, `restorePortal` | 要素をポータル先へ移動し、元の位置へ戻します。 |
| `getMenuItems`, `moveMenuFocus`, `focusFirstMenuItem`, `focusLastMenuItem`, `focusMenuTypeahead`, `createTypeaheadBuffer` | メニューの roving focus と typeahead。 |
| `lockBodyScroll` | 参照カウント付きの body スクロールロック。 |
| `runOverlayAnimation`, `createFadeKeyframes`, `createExpandKeyframes`, `normalizeAnimationConfig` | 入場・退場アニメーションランナーとヘルパー。 |
| `listen`, `isEscapeKey`, `isOutsidePress`, `isPointerOutside`, `isPrimaryPointer`, `isBrowser` | イベントおよび環境ヘルパー。 |
| `isSamePositionerResult` | ポジショナー結果を比較し、冗長な更新をスキップします。 |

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
| `reference` | `ReferenceElement \| null` | — | アンカー要素または仮想 `{ getBoundingClientRect }`。 |
| `floating` | `HTMLElement \| null` | — | 配置する要素。 |
| `placement` | `Placement` | `"bottom"` | 辺と任意の `-start` または `-end`。 |
| `offset` | `number` | `0` | 主軸方向の間隔（ピクセル）。 |
| `alignOffset` | `number` | `0` | 交差軸方向のオフセット（ピクセル）。 |
| `flip` | `boolean` | `true` | 溢れた場合に反対側へ反転します。 |
| `shift` | `boolean` | `true` | 表示範囲内に収まるよう交差軸に沿って移動します。 |
| `padding` | `number` | `0` | 境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、または fixed/sticky アンカーでは `fixed`。 |
| `autoUpdate` | `boolean` | `true` | スクロール、リサイズ、レイアウト変更時に再配置します。 |
| `arrow` | `{ element, padding? } \| null` | `null` | 矢印要素を計測してオフセットを報告します。 |
| `...` | — | — | ポジショナーはこれらのオプションのみを受け取り、フォーカス、ARIA、`hidden` には一切触れません。 |

要素が存在しない・デタッチされている場合、またはより新しい更新に置き換えられた場合、`update()` は `null` に解決されます。サブスクライバーには最新の計測結果のみが渡されます。

### Controller options

`createOverlayController({ kind, ... })` は `kind`（`"popover" | "tooltip" | "dialog" | "context-menu"`）と以下のオプションを受け取ります。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `HTMLElement` | **required** | オーバーレイをアンカーし起動する要素。 |
| `content` | `HTMLElement` | **required** | 利用側が所有するフローティング要素。コントローラーが `hidden` と `data-state` を切り替えます。 |
| `backdrop` | `HTMLElement \| null` | — | Dialog 用の backdrop 要素。 |
| `open` | `boolean` | — | 制御された表示状態。外部状態は `setOpen()` で反映します。 |
| `defaultOpen` | `boolean` | `false` | 非制御時の初期表示状態。 |
| `disabled` | `boolean` | `false` | オーバーレイを閉じ、トリガーを無視します。 |
| `onOpenChange` | `(open, reason) => void` | — | ユーザー操作またはプログラムによる変更のたびに呼ばれます。 |
| `onSelect` | `(item, event) => void` | — | ContextMenu のみ: 項目がアクティベートされたときに呼ばれます。 |
| `portal` | `Element \| null` | — | 開いている間、content（および backdrop）をここへ移動します。 |
| `stack` | `LayerStack` | per-document | 明示的なレイヤースタックを共有します。 |
| `parentLayer` | `LayerStackHandle \| null` | — | ネストされたオーバーレイ用の親レイヤー。 |
| `boundaries` | `(Element \| null)[]` | — | 内側として扱う追加要素。 |
| `placement` | `Placement` | `"bottom-start"` | Tooltip のデフォルトは `top`。Dialog はアンカーされません。 |
| `offset` | `number` | `0` | 主軸方向の間隔（ピクセル）。 |
| `alignOffset` | `number` | `0` | 交差軸方向のオフセット（ピクセル）。 |
| `flip` | `boolean` | `true` | スペースが足りない場合に反対側へ反転します。 |
| `shift` | `boolean` | `true` | 表示範囲内に収まるよう交差軸に沿って移動します。 |
| `padding` | `number` | `0` | 衝突境界からの余白。 |
| `boundary` | `Element \| "clippingAncestors" \| "viewport"` | `"clippingAncestors"` | 衝突境界。 |
| `strategy` | `"absolute" \| "fixed"` | automatic | 自動: `absolute`、または fixed/sticky アンカーでは `fixed`。 |
| `autoUpdate` | `boolean` | `true` | スクロール、リサイズ、レイアウト変更時に再配置します。 |
| `arrow` | `{ element, size?, padding? } \| null` | — | Popover と Tooltip のみ。矢印要素は利用側で用意します。 |
| `animation` | `boolean \| AnimationConfig` | — | `true` または設定を渡さない限り無効です。 |
| `dir` | `"ltr" \| "rtl"` | — | content 要素に適用されます。 |
| `dismissOnEscape` | `boolean` | `true` | Escape キーで閉じます（最上位レイヤーのみ）。 |
| `dismissOnOutsidePress` | `boolean` | `true` | 外側でのプライマリ押下で閉じます。 |
| `modal` | `boolean` | `true` | Dialog のみ: 背景の inert 化、フォーカス閉じ込め、スクロールロック。 |
| `lockScroll` | `boolean` | `true` | Dialog のみ、`modal` が有効な間適用されます。 |
| `trapFocus` | `boolean` | `modal` | Dialog は `modal` に従い、Popover のデフォルトは `false` です。 |
| `initialFocus` | `"container" \| "first" \| Element \| boolean \| null` | — | Dialog: modal 時はコンテナ。ContextMenu: 最初の項目。Popover: なし。 |
| `finalFocus` | `Element \| null` | — | 閉じたときにフォーカスが戻る先。デフォルトはトリガーです。 |
| `restoreFocus` | `boolean` | `true` | 閉じたときにフォーカスを復元します。 |
| `delay` | `number` | `500` | Tooltip のみ: 開くまでの遅延（ミリ秒）。 |
| `closeDelay` | `number` | `100` | Tooltip のみ: 閉じるまでの遅延（ミリ秒）。 |
| `hoverableContent` | `boolean` | `true` | Tooltip のみ: ポインターが content 上にある間は開いたままにします。 |
| `labelledBy` / `describedBy` | `string` | — | Dialog のみ: `aria-labelledby` / `aria-describedby` 用の id。 |
| `toggleOnTriggerClick` | `boolean` | `true` | Popover と Dialog: トリガークリック時に開閉を切り替えます。 |
| `...` | — | — | その他の属性は転送されません。自身の要素に直接設定してください。 |

コントローラーは選択された種類に応じて `role`、`aria-expanded`、`aria-controls`、`aria-haspopup`、`hidden`、`data-state` を設定します。Escape と外側の押下は最上位レイヤーのみに届きます。

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isOpen` | `boolean` | — | 現在の表示状態（読み取り専用）。 |
| `contentId` | `string` | — | content 要素に割り当てられた id。 |
| `open(reason?)` / `close(reason?)` / `toggle(reason?)` | `void` | — | 表示状態を変更し、`onOpenChange` を呼び出します。 |
| `openAt(point, reason?)` | `void` | — | ContextMenu: `{ x, y }` に開きます。`null` でトリガーにアンカーします。 |
| `setOpen(open)` | `void` | — | `onOpenChange` を呼ばずに制御された状態を反映します。 |
| `setOptions(patch)` | `void` | — | 作成後にオプションを更新します。 |
| `update()` | `Promise<PositionerResult \| null>` | — | 再計測します。閉じている間は `null` に解決されます。 |
| `subscribe(listener)` | `() => void` | — | 即時および変更のたびに `{ isOpen, placement, point }` で呼ばれます。 |
| `destroy()` | `void` | — | べき等です。リスナーを解除し属性を復元します。 |

### Animation configuration

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` with a config | アニメーションを無効にするには `false` を設定します。 |
| `type` | `"fade" \| "expand" \| "custom"` | `"fade"` | `expand` はアンカーの辺から拡大します。`custom` は `custom` 指定時に推論されます。 |
| `direction` | `"up" \| "down" \| "left" \| "right" \| "auto"` | `"auto"` | 移動方向。`auto` は解決された placement に従います。 |
| `duration` | `number` | `160` | ミリ秒。 |
| `delay` | `number` | `0` | ミリ秒。 |
| `easing` | `string` | `"ease-in-out"` | `ease-in-out`、`linear`、または任意の CSS timing function。 |
| `custom` | `{ enter, exit } \| keyframes` | — | CSS クラスまたは Web Animations キーフレーム（配列または関数）。 |
| `...` | — | — | デフォルトを使うには `true` を渡します。退場は入場を逆再生し、reduced motion では opacity のみ保持します。 |

## Lifecycle

- ポジショナーとコントローラーは要素が存在した後、ブラウザー内でのみ作成してください。
- マウント中に `update()` または `setOptions()` を呼び出せます。どちらも繰り返し呼び出しても安全です。
- 破棄時には `dispose()` または `destroy()` を呼び出してください。どちらもべき等であるため、二重呼び出しや再初期化は何も行いません。
- パッケージのインポートは SSR 中も安全です。DOM がない場合、`createOverlayController` はエラーをスローします。

## Styling hooks

| Attribute | Where | Purpose |
| --- | --- | --- |
| `data-state` | Content, trigger | `"open"` または `"closed"`。 |
| `data-open` / `data-closed` | Content | CSS セレクター用の存在フラグ。 |
| `data-side` / `data-align` / `data-placement` | Content | flip と shift 後の最終的な placement。 |
| `data-animating` | Content | アニメーション実行中は `"enter"` または `"exit"`。 |
| `--overlay-transform-origin` | Content | クラスベースアニメーション用のアンカー辺原点。 |
| `--overlay-arrow-*` | Panel or ancestor | 矢印の背景、ボーダー幅、ボーダー色。 |

```css
.panel {
  --overlay-arrow-background: #121a27;
  --overlay-arrow-border-width: 1px;
  --overlay-arrow-border-color: #3d5478;
}
```

## License

MIT © Zealakit
