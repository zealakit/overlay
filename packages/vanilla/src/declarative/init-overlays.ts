import {
  type AnimationSetting,
  type OverlayController,
  type OverlayControllerKind,
  type Placement,
  type Strategy,
  createOverlayController,
  isBrowser,
} from "@zealakit/overlay";
import { createId } from "@zealakit/ui-engine";

export type OverlayInstances = {
  /** Number of overlays created by this call. */
  readonly size: number;
  /** Find a controller by host id or by the host element. */
  get(target: string | Element): OverlayController | undefined;
  /** Initialize hosts added since the last call and destroy removed ones. */
  refresh(): void;
  /** Destroy every controller created by this call. Safe to repeat. */
  destroy(): void;
};

type Entry = { controller: OverlayController; stop: () => void };

/** Hosts that already own a controller; guards against double initialization. */
const initialized = new WeakMap<Element, Entry>();

const KINDS: readonly OverlayControllerKind[] = ["popover", "tooltip", "dialog", "context-menu"];

function number(value: string | undefined): number | undefined {
  if (value === undefined || value === "") {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function flag(value: string | undefined): boolean | undefined {
  return value === undefined ? undefined : value !== "false";
}

function animation(data: DOMStringMap): AnimationSetting | undefined {
  const value = data.animation;
  if (value === undefined || value === "false") {
    return undefined;
  }
  if (value === "" || value === "true") {
    const duration = number(data.animationDuration);
    return duration === undefined ? true : { duration };
  }
  if (value === "fade" || value === "expand") {
    const duration = number(data.animationDuration);
    return duration === undefined ? { type: value } : { type: value, duration };
  }
  return true;
}

/** Build the arrow option without an undefined `size` key (eOPT). */
function arrowOption(element: HTMLElement, size: number | undefined) {
  return size === undefined ? { element } : { element, size };
}

/**
 * The content element of an enclosing modal dialog. A nested popover or tooltip
 * portals into it, as in overlay-react: portaled to `body` it would be outside
 * the dialog's focus trap, which then takes focus away from it.
 */
function enclosingDialogContent(host: HTMLElement): HTMLElement | null {
  for (let node = host.parentElement; node; node = node.parentElement) {
    if (!node.matches("[data-content]")) continue;
    const owner = node.closest<HTMLElement>("[data-overlay]");
    if (owner?.dataset.overlay === "dialog" && flag(owner.dataset.modal) !== false) return node;
  }
  return null;
}

const PLACEMENTS: ReadonlySet<string> = new Set<Placement>([
  "top",
  "top-start",
  "top-end",
  "right",
  "right-start",
  "right-end",
  "bottom",
  "bottom-start",
  "bottom-end",
  "left",
  "left-start",
  "left-end",
]);

const STRATEGIES: ReadonlySet<string> = new Set<Strategy>(["absolute", "fixed"]);

function ownedDescendant(content: HTMLElement, selector: string): HTMLElement | null {
  for (const candidate of content.querySelectorAll<HTMLElement>(selector)) {
    if (candidate.closest("[data-content]") === content) {
      return candidate;
    }
  }
  return null;
}

function portal(host: HTMLElement, kind: OverlayControllerKind): Element | null {
  const data = host.dataset;
  const ownerDoc = host.ownerDocument;
  if (data.portal === "inline") {
    return null;
  }
  if (data.portal?.startsWith("#")) {
    const id = data.portal.slice(1);
    const rootNode = host.getRootNode();
    const byId = id
      ? typeof ShadowRoot !== "undefined" && rootNode instanceof ShadowRoot
        ? rootNode.getElementById(id)
        : ownerDoc.getElementById(id)
      : null;
    if (byId) {
      return byId;
    }
    return ownerDoc.body;
  }
  const followsDialog = kind === "popover" || kind === "tooltip" || kind === "context-menu";
  return (followsDialog && enclosingDialogContent(host)) || ownerDoc.body;
}

function initialFocus(value: string | undefined): "container" | "first" | null | undefined {
  if (value === "none") {
    return null;
  }
  return value === "container" || value === "first" ? value : undefined;
}

function ensureId(element: Element, prefix: string): string {
  if (!element.id) {
    // X11: engine ids, so a stampede of overlay copies cannot collide.
    element.id = createId(prefix);
  }
  return element.id;
}

function create(host: HTMLElement): Entry | null {
  const kind = host.dataset.overlay as OverlayControllerKind;
  if (!KINDS.includes(kind)) {
    return null;
  }
  const backdrop = host.querySelector<HTMLElement>(":scope > [data-backdrop]");
  const content =
    host.querySelector<HTMLElement>(":scope > [data-content]") ??
    backdrop?.querySelector<HTMLElement>("[data-content]") ??
    null;
  if (!content) {
    return null;
  }
  const data = host.dataset;

  let trigger = host.querySelector<HTMLElement>(":scope > [data-trigger]");
  let standIn: HTMLButtonElement | null = null;
  if (!trigger) {
    // Programmatic use without a trigger: a hidden stand-in anchors the overlay.
    standIn = host.ownerDocument.createElement("button");
    standIn.type = "button";
    standIn.hidden = true;
    host.prepend(standIn);
    trigger = standIn;
  }

  const arrowElement = ownedDescendant(content, "[data-arrow]");
  const title = ownedDescendant(content, "[data-title]");
  const description = ownedDescendant(content, "[data-description]");
  if (title && kind !== "tooltip") {
    content.setAttribute("aria-labelledby", ensureId(title, "overlay-title"));
  }
  if (description && kind !== "tooltip") {
    content.setAttribute("aria-describedby", ensureId(description, "overlay-description"));
  }
  for (const item of content.querySelectorAll<HTMLElement>("[data-item]")) {
    item.setAttribute("role", "menuitem");
    if (item.dataset.disabled !== undefined) {
      item.setAttribute("aria-disabled", "true");
    }
  }

  // eOPT: a missing `data-*` attribute is undefined, and the option types want
  // the key absent. Read each number once, then spread it only when defined.
  const offset = number(data.offset);
  const alignOffset = number(data.alignOffset);
  const padding = number(data.padding);
  const delay = number(data.delay);
  const closeDelay = number(data.closeDelay);
  const placement =
    data.placement && PLACEMENTS.has(data.placement) ? (data.placement as Placement) : undefined;
  const strategy =
    data.strategy && STRATEGIES.has(data.strategy) ? (data.strategy as Strategy) : undefined;
  const flip = flag(data.flip);
  const shift = flag(data.shift);
  const autoUpdate = flag(data.autoUpdate);
  const dismissOnEscape = flag(data.dismissOnEscape);
  const dismissOnOutsidePress = flag(data.dismissOnOutsidePress);
  const hoverableContent = flag(data.hoverableContent);
  const modal = flag(data.modal);
  const lockScroll = flag(data.lockScroll);
  const trapFocus = flag(data.trapFocus);
  const restoreFocus = flag(data.restoreFocus);
  const animationSetting = animation(data);
  const initialFocusTarget = initialFocus(data.initialFocus);

  const controller = createOverlayController({
    kind,
    trigger,
    content,
    backdrop,
    defaultOpen: data.defaultOpen !== undefined && data.defaultOpen !== "false",
    disabled: data.disabled !== undefined && data.disabled !== "false",
    ...(placement === undefined ? {} : { placement }),
    ...(offset === undefined ? {} : { offset }),
    ...(alignOffset === undefined ? {} : { alignOffset }),
    ...(flip === undefined ? {} : { flip }),
    ...(shift === undefined ? {} : { shift }),
    ...(padding === undefined ? {} : { padding }),
    ...(strategy === undefined ? {} : { strategy }),
    ...(autoUpdate === undefined ? {} : { autoUpdate }),
    ...(data.dir === "rtl" || data.dir === "ltr" ? { dir: data.dir } : {}),
    ...(dismissOnEscape === undefined ? {} : { dismissOnEscape }),
    ...(dismissOnOutsidePress === undefined ? {} : { dismissOnOutsidePress }),
    portal: portal(host, kind),
    ...(animationSetting === undefined ? {} : { animation: animationSetting }),
    arrow: arrowElement ? arrowOption(arrowElement, number(data.arrowSize)) : null,
    ...(delay === undefined ? {} : { delay }),
    ...(closeDelay === undefined ? {} : { closeDelay }),
    ...(hoverableContent === undefined ? {} : { hoverableContent }),
    ...(modal === undefined ? {} : { modal }),
    ...(lockScroll === undefined ? {} : { lockScroll }),
    ...(trapFocus === undefined ? {} : { trapFocus }),
    ...(initialFocusTarget === undefined ? {} : { initialFocus: initialFocusTarget }),
    ...(restoreFocus === undefined ? {} : { restoreFocus }),
    onOpenChange: (open, reason) => {
      host.dispatchEvent(
        new CustomEvent("overlay-change", {
          bubbles: true,
          detail: { open, reason },
        }),
      );
    },
    onSelect: (item, event) => {
      host.dispatchEvent(
        new CustomEvent("overlay-select", {
          bubbles: true,
          detail: { item, event },
        }),
      );
    },
  });

  // `[data-close]` buttons that belong to this overlay's content close it.
  const onContentClick = (event: MouseEvent): void => {
    const target = (event.target as Element | null)?.closest("[data-close]");
    if (target && target.closest("[data-content]") === content) {
      controller.close();
    }
  };
  content.addEventListener("click", onContentClick);

  return {
    controller,
    stop() {
      content.removeEventListener("click", onContentClick);
      controller.destroy();
      standIn?.remove();
    },
  };
}

/**
 * Turn `[data-overlay]` markup into overlay controllers.
 *
 * ```html
 * <div data-overlay="popover" data-placement="bottom-start">
 *   <button data-trigger>Open</button>
 *   <div data-content hidden>…<button data-close>Close</button></div>
 * </div>
 * ```
 *
 * A dialog may wrap its content in `[data-backdrop]`; the wrapper then portals
 * and toggles as one unit.
 *
 * Hosts that already own a controller are skipped, so repeated calls are
 * safe. Call `refresh()` after adding or removing markup.
 */
export function initOverlays(root?: ParentNode): OverlayInstances {
  const owned = new Set<Element>();

  const refresh = (): void => {
    if (!isBrowser()) {
      return;
    }
    const targetRoot = root ?? document;
    for (const host of owned) {
      if (!host.isConnected) {
        initialized.get(host)?.stop();
        initialized.delete(host);
        owned.delete(host);
      }
    }
    for (const host of targetRoot.querySelectorAll<HTMLElement>("[data-overlay]")) {
      if (initialized.has(host)) {
        continue;
      }
      const entry = create(host);
      if (entry) {
        initialized.set(host, entry);
        owned.add(host);
      }
    }
  };

  refresh();

  return {
    get size() {
      return owned.size;
    },
    get(target) {
      let host: Element | null;
      if (typeof target === "string") {
        const targetRoot = root ?? document;
        if (typeof ShadowRoot !== "undefined" && targetRoot instanceof ShadowRoot) {
          host = targetRoot.getElementById(target);
        } else {
          const doc =
            targetRoot.nodeType === 9 ? (targetRoot as Document) : targetRoot.ownerDocument;
          host = doc?.getElementById(target) ?? null;
        }
      } else {
        host = target;
      }
      return host && owned.has(host) ? initialized.get(host)?.controller : undefined;
    },
    refresh,
    destroy() {
      for (const host of owned) {
        initialized.get(host)?.stop();
        initialized.delete(host);
      }
      owned.clear();
    },
  };
}
