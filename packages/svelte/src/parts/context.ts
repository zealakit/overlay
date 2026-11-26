import { getContext, setContext } from "svelte";
import { createId } from "@zealakit/ui-engine";
import type { OverlayChangeReason, OverlayControllerKind } from "@zealakit/overlay-core";

/** State shared by every part of one overlay root. */
export type OverlayPartsContext = {
  readonly kind: OverlayControllerKind;
  readonly isOpen: boolean;
  /** SSR-stable id for the content element; the controller keeps an id it finds. */
  readonly contentId: string;
  /** Id of the content element in use, for `aria-controls`. */
  readonly controlsId: string;
  readonly titleId: string | null;
  readonly descriptionId: string | null;
  /** A Dialog that traps focus and blocks the page behind it. */
  readonly isModalDialog: boolean;
  readonly contentElement: HTMLElement | null;
  setTrigger(element: HTMLElement | null): void;
  setContent(element: HTMLElement | null): void;
  setBackdrop(element: HTMLElement | null): void;
  setArrow(element: HTMLElement | null): void;
  setTitleId(id: string | null): void;
  setDescriptionId(id: string | null): void;
  open(reason?: OverlayChangeReason): void;
  close(reason?: OverlayChangeReason): void;
  toggle(reason?: OverlayChangeReason): void;
};

const key = Symbol("zealakit-overlay");
const dialogContentKey = Symbol("zealakit-overlay-dialog-content");

/**
 * The content element of an enclosing modal Dialog. A nested Popover or Tooltip
 * portals into it, as in overlay-react: portaled to `body` it would be outside
 * the Dialog's focus trap, which then takes focus away from it.
 */
export function setDialogContent(element: () => HTMLElement | null): void {
  setContext(dialogContentKey, element);
}

export function getDialogContent(): (() => HTMLElement | null) | undefined {
  return getContext(dialogContentKey);
}

export function setOverlayContext(context: OverlayPartsContext): void {
  setContext(key, context);
}

export function getOverlayContext(part: string): OverlayPartsContext {
  const context = getContext<OverlayPartsContext | undefined>(key);
  if (!context) {
    throw new Error(
      `[overlay-svelte] <${part}> must be used inside an overlay root such as <Popover>.`,
    );
  }
  return context;
}

/** Client-only id; parts assign it after mount so SSR output stays stable. */
export function nextId(prefix: string): string {
  // X11: one page-wide counter from the engine, shared with every other package.
  return createId(prefix);
}
