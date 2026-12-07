# Changelog

All notable changes to this project are documented here. Every package shares one version;
`@zealakit/overlay` is the public, framework-independent core shared across all four adapters.

## 1.2.1

### Fixed

- **Modal background & Dialog layer unification:** Delegated modal background management in `packages/core/src/modal/background.ts` to `@zealakit/ui-engine`, removing duplicate global state, and unified Dialog modal layer registration in React (`dialog/content.tsx`, `use-layer.ts`).
- **Animation exit reliability:** Fixed WAAPI and custom CSS exit animation resolution when `AbortError` rejects without `handle.cancel()` or infinite animations hit timeout (`run-animation.ts`).
- **Nested portals & selectors:** Fixed nested `ContextMenu` portaling inside modal Dialogs across Vue (`overlay-parts.ts`) and Svelte (`overlay-root.svelte`), and safely resolved HTML5 numeric/colon IDs and invalid selectors in Svelte `use:portal` and Vanilla `init-overlays.ts`.

### Changed

- **Engine peer updated to `@zealakit/ui-engine@^1.0.0-beta.2`** across all 5 packages (`core`, `vanilla`, `react`, `vue`, `svelte`).
- **DevDependency upgrades:** upgraded `@playwright/test` (`^1.65.2`), `@types/node` (`^26.6.11`), `oxlint` (`1.96.0`), `oxfmt` (`0.81.0`), `@types/react` (`^19.3.3`), `@sveltejs/package` (`^3.0.3`), `svelte` (`^5.60.2`), `svelte-check` (`^4.7.9`), and `vue` (`^3.5.47`), and exposed `customElements` in `packages/svelte/tests/setup.ts` for Svelte `5.60.2`.

## 1.2.0 (engine)

### Breaking

- **`@zealakit/overlay-svelte` now needs Svelte `^5.20.0`** (it uses `$props.id()`).

- **`@zealakit/ui-engine` is a new required peer.** Install it once per app next to any overlay
  adapter: `npm i @zealakit/ui-engine @zealakit/overlay-react`. Overlay still has zero runtime
  dependencies and the engine is never bundled into an adapter.

### Changed

- **The animation timing types now come from `@zealakit/ui-engine/presence`** (E37). The public names and members (`AnimationConfig`, `ResolvedAnimationConfig`, `AnimationEasing`, `AnimationTimingFunction`) are unchanged, and overlay still owns its defaults (160 ms, 0, `ease-in-out`, off unless requested). No code change for users.

### Fixed

- React: after Escape (or any close), focus returns to the Dialog's trigger. The focus trap stayed active during the exit and pulled focus back from the trigger before the unmount dropped it to `body`.
- Vue, Svelte and Vanilla (`initOverlays`): a popover or tooltip inside a modal dialog is now
  portaled into the dialog's content instead of `document.body`, as React already did. Before, the
  dialog's focus trap took focus away from everything in the popover, so its inputs could not be
  used. **DOM change:** such content is now a descendant of the dialog's content, so the dialog's
  styles, `overflow` and CSS selectors apply to it. An explicit portal target or turning the portal
  off is respected.
- Svelte: trigger and content parts render ids and trigger ARIA on the server.
- Svelte: `createPositioner().setOptions` now resets an option passed as `undefined`.
- Vue: the trigger and content parts render their ids and trigger ARIA on the server, so
  hydration no longer adds them after mount. Generated ids now come from Vue's `useId()`.

### Changed

- **Context-menu triggers no longer set `aria-expanded`** (all four adapters). The trigger is a
  generic element, where ARIA does not allow the attribute (axe `aria-allowed-attr`, critical).
  `aria-haspopup="menu"`, `aria-controls` while open and `data-state` are unchanged; style open
  triggers with `[data-state="open"]`. Submenu triggers keep `aria-expanded`.
- Generated ids are engine ids: `zealakit-overlay-N` instead of `overlay-N`. Every `aria-controls` /
  `aria-labelledby` relation still points at the right element; only the visible string changed.
- Scroll lock now targets `documentElement` instead of `body` (§6 of the engine spec).
- An outside press walks the layer chain, so pressing empty page closes a nested chain top-first
  rather than only the topmost layer; a press inside a layer stops the walk.
- Releasing a parent layer notifies descendants with `parent-dismissed`; a child that ignores it is
  re-parented instead of silently removed (engine D4).
- Tooltips are non-modal engine layers: Escape and outside-press dismissal come from the shared
  listeners, and an input inside a tooltip that calls `preventDefault()` on Escape keeps it open
  (engine E3). The React adapter no longer adds capture-phase document listeners.
- Escape follows the engine rules: `dismissOnEscape: false` swallows the key (E1). A "pass Escape
  down to the layer below" option (`escapeKey: "ignore"`) is **not exposed yet**; it is a recorded
  follow-up for when a consumer needs it.
- Context menus open on touch long press and with `Shift+F10` / the ContextMenu key through the
  engine's `onContextMenu`; the follow-up synthetic `contextmenu` is suppressed once.
- Menu typeahead is the engine's: 500 ms buffer, accent folding (Vietnamese `đ`), repeated-character
  cycling, and "start after the active item".
- `Placement` and `Side` are the engine's types. Overlay keeps the legacy `-center` spellings as
  deprecated aliases until its next major; new code should import `Placement` from
  `@zealakit/ui-engine/position`.

### Removed

- `createLayerManager`, `createTypeaheadBuffer`, `focusMenuTypeahead` and the `TypeaheadBuffer` type
  are gone from `@zealakit/overlay-core`. Use the engine (`createLayer`, `createTypeahead`) or the
  remaining menu helpers (`getMenuItems`, `moveMenuFocus`, `focusMenuItem`).
- The page-global `overlay-id` and `shared-layer-stack` keys. The only page-global state left is
  overlay's ref-counted modal background (X6), which moves into the engine when a second package
  needs a modal.
