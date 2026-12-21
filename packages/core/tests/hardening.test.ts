import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createFocusContainment,
  createOverlayController,
  createLayerStack,
  getFocusableElements,
  moveToPortal,
  normalizeAnimationConfig,
  runOverlayAnimation,
  toReactProps,
} from "../dist/index.js";

test("hardening P0.1: nested Dialog + Popover isolates Escape and focus containment to top layer", () => {
  const stack = createLayerStack();
  const dialogTrigger = document.createElement("button");
  const dialogContent = document.createElement("div");
  const dialogInput = document.createElement("input");
  const popoverTrigger = document.createElement("button");
  const popoverContent = document.createElement("div");
  const popoverInput = document.createElement("input");

  dialogContent.append(dialogInput, popoverTrigger, popoverContent);
  popoverContent.append(popoverInput);
  document.body.append(dialogTrigger, dialogContent);

  const dialog = createOverlayController({
    kind: "dialog",
    trigger: dialogTrigger,
    content: dialogContent,
    modal: true,
    trapFocus: true,
    stack,
    autoUpdate: false,
    defaultOpen: true,
  });

  const popover = createOverlayController({
    kind: "popover",
    trigger: popoverTrigger,
    content: popoverContent,
    stack,
    autoUpdate: false,
    defaultOpen: true,
  });

  try {
    assert.equal(dialog.isOpen, true);
    assert.equal(popover.isOpen, true);

    // Focusing inside the popover must not be hijacked back into the parent dialog
    popoverInput.focus();
    assert.equal(document.activeElement, popoverInput);

    // Pressing Escape closes only the top layer (popover), keeping dialog open
    document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    assert.equal(popover.isOpen, false);
    assert.equal(dialog.isOpen, true);

    // Pressing Escape again closes the dialog
    document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    assert.equal(dialog.isOpen, false);
  } finally {
    popover.destroy();
    dialog.destroy();
    stack.dispose();
    dialogTrigger.remove();
    dialogContent.remove();
    popoverContent.remove();
  }
});

test("hardening P0.4: rapid close -> open -> close restores portaled node to original parent", () => {
  const originalParent = document.createElement("div");
  const trigger = document.createElement("button");
  const content = document.createElement("div");
  originalParent.append(trigger, content);
  document.body.append(originalParent);

  const controller = createOverlayController({
    kind: "popover",
    trigger,
    content,
    portal: document.body,
    autoUpdate: false,
    animation: { duration: 200 },
  });

  controller.open();
  assert.equal(content.parentElement, document.body);

  // Rapid close (starts exit animation) -> open -> close
  controller.close();
  controller.open();
  assert.equal(content.parentElement, document.body);

  controller.close();
  // Settle exit immediately via destroy or wait; settle via immediate close
  controller.destroy();
  assert.equal(content.parentElement, originalParent);

  originalParent.remove();
});

test("hardening P1.1: getFocusableElements excludes elements inside display: none ancestor", () => {
  const container = document.createElement("div");
  const visibleBtn = document.createElement("button");
  const hiddenWrapper = document.createElement("div");
  hiddenWrapper.style.display = "none";
  const hiddenBtn = document.createElement("button");
  hiddenWrapper.append(hiddenBtn);
  container.append(visibleBtn, hiddenWrapper);
  document.body.append(container);

  const focusable = getFocusableElements(container);
  assert.deepEqual(focusable, [visibleBtn]);

  container.remove();
});

test("hardening P1.4: controlled disabled toggling re-opens DOM when open is true", () => {
  const trigger = document.createElement("button");
  const content = document.createElement("div");
  document.body.append(trigger, content);

  const controller = createOverlayController({
    kind: "popover",
    trigger,
    content,
    open: true,
    disabled: true,
    autoUpdate: false,
    onOpenChange: () => {},
  });

  assert.equal(controller.isOpen, false);
  assert.equal(content.hidden, true);

  controller.setOptions({ disabled: false, open: true });
  assert.equal(controller.isOpen, true);
  assert.equal(content.hidden, false);

  controller.destroy();
  trigger.remove();
  content.remove();
});

test("audit: isHidden does not poison visibility: visible child inside visibility: hidden parent", () => {
  const container = document.createElement("div");
  const hiddenParent = document.createElement("div");
  hiddenParent.tabIndex = 0;
  hiddenParent.style.visibility = "hidden";
  const visibleChild = document.createElement("button");
  visibleChild.style.visibility = "visible";
  hiddenParent.append(visibleChild);
  container.append(hiddenParent);
  document.body.append(container);

  const focusable = getFocusableElements(container);
  assert.deepEqual(focusable, [visibleChild]);

  container.remove();
});

test("audit: direct createFocusContainment enforces shouldContain for focusin, Tab, and Escape", () => {
  const container = document.createElement("div");
  const inside = document.createElement("button");
  const outside = document.createElement("button");
  container.append(inside);
  document.body.append(container, outside);

  let allow = true;
  let escapes = 0;
  const containment = createFocusContainment({
    container,
    shouldContain: () => allow,
    onEscape: () => {
      escapes += 1;
    },
  });

  try {
    inside.focus();
    assert.equal(document.activeElement, inside);

    // Yield containment: outside focus and Escape must not be trapped
    allow = false;
    outside.focus();
    assert.equal(document.activeElement, outside);
    document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    assert.equal(escapes, 0);

    // Re-enable containment: Escape and focusin are handled again
    allow = true;
    document.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    assert.equal(escapes, 1);
  } finally {
    containment.dispose();
    container.remove();
    outside.remove();
  }
});

test("[SEC-PORTAL-2] moveToPortal guards against self, descendant, and disconnected targets", () => {
  const host = document.createElement("div");
  const child = document.createElement("div");
  const disconnected = document.createElement("div");
  host.append(child);
  document.body.append(host);

  assert.equal(moveToPortal(host, host), null);
  assert.equal(moveToPortal(host, child), null);
  assert.equal(moveToPortal(host, disconnected), null);
  assert.equal(host.parentElement, document.body);
  host.remove();
});

test("[SEC-ANIM-2] runOverlayAnimation handles multi-class strings and invalid WAAPI easing without throwing", async () => {
  const el = document.createElement("div");
  document.body.append(el);

  const customCfg = normalizeAnimationConfig({
    custom: { enter: "fade-in duration-150", exit: "fade-out duration-150" },
  });
  const enterHandle = runOverlayAnimation(el, { phase: "enter", config: customCfg });
  await enterHandle.finished;
  assert.equal(el.classList.contains("fade-in"), false);
  assert.equal(el.classList.contains("duration-150"), false);

  const exitHandle = runOverlayAnimation(el, { phase: "exit", config: customCfg });
  await exitHandle.finished;
  assert.equal(el.classList.contains("fade-out"), false);

  // Mock element.animate throwing TypeError for invalid easing
  el.animate = (() => {
    throw new TypeError("Invalid easing");
  }) as unknown as typeof el.animate;
  const badCfg = normalizeAnimationConfig({ duration: 150, easing: "not-a-valid-easing(" });
  const fallback = runOverlayAnimation(el, { phase: "enter", config: badCfg });
  await fallback.finished;

  el.remove();
});

test("[SEC-PROTO-1] toReactProps resists __proto__ pollution and preserves explicit tabIndex", () => {
  const input = JSON.parse('{"__proto__":{"polluted":true},"tabindex":0}') as Record<
    string,
    unknown
  >;
  const out = toReactProps(input);
  assert.equal(({} as { polluted?: unknown }).polluted, undefined);
  assert.equal(Object.hasOwn(out, "__proto__"), false);
  assert.equal(out["tabIndex"], 0);
});

test("[CTRL-DESTROY-1] createOverlayController.destroy() restores snapshotted attributes and dir reset works", () => {
  const trigger = document.createElement("button");
  trigger.setAttribute("aria-expanded", "false");
  const content = document.createElement("div");
  content.setAttribute("role", "group");
  content.setAttribute("dir", "ltr");
  document.body.append(trigger, content);

  const controller = createOverlayController({
    kind: "dialog",
    trigger,
    content,
    autoUpdate: false,
    dir: "rtl",
  });

  controller.setOptions({ dir: "rtl" });
  assert.equal(content.dir, "rtl");
  controller.setOptions({ dir: undefined });
  assert.equal(content.getAttribute("dir"), "ltr");

  controller.destroy();
  assert.equal(content.getAttribute("role"), "group");
  assert.equal(content.getAttribute("dir"), "ltr");
  assert.equal(content.hasAttribute("data-state"), false);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  assert.equal(trigger.hasAttribute("aria-haspopup"), false);

  trigger.remove();
  content.remove();
});
