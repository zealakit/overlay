import { moveToPortal, restorePortal, type PortalState } from "@zealakit/overlay";
import type { Action } from "svelte/action";

export type PortalActionParams = {
  /** CSS selector or element. Defaults to `document.body`. */
  target?: string | Element | null;
  disabled?: boolean;
};

/**
 * `use:portal` — move an element into a portal target for its lifetime and
 * restore its original position when destroyed.
 */
export const portal: Action<HTMLElement, PortalActionParams | undefined> = (node, params) => {
  let current = params;
  let state: PortalState | null = null;

  const resolveTarget = (target: PortalActionParams["target"]): Element | null => {
    if (typeof target === "string") {
      if (target.startsWith("#")) {
        const byId = target.length > 1 ? document.getElementById(target.slice(1)) : null;
        if (byId) {
          return byId;
        }
      }
      try {
        return document.querySelector(target);
      } catch {
        return null;
      }
    }
    return target ?? document.body;
  };

  const move = (): void => {
    if (state) {
      return;
    }
    const target = resolveTarget(current?.target);
    if (target) {
      state = moveToPortal(node, target);
    }
  };

  const restore = (): void => {
    restorePortal(state);
    state = null;
  };

  if (!current?.disabled) {
    move();
  }

  return {
    update(next) {
      const prevTarget = current?.target;
      const prevDisabled = Boolean(current?.disabled);
      current = next;
      const nextTarget = next?.target;
      const nextDisabled = Boolean(next?.disabled);
      if (prevTarget === nextTarget && prevDisabled === nextDisabled) {
        return;
      }
      restore();
      if (!nextDisabled) {
        move();
      }
    },
    destroy() {
      restore();
    },
  };
};
