/** Why a layer was closed. */
export type DismissReason =
  | "escape-key"
  | "outside-press"
  | "reference-press"
  | "imperative"
  /** Engine: focus moved outside a linked focus scope. */
  | "focus-outside"
  /** Engine: an ancestor layer was released. */
  | "parent-dismissed";
