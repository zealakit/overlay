import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { createDialog, createLayerStack, createOverlay } from "../dist/index.js";
import { dispatchPointer, resetDom, setBox } from "./support/dom.ts";

beforeEach(resetDom);

/**
 * Parallel (non-modal) overlays through the overlay API, engine rules E15–E17.
 *
 * The overlay API exposes `outsidePress: false` (a layer that is skipped by the
 * outside-press walk) and `modal`. It does **not** expose `escapeKey: "ignore"`
 * yet, so E15's "Escape passes down to the layer below" stays a documented
 * follow-up rather than new API in this plan (01-2 Step 3).
 */

type Fixture = {
  reference: HTMLButtonElement;
  content: HTMLDivElement;
  overlay: ReturnType<typeof createOverlay>;
};

function makeOverlay(
  stack: ReturnType<typeof createLayerStack>,
  options: { defaultOpen?: boolean; dismissOnOutsidePress?: boolean } = {},
): Fixture {
  const wrapper = document.createElement("div");
  const reference = document.createElement("button");
  reference.type = "button";
  const content = document.createElement("div");
  content.id = `content-${Math.random().toString(36).slice(2)}`;
  wrapper.append(content);
  document.body.append(wrapper, reference);
  setBox(reference, { x: 10, y: 20, width: 100, height: 40 });
  setBox(content, { x: 0, y: 100, width: 200, height: 80 });

  const overlay = createOverlay({
    reference,
    floating: content,
    stack,
    defaultOpen: options.defaultOpen ?? true,
    dismissOnOutsidePress: options.dismissOnOutsidePress,
  });

  return { reference, content, overlay };
}

test("[E16] an outside press closes the popover below but skips the pinned panel", () => {
  const stack = createLayerStack({ document });
  const popover = makeOverlay(stack);
  const panel = makeOverlay(stack, { dismissOnOutsidePress: false });

  assert.equal(popover.overlay.isOpen, true);
  assert.equal(panel.overlay.isOpen, true);

  // A press on empty page is outside both layers.
  const target = document.createElement("p");
  document.body.append(target);
  dispatchPointer(target);

  assert.equal(panel.overlay.isOpen, true, "the pinned panel stays open (E16)");
  assert.equal(popover.overlay.isOpen, false, "the layer below still closes (E16)");

  panel.overlay.destroy();
  popover.overlay.destroy();
});

test("[E17] a modal opened above a parallel panel makes the panel inert", () => {
  const stack = createLayerStack({ document });
  const panel = makeOverlay(stack, { dismissOnOutsidePress: false });

  const trigger = document.createElement("button");
  trigger.type = "button";
  const dialogContent = document.createElement("div");
  document.body.append(dialogContent, trigger);
  const dialog = createDialog({
    trigger,
    content: dialogContent,
    stack,
    defaultOpen: true,
  });

  // Overlay's modal background inerts every body-level sibling of the dialog,
  // so the parallel panel's tree is unreachable while the dialog is open.
  assert.equal(panel.reference.hasAttribute("inert"), true, "the panel's trigger is inert");
  assert.equal(panel.content.closest("[inert]") !== null, true, "the panel's content is inert");
  assert.equal(dialogContent.hasAttribute("inert"), false, "the dialog itself is not inert");

  dialog.destroy();
  assert.equal(panel.reference.hasAttribute("inert"), false, "closing restores the panel");

  panel.overlay.destroy();
});
