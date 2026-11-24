/**
 * Why a layer was closed.
 *
 * Overlay's union is wider than the engine's `DismissReason`; the mapping is:
 * - `"escape-key"`, `"outside-press"`, `"focus-outside"`, `"parent-dismissed"`
 *   are the engine's reasons, passed through unchanged;
 * - `"reference-press"` (the trigger was pressed) and `"imperative"` (an app
 *   called `close()`) are overlay product reasons and never come from the
 *   engine.
 */
export type DismissReason =
  | "escape-key"
  | "outside-press"
  | "reference-press"
  | "imperative"
  /** Engine: focus moved outside a linked focus scope. */
  | "focus-outside"
  /** Engine: an ancestor layer was released. */
  | "parent-dismissed";
