import { createTypeahead } from "@zealakit/ui-engine/keyboard";
import { onContextMenu as onContextMenuRequest } from "@zealakit/ui-engine/pointer";
import {
  focusFirstMenuItem,
  focusLastMenuItem,
  focusMenuItem,
  getMenuItems,
  moveMenuFocus,
} from "../menu/navigation.js";
import { getActiveElement } from "../focus/focus.js";
import type { Cleanup } from "../types/lifecycle.js";
import type { ControllerHost } from "./host.js";

export type ContextMenuPoint = { x: number; y: number };

export type ContextMenuBehavior = {
  /** Explicit anchor point; `null` anchors to the trigger. */
  point: ContextMenuPoint | null;
  attach(): void;
  detach(): void;
  /** Forget typeahead input (called on every close). */
  reset(): void;
};

/** Pointer/keyboard invocation, item navigation, and selection for menus. */
export function createContextMenuBehavior(host: ControllerHost): ContextMenuBehavior {
  let detachContextMenu: Cleanup | null = null;
  let disabledGuard: ((event: Event) => void) | null = null;

  const isMenu = (): boolean => host.getOptions().kind === "context-menu";

  const typeahead = createTypeahead({
    items: () => getMenuItems(host.getOptions().content),
    getActiveIndex: () => {
      const items = getMenuItems(host.getOptions().content);
      const active = getActiveElement(host.doc);
      return active === null ? -1 : items.indexOf(active as HTMLElement);
    },
    onMatch: (item) => {
      focusMenuItem(item);
    },
  });

  const behavior: ContextMenuBehavior = {
    point: null,
    attach() {},
    detach() {},
    reset() {
      typeahead.reset();
    },
  };

  // The engine normalizes mouse, keyboard (Shift+F10 / ContextMenu) and touch
  // long press, including Android's duplicate `contextmenu` suppression (E5-style).
  const handleContextMenu = (request: {
    clientX: number;
    clientY: number;
    pointerType: string;
    originalEvent: Event;
  }): void => {
    if (host.isDisabled() || !isMenu()) {
      return;
    }
    request.originalEvent.preventDefault();
    behavior.point =
      request.pointerType === "keyboard" ? null : { x: request.clientX, y: request.clientY };
    host.requestOpen("trigger");
  };

  const onMenuKeyDown = (event: KeyboardEvent): void => {
    const { content } = host.getOptions();
    if (!isMenu() || event.defaultPrevented) {
      return;
    }
    const items = getMenuItems(content);
    if (items.length === 0) {
      return;
    }
    const active = getActiveElement(host.doc);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      // Kept local instead of createRovingFocus: a menu must not enter a
      // submenu with a vertical arrow, and this walker also owns the trigger's
      // submenu hand-off (01-1 Step 6 decision, recorded in the commit body).
      event.preventDefault();
      moveMenuFocus(content, event.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if (event.key === "Home") {
      event.preventDefault();
      focusFirstMenuItem(content);
      return;
    }
    if (event.key === "End") {
      event.preventDefault();
      focusLastMenuItem(content);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      if (active instanceof HTMLElement && items.includes(active)) {
        event.preventDefault();
        active.click();
      }
      return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      // Engine typeahead: 500 ms buffer, accent folding (Vietnamese `đ`),
      // repeated-character cycling, and "start after the active item".
      if (typeahead.handleKeyDown(event)) {
        event.preventDefault();
      }
    }
  };

  const onMenuClick = (event: MouseEvent): void => {
    const options = host.getOptions();
    if (!isMenu() || event.defaultPrevented) {
      return;
    }
    const target = event.target as Element | null;
    const item = target?.closest<HTMLElement>(
      '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]',
    );
    if (!item || !options.content.contains(item)) {
      return;
    }
    if (item.getAttribute("aria-disabled") === "true" || item.hasAttribute("disabled")) {
      return;
    }
    options.onSelect?.(item, event);
    const role = item.getAttribute("role");
    if (role === "menuitem" && !item.hasAttribute("data-keep-open")) {
      host.requestClose("select");
    }
  };

  let bound: { trigger: HTMLElement; content: HTMLElement } | null = null;

  behavior.attach = () => {
    const { trigger, content } = host.getOptions();
    bound = { trigger, content };
    // A disabled trigger keeps the browser's own context menu: the engine
    // helper always suppresses it, so stop the event before the helper sees it.
    disabledGuard = (event: Event): void => {
      if (host.isDisabled()) {
        event.stopImmediatePropagation();
      }
    };
    trigger.addEventListener("contextmenu", disabledGuard);
    detachContextMenu = onContextMenuRequest(trigger, handleContextMenu);
    content.addEventListener("keydown", onMenuKeyDown);
    content.addEventListener("click", onMenuClick);
  };
  behavior.detach = () => {
    if (!bound) {
      return;
    }
    const { trigger, content } = bound;
    bound = null;
    if (disabledGuard !== null) {
      trigger.removeEventListener("contextmenu", disabledGuard);
      disabledGuard = null;
    }
    detachContextMenu?.();
    detachContextMenu = null;
    content.removeEventListener("keydown", onMenuKeyDown);
    content.removeEventListener("click", onMenuClick);
    typeahead.destroy();
  };

  return behavior;
}
