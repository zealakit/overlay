import type { Placement as EnginePlacement } from "@zealakit/ui-engine/position";

/**
 * Placement primitives shared by every adapter.
 *
 * The engine owns `Placement` and `Side` (BRD §5 rule 5). Overlay keeps its
 * legacy `-center` spelling as an additive alias until its next major, because
 * `"top-center"` used to be a valid overlay placement and the engine's
 * `"top"` means the same thing.
 */
export type { Side } from "@zealakit/ui-engine/position";

export type Align = "start" | "center" | "end";

/**
 * An overlay placement: every engine placement plus the legacy `-center` forms.
 *
 * @deprecated Prefer `Placement` from `@zealakit/ui-engine/position`; the
 * `-center` aliases disappear in overlay's next major.
 */
export type Placement = EnginePlacement | `${EnginePlacement}-center`;

/** A placement after normalization: center alignment collapses to the bare side. */
export type NormalizedPlacement =
  | "top"
  | "right"
  | "bottom"
  | "left"
  | "top-start"
  | "top-end"
  | "right-start"
  | "right-end"
  | "bottom-start"
  | "bottom-end"
  | "left-start"
  | "left-end";

export type Size = {
  width: number;
  height: number;
};

/** A viewport-relative rectangle, structurally compatible with `DOMRect`. */
export type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
};
