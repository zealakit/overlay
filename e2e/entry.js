import { createContextMenu, createDialog, createPopover } from "../packages/vanilla/dist/index.js";

/**
 * E2E fixture API for the release-candidate suite.
 *
 * Everything is created through the vanilla adapter, which exercises the same
 * Core kernel and the same engine layer stack the React/Vue/Svelte adapters use.
 */

document.body.replaceChildren();

const root = document.createElement("div");
root.id = "root";
document.body.append(root);

function button(id, label) {
  const element = document.createElement("button");
  element.type = "button";
  element.id = id;
  element.textContent = label;
  root.append(element);
  return element;
}

function panel(id, label) {
  const element = document.createElement("div");
  element.id = id;
  element.textContent = label;
  element.style.padding = "8px";
  element.style.background = "#fff";
  element.style.border = "1px solid #444";
  root.append(element);
  return element;
}

window.__overlay = {
  /** One popover; returns whether it is open. */
  async openPopover() {
    const trigger = button("pop-trigger", "Open popover");
    const content = panel("pop-content", "Popover body");
    const popover = createPopover({ trigger, content });
    popover.open();
    window.__popover = popover;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return popover.isOpen;
  },

  /** Popover A opens popover B (a nested chain two layers deep). */
  async openNested() {
    const triggerA = button("a-trigger", "A");
    const contentA = panel("a-content", "A body");
    const popoverA = createPopover({ trigger: triggerA, content: contentA });

    const triggerB = button("b-trigger", "B");
    const contentB = panel("b-content", "B body");
    const popoverB = createPopover({ trigger: triggerB, content: contentB });

    popoverA.open();
    popoverB.open();
    window.__popoverA = popoverA;
    window.__popoverB = popoverB;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return { a: popoverA.isOpen, b: popoverB.isOpen };
  },

  /** Two dialogs, one above the other. */
  async openDialogs() {
    const triggerOuter = button("outer-trigger", "Outer");
    const contentOuter = panel("outer-content", "Outer dialog");
    contentOuter.setAttribute("aria-label", "Outer dialog");
    const innerTrigger = document.createElement("button");
    innerTrigger.type = "button";
    innerTrigger.id = "inner-trigger";
    innerTrigger.textContent = "Inner";
    contentOuter.append(innerTrigger);
    const contentInner = panel("inner-content", "Inner dialog");
    contentInner.setAttribute("aria-label", "Inner dialog");

    const outer = createDialog({ trigger: triggerOuter, content: contentOuter });
    const inner = createDialog({ trigger: innerTrigger, content: contentInner });
    outer.open();
    inner.open();
    window.__outer = outer;
    window.__inner = inner;
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return {
      outer: outer.isOpen,
      inner: inner.isOpen,
      overflow: document.documentElement.style.overflow,
    };
  },

  openContextMenu() {
    const trigger = button("menu-trigger", "Menu");
    const content = panel("menu-content", "Menu body");
    const item = document.createElement("button");
    item.type = "button";
    item.setAttribute("role", "menuitem");
    item.textContent = "Item";
    content.append(item);
    const menu = createContextMenu({ trigger, content });
    window.__menu = menu;
    return true;
  },

  /** Right-click the trigger, which every adapter routes through the engine. */
  dispatchContextMenu(id) {
    const trigger = document.getElementById(id);
    trigger.dispatchEvent(
      new MouseEvent("contextmenu", {
        bubbles: true,
        cancelable: true,
        button: 2,
        clientX: 10,
        clientY: 10,
      }),
    );
    return window.__menu?.isOpen ?? null;
  },

  state() {
    return {
      a: window.__popoverA?.isOpen ?? null,
      b: window.__popoverB?.isOpen ?? null,
      outer: window.__outer?.isOpen ?? null,
      inner: window.__inner?.isOpen ?? null,
      menu: window.__menu?.isOpen ?? null,
      popover: window.__popover?.isOpen ?? null,
    };
  },
};
