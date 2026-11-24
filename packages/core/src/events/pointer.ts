import { isPrimaryPointer } from "@zealakit/ui-engine/pointer";
import { isOutsidePress } from "./outside.js";

export { isPrimaryPointer };

/**
 * A left-button press outside every supplied element.
 *
 * Secondary buttons (right/middle) deliberately do not dismiss overlays.
 * Containment is decided by the engine's composed-path helper (D6), so shadow
 * DOM and portaled children behave exactly like layers do.
 *
 * @param event The pointer event.
 * @param elements The interaction boundaries.
 */
export function isPointerOutside(
  event: PointerEvent,
  elements: readonly (Element | null | undefined)[],
): boolean {
  return isPrimaryPointer(event) && isOutsidePress(event, elements);
}
