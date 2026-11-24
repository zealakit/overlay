import type { ElementSource } from "@zealakit/ui-engine";
import { isPointerInside } from "@zealakit/ui-engine/pointer";

/**
 * True when the event target is outside every supplied element.
 *
 * Thin wrapper on the engine's composed-path containment (D6), so shadow-DOM
 * targets, portaled children, and synthetic events follow the same rule the
 * layer stack uses.
 *
 * @param event The event to test.
 * @param elements The interaction boundaries.
 */
export function isOutsidePress(
  event: Event,
  elements: readonly (Element | null | undefined)[],
): boolean {
  const sources = elements.filter(
    (element): element is Element => element !== null && element !== undefined,
  );
  if (sources.length === 0) {
    return true;
  }
  // Overlay boundaries are any `Element`; the engine helper defaults its
  // generic to `HTMLElement`, and every real boundary here is one.
  return !isPointerInside(event as PointerEvent, sources as unknown as readonly ElementSource[]);
}
