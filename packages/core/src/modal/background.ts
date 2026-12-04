import { createModalBackground } from "@zealakit/ui-engine";
import type { Cleanup } from "../types/lifecycle.js";

/**
 * Mark every body-level sibling of `roots` inert and `aria-hidden` while a
 * modal is open. Live regions and non-visual elements are left alone.
 *
 * Delegates to `@zealakit/ui-engine`'s `createModalBackground` so coexisting
 * `overlay` and `ui-engine` modals share one per-document stack and never
 * corrupt each other's `inert`/`aria-hidden` attributes.
 */
export function acquireModalBackground(documentRef: Document, roots: readonly Element[]): Cleanup {
  if (!documentRef.body) {
    return () => {};
  }
  return createModalBackground(roots as readonly HTMLElement[]);
}
