import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { createElement as h } from "react";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { resolvePortalTarget } from "@zealakit/ui-engine/floating";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../dist/index.js";
import { dispatchEscape, dispatchKey, dispatchPointer, resetDom } from "./support/dom.ts";

afterEach(() => {
  cleanup();
  resetDom();
});

const button = (name: string) => {
  const found = [...document.querySelectorAll<HTMLButtonElement>("button")].find(
    (element) => element.textContent?.trim() === name,
  );
  assert.ok(found, `button ${name} not found`);
  return found;
};
const text = () => document.body.textContent ?? "";
const open = async (name: string) => {
  await act(async () => {
    button(name).focus();
    fireEvent.click(button(name));
    await Promise.resolve();
  });
};
const pressEscape = async () => {
  await act(async () => {
    dispatchEscape();
    await Promise.resolve();
  });
};

test("[NQ14] a dialog inside a popover takes the first Escape and leaves the popover open", async () => {
  render(
    h(
      Popover,
      null,
      h(PopoverTrigger, null, "Open popover"),
      h(
        PopoverContent,
        null,
        h("span", null, "popover body"),
        h(
          Dialog,
          null,
          h(DialogTrigger, null, "Open dialog"),
          h(DialogContent, null, h(DialogTitle, null, "dialog body")),
        ),
      ),
    ),
  );
  await open("Open popover");
  await waitFor(() => assert.ok(text().includes("popover body")));
  await open("Open dialog");
  await waitFor(() => assert.ok(text().includes("dialog body")));

  await pressEscape();

  await waitFor(() => assert.ok(!text().includes("dialog body")));
  assert.ok(text().includes("popover body"), "the popover stays open");
});

test("[NQ14] Dialog > Popover: Tab stays in the popover, then the dialog", async () => {
  render(
    h(
      Dialog,
      { modal: true },
      h(DialogTrigger, null, "Open dialog"),
      h(
        DialogContent,
        null,
        h(DialogTitle, null, "Dialog title"),
        h(
          Popover,
          null,
          h(PopoverTrigger, null, "Open popover"),
          h(
            PopoverContent,
            { trapFocus: true },
            h("button", { type: "button" }, "Popover first"),
            h("button", { type: "button" }, "Popover last"),
          ),
        ),
        h("button", { type: "button" }, "Dialog second"),
      ),
    ),
  );

  await open("Open dialog");
  await waitFor(() => assert.ok(text().includes("Dialog title")));

  await open("Open popover");
  await waitFor(() => assert.ok(text().includes("Popover first")));

  // Tab wraps inside the trapped popover first instead of leaving to the dialog.
  button("Popover last").focus();
  await act(async () => {
    dispatchKey(document, { key: "Tab" });
    await Promise.resolve();
  });
  assert.equal(document.activeElement, button("Popover first"));

  // Escape closes the popover and returns focus to its trigger inside the dialog.
  await pressEscape();
  await waitFor(() => assert.ok(!text().includes("Popover first")));

  // Tab then stays trapped inside the dialog.
  button("Dialog second").focus();
  await act(async () => {
    dispatchKey(document, { key: "Tab" });
    await Promise.resolve();
  });
  assert.equal(document.activeElement, button("Open popover"));
});

test("[TEST-OV-03] React ContextMenu inside modal Dialog portals into the Dialog content", async () => {
  render(
    h(
      Dialog,
      { modal: true, defaultOpen: true },
      h(
        DialogContent,
        null,
        h(DialogTitle, null, "Modal"),
        h(
          ContextMenu,
          null,
          h(ContextMenuTrigger, null, "Right click area"),
          h(ContextMenuContent, null, h(ContextMenuItem, null, "Menu action")),
        ),
      ),
    ),
  );

  const dialogEl = document.querySelector('[role="dialog"]') as HTMLElement;
  assert.ok(dialogEl);

  await act(async () => {
    fireEvent.contextMenu(
      [...document.querySelectorAll("*")].find((el) => el.textContent === "Right click area")!,
    );
    await Promise.resolve();
  });

  await waitFor(() => assert.ok(text().includes("Menu action")));
  const menuEl = document.querySelector('[role="menu"]') as HTMLElement;
  assert.ok(menuEl);
  assert.equal(dialogEl.contains(menuEl), true, "ContextMenu portals inside modal Dialog");
});

test("[TEST-OV-04] React <Dialog modal> registers modal layer for resolvePortalTarget and D3 outside-press blocking", async () => {
  const outside = document.createElement("div");
  outside.textContent = "Outside";
  document.body.append(outside);

  render(
    h(
      "div",
      null,
      h(
        Popover,
        { defaultOpen: true },
        h(PopoverTrigger, null, "Popover trigger"),
        h(PopoverContent, null, "Underlying popover"),
      ),
      h(
        Dialog,
        { modal: true, defaultOpen: true, dismissOnOutsidePress: false },
        h(
          DialogContent,
          null,
          h(DialogTitle, null, "Modal dialog"),
          h("button", { type: "button" }, "Inside anchor"),
        ),
      ),
    ),
  );

  await waitFor(() => assert.ok(text().includes("Modal dialog")));
  const dialogEl = document.querySelector('[role="dialog"]') as HTMLElement;
  assert.ok(dialogEl);
  const insideAnchor = button("Inside anchor");

  // resolvePortalTarget() must resolve inside the modal dialog because the engine layer has modal: true.
  assert.equal(resolvePortalTarget(insideAnchor) === dialogEl, true);

  // D3: clicking outside while a modal Dialog with dismissOnOutsidePress=false is on top
  // must NOT dismiss the underlying non-modal Popover.
  await act(async () => {
    dispatchPointer(outside);
    await Promise.resolve();
  });
  assert.ok(text().includes("Underlying popover"), "underlying non-modal popover stays open");
  outside.remove();
});
