import { createScrollLock } from "@zealakit/ui-engine";
import type { Cleanup } from "../types/lifecycle.js";

declare const process: { env: Record<string, string | undefined> } | undefined;

/**
 * Reference-counted page scroll lock (spec §6).
 *
 * Thin compatibility wrapper over the engine's `createScrollLock()`:
 * - the engine locks `documentElement` (not `body`) and restores its inline
 *   `overflow` and `padding-right` exactly;
 * - the count is page-wide, so nested dialogs and every adapter share it;
 * - `documentRef` is kept only for signature compatibility. The engine locks
 *   the main document; another document is ignored with a development warning.
 *
 * `@deprecated use createScrollLock from @zealakit/ui-engine`
 */
export function lockBodyScroll(documentRef?: Document): Cleanup {
  if (documentRef !== undefined && typeof document !== "undefined" && documentRef !== document) {
    if (typeof process === "undefined" ? false : process.env.NODE_ENV !== "production") {
      console.warn(
        "[@zealakit/overlay-core] lockBodyScroll() ignores a non-page document; " +
          "the engine locks the main document (§6).",
      );
    }
  }

  return createScrollLock();
}
