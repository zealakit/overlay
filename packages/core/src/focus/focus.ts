import { createFocusScope } from "@zealakit/ui-engine";
import type { FocusScopeOptions } from "@zealakit/ui-engine";
import type { Cleanup } from "../types/lifecycle.js";
import { isEscapeKey } from "../events/keyboard.js";
import { listen } from "../lifecycle/events.js";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "object",
  "embed",
  "audio[controls]",
  "video[controls]",
  "summary",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

function isHidden(element: HTMLElement, hiddenCache?: Map<Element, boolean>): boolean {
  if (element.closest("[hidden], [inert], [aria-hidden='true']")) {
    return true;
  }

  const view = element.ownerDocument.defaultView;
  if (!view) {
    return false;
  }

  if (view.getComputedStyle(element).visibility === "hidden") {
    return true;
  }

  let current: Element | null = element;
  const visited: Element[] = [];
  let hidden = false;
  while (current !== null) {
    const cached = hiddenCache?.get(current);
    if (cached !== undefined) {
      hidden = cached;
      break;
    }
    visited.push(current);
    const style = view.getComputedStyle(current);
    if (style.display === "none") {
      hidden = true;
      break;
    }
    current = current.parentElement;
  }

  if (hiddenCache) {
    for (const node of visited) {
      hiddenCache.set(node, hidden);
    }
  }
  return hidden;
}

function isDisabled(element: HTMLElement): boolean {
  if (element.hasAttribute("disabled")) {
    return true;
  }

  try {
    return element.matches(":disabled");
  } catch {
    return false;
  }
}

/**
 * True when an element can currently receive keyboard focus.
 *
 * Visibility is checked through hidden/inert/aria-hidden ancestors and computed
 * styles. Layout metrics are deliberately not required because non-browser DOM
 * implementations (and happy-dom in tests) do not lay out elements.
 */
function isFocusableWithCache(
  element: Element | null | undefined,
  hiddenCache?: Map<Element, boolean>,
): element is HTMLElement {
  if (!element?.isConnected) {
    return false;
  }

  const candidate = element as HTMLElement;
  if (typeof candidate.focus !== "function") {
    return false;
  }
  if (!candidate.matches(FOCUSABLE_SELECTOR) || candidate.tabIndex < 0) {
    return false;
  }
  return !isDisabled(candidate) && !isHidden(candidate, hiddenCache);
}

export function isFocusable(element: Element | null | undefined): element is HTMLElement {
  return isFocusableWithCache(element);
}

/** Elements inside `container` that can receive focus, in DOM order. */
export function getFocusableElements(container: Element): HTMLElement[] {
  const hiddenCache = new Map<Element, boolean>();
  return [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)].filter((el) =>
    isFocusableWithCache(el, hiddenCache),
  );
}

/**
 * Focus an element if it is connected and focusable. Returns whether focus
 * actually moved.
 */
export function focusElement(element: Element | null | undefined): boolean {
  if (!element?.isConnected) {
    return false;
  }

  const candidate = element as HTMLElement;
  if (typeof candidate.focus !== "function") {
    return false;
  }

  candidate.focus();
  return getActiveElement(element.ownerDocument) === element;
}

/**
 * Focus the first focusable element inside `container`.
 *
 * Candidates are tried in order; hidden/disabled nodes that still match the
 * selector cannot block a later valid candidate.
 */
export function focusFirst(container: Element): HTMLElement | null {
  for (const element of getFocusableElements(container)) {
    if (focusElement(element)) {
      return element;
    }
  }
  return null;
}

/** Restore focus to a previously captured element, when it still exists. */
export function restoreFocus(element: Element | null | undefined): boolean {
  return focusElement(element);
}

/** Resolve the deepest active element, including open shadow roots. */
export function getActiveElement(root?: Document | ShadowRoot | null): Element | null {
  const documentRef = root ?? (typeof document !== "undefined" ? document : null);
  if (!documentRef) {
    return null;
  }

  let active = documentRef.activeElement;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active;
}

export type FocusContainmentTarget =
  | "first"
  | "container"
  | Element
  | (() => Element | null)
  | null;

export type FocusContainmentOptions = {
  container: Element | (() => Element | null);
  /** Defaults to true. */
  enabled?: boolean;
  /**
   * Optional focus target when containment turns on. `"first"` focuses the
   * first focusable descendant; `"container"` focuses the container itself
   * (it should be focusable, e.g. `tabindex="-1"`).
   */
  initialFocus?: FocusContainmentTarget;
  /** Restore the previously active element when containment turns off. */
  restoreFocus?: boolean;
  /** Called for Escape while containment is enabled. */
  onEscape?: (event: KeyboardEvent) => void;
  /**
   * Optional predicate for nested layers. Return false to yield focus handling
   * to a child layer while it is active.
   */
  shouldContain?: (event: Event) => boolean;
};

export type FocusContainment = {
  readonly isEnabled: boolean;
  setEnabled(enabled: boolean): void;
  /** Temporarily detach without restoring focus (for a nested child layer). */
  suspend(): void;
  /** Reattach after `suspend()` without recapturing or moving focus. */
  resume(): void;
  focusFirst(): HTMLElement | null;
  focusContainer(): boolean;
  restore(): boolean;
  dispose(): void;
};

function resolveTarget(
  target: Exclude<FocusContainmentTarget, "first" | "container" | null>,
): Element | null {
  return typeof target === "function" ? target() : target;
}

/**
 * Reusable focus containment (a focus trap primitive).
 *
 * While enabled:
 * - Tab/Shift+Tab wrap inside the container.
 * - Focus moving outside the container is redirected back.
 * - Focusable elements are queried on demand, so dynamic content works without
 *   a MutationObserver.
 *
 * It does not set ARIA attributes, roles, or `inert`; those remain component
 * responsibilities. Use `shouldContain` or disable the parent controller when a
 * nested child layer needs its own containment.
 */
export function createFocusContainment(options: FocusContainmentOptions): FocusContainment {
  const scope = createFocusScope({
    // Overlay works in `Element`; the engine's sources are `HTMLElement`.
    container: options.container as FocusScopeOptions["container"],
    trap: true,
    initialFocus: "none",
    returnFocus: false,
  });

  let enabled = false;
  let disposed = false;
  let scopeActive = false;
  let captured: Element | null = null;
  let removeEscape: Cleanup | null = null;
  let removeShouldContainGuard: Cleanup | null = null;

  const resolveContainer = (): Element | null =>
    typeof options.container === "function" ? options.container() : options.container;

  const restore = (): boolean => {
    if (!options.restoreFocus || !captured) {
      return false;
    }
    const target = captured;
    captured = null;
    return restoreFocus(target);
  };

  const focusInitial = (container: Element): void => {
    const target = options.initialFocus;
    if (!target) {
      return;
    }
    if (target === "first") {
      focusFirst(container);
      return;
    }
    if (target === "container") {
      focusElement(container);
      return;
    }
    focusElement(resolveTarget(target));
  };

  const attachEscape = (documentRef: Document): void => {
    if (options.onEscape === undefined || removeEscape !== null) {
      return;
    }
    removeEscape = listen<KeyboardEvent>(documentRef, "keydown", (event) => {
      if (
        !enabled ||
        disposed ||
        event.defaultPrevented ||
        !isEscapeKey(event) ||
        options.shouldContain?.(event) === false
      ) {
        return;
      }
      options.onEscape?.(event);
    });
  };

  const detachEscape = (): void => {
    removeEscape?.();
    removeEscape = null;
  };

  const attachShouldContainGuard = (documentRef: Document): void => {
    if (options.shouldContain === undefined || removeShouldContainGuard !== null) {
      return;
    }
    const syncScope = (event: Event): void => {
      if (!enabled || disposed) {
        return;
      }
      const allow = options.shouldContain?.(event) ?? true;
      if (!allow && scopeActive) {
        scopeActive = false;
        scope.deactivate({ returnFocus: false });
      } else if (allow && !scopeActive) {
        scopeActive = true;
        scope.activate();
      }
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Tab") {
        syncScope(event);
      }
    };
    documentRef.addEventListener("keydown", onKeyDown, true);
    documentRef.addEventListener("focusin", syncScope, true);
    removeShouldContainGuard = () => {
      documentRef.removeEventListener("keydown", onKeyDown, true);
      documentRef.removeEventListener("focusin", syncScope, true);
    };
  };

  const detachShouldContainGuard = (): void => {
    removeShouldContainGuard?.();
    removeShouldContainGuard = null;
  };

  const activateScope = (documentRef: Document): void => {
    attachShouldContainGuard(documentRef);
    if (!scopeActive) {
      scopeActive = true;
      scope.activate();
    }
  };

  const deactivateScope = (): void => {
    detachShouldContainGuard();
    if (scopeActive) {
      scopeActive = false;
      scope.deactivate({ returnFocus: false });
    }
  };

  const setEnabled = (next: boolean): void => {
    if (disposed || enabled === next) {
      return;
    }

    if (next) {
      const container = resolveContainer();
      if (!container?.isConnected) {
        return;
      }
      captured = options.restoreFocus ? getActiveElement(container.ownerDocument) : null;
      enabled = true;
      activateScope(container.ownerDocument);
      attachEscape(container.ownerDocument);
      focusInitial(container);
      return;
    }

    enabled = false;
    detachEscape();
    // The wrapper owns capture/restore, so the engine must not move focus.
    deactivateScope();
    restore();
  };

  const suspend = (): void => {
    if (disposed || !enabled) {
      return;
    }
    enabled = false;
    detachEscape();
    deactivateScope();
  };

  const resume = (): void => {
    if (disposed || enabled) {
      return;
    }
    const container = resolveContainer();
    if (!container?.isConnected) {
      return;
    }
    enabled = true;
    activateScope(container.ownerDocument);
    attachEscape(container.ownerDocument);
  };

  const controller: FocusContainment = {
    get isEnabled() {
      return enabled;
    },
    setEnabled,
    suspend,
    resume,
    focusFirst() {
      const container = resolveContainer();
      return container ? focusFirst(container) : null;
    },
    focusContainer() {
      const container = resolveContainer();
      return container ? focusElement(container) : false;
    },
    restore,
    dispose() {
      if (disposed) {
        return;
      }
      if (enabled) {
        setEnabled(false);
      } else {
        restore();
      }
      disposed = true;
      detachEscape();
    },
  };

  controller.setEnabled(options.enabled ?? true);

  return controller;
}
