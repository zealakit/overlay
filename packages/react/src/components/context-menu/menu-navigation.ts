"use client";

import { useCallback, useEffect, useMemo, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createTypeahead } from "@zealakit/ui-engine/keyboard";
import {
  focusFirstMenuItem,
  focusLastMenuItem,
  focusMenuItem,
  getActiveElement,
  getMenuItems,
  moveMenuFocus,
} from "@zealakit/overlay-core";

export function useMenuAutoFocus(container: HTMLElement | null, enabled: boolean): void {
  useEffect(() => {
    if (!enabled || !container) {
      return;
    }
    focusFirstMenuItem(container);
  }, [container, enabled]);
}

export function useMenuNavigation(
  container: HTMLElement | null,
  enabled: boolean,
): (event: ReactKeyboardEvent<HTMLElement>) => void {
  const typeahead = useMemo(
    () =>
      createTypeahead({
        items: () => (container === null ? [] : getMenuItems(container)),
        getActiveIndex: () => {
          if (container === null) {
            return -1;
          }
          const active = getActiveElement(container.ownerDocument);
          return active === null ? -1 : getMenuItems(container).indexOf(active as HTMLElement);
        },
        onMatch: (item) => {
          focusMenuItem(item);
        },
      }),
    [container],
  );

  useEffect(() => () => typeahead.destroy(), [typeahead]);

  return useCallback(
    (event: ReactKeyboardEvent<HTMLElement>) => {
      if (!enabled || !container || event.defaultPrevented) {
        return;
      }
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        moveMenuFocus(container, event.key === "ArrowDown" ? 1 : -1);
        return;
      }
      if (event.key === "Home") {
        event.preventDefault();
        focusFirstMenuItem(container);
        return;
      }
      if (event.key === "End") {
        event.preventDefault();
        focusLastMenuItem(container);
        return;
      }
      if (event.key.length === 1 && event.key !== " ") {
        // Engine typeahead: accent folding, repeated-character cycling, and the
        // "start after the active item" rule are shared with every package.
        if (typeahead.handleKeyDown(event.nativeEvent)) {
          event.preventDefault();
        }
      }
    },
    [container, enabled, typeahead],
  );
}
