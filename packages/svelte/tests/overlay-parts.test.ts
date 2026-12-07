import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { after, afterEach, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compile } from "svelte/compiler";
import { flushSync, mount, tick, unmount } from "svelte";
import { dispatchEscape, dispatchPointer, resetDom } from "./support/dom.ts";
import * as rootEntry from "../dist/index.js";

const packageRoot = fileURLToPath(new URL("..", import.meta.url));
const entryUrl = pathToFileURL(join(packageRoot, "dist", "index.js")).href;
const directory = mkdtempSync(join(packageRoot, "tests", "parts-"));
const mounted: Array<ReturnType<typeof mount>> = [];
let fixtureCount = 0;

afterEach(() => {
  for (const app of mounted.splice(0)) {
    unmount(app);
  }
  resetDom();
});

after(() => {
  rmSync(directory, { recursive: true, force: true });
});

async function render(
  markup: string,
  script = "",
  props: Record<string, unknown> = {},
): Promise<void> {
  fixtureCount += 1;
  const source = `
    <script>
      import {
        ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger,
        ContextMenuGroup, ContextMenuShortcut,
        Dialog, DialogBackdrop, DialogClose, DialogContent, DialogDescription,
        DialogTitle, DialogTrigger,
        Popover, PopoverClose, PopoverContent, PopoverTrigger,
        Tooltip, TooltipContent, TooltipTrigger,
      } from "${entryUrl}";
      let props = $props();
      ${script}
    </script>
    ${markup}
  `;
  const compiled = compile(source, {
    generate: "client",
    dev: true,
    filename: `fixture-${fixtureCount}.svelte`,
  });
  const file = join(directory, `fixture-${fixtureCount}.mjs`);
  writeFileSync(file, compiled.js.code, "utf8");
  const module = (await import(pathToFileURL(file).href)) as {
    default: Parameters<typeof mount>[0];
  };
  const target = document.createElement("div");
  document.body.append(target);
  mounted.push(mount(module.default, { target, props }));
  flushSync();
  await tick();
}

function click(element: Element): void {
  element.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
}

function byId(id: string): HTMLElement {
  const element = document.getElementById(id);
  assert.ok(element, `#${id} should exist`);
  return element;
}

test("Popover parts open on click and close on Escape, outside press, and PopoverClose", async () => {
  await render(`
    <Popover>
      <PopoverTrigger id="trigger">Open</PopoverTrigger>
      <PopoverContent id="content">
        Body <PopoverClose id="close">Close</PopoverClose>
      </PopoverContent>
    </Popover>
  `);
  const trigger = byId("trigger");
  const content = byId("content");
  assert.equal(content.hidden, true);
  assert.equal(trigger.getAttribute("type"), "button");

  click(trigger);
  await tick();
  assert.equal(content.hidden, false);
  assert.equal(trigger.getAttribute("aria-expanded"), "true");

  dispatchEscape(document);
  await tick();
  assert.equal(content.hidden, true);

  click(trigger);
  await tick();
  dispatchPointer(document.body);
  await tick();
  assert.equal(content.hidden, true);

  click(trigger);
  await tick();
  click(byId("close"));
  await tick();
  assert.equal(content.hidden, true);
});

test("Popover supports bind:open", async () => {
  const seen: boolean[] = [];
  await render(
    `
    <Popover bind:open onOpenChange={(value) => props.record(value)}>
      <PopoverTrigger id="trigger">Open</PopoverTrigger>
      <PopoverContent id="content">Body</PopoverContent>
    </Popover>
    <button id="external" onclick={() => (open = false)}>External</button>
  `,
    "let open = $state(false);",
    { record: (value: boolean) => seen.push(value) },
  );
  const content = byId("content");

  click(byId("trigger"));
  await tick();
  assert.deepEqual(seen, [true]);
  assert.equal(content.hidden, false);

  click(byId("external"));
  await tick();
  await tick();
  assert.equal(content.hidden, true);
});

test("Dialog parts wire title, description, backdrop, and close", async () => {
  await render(`
    <Dialog>
      <DialogTrigger id="trigger">Edit profile</DialogTrigger>
      <DialogBackdrop id="backdrop" />
      <DialogContent id="content">
        <DialogTitle id="title">Edit profile</DialogTitle>
        <DialogDescription id="description">Update your profile information.</DialogDescription>
        <DialogClose id="close">Cancel</DialogClose>
      </DialogContent>
    </Dialog>
  `);
  const content = byId("content");
  const backdrop = byId("backdrop");
  assert.equal(content.getAttribute("aria-labelledby"), "title");
  assert.equal(content.getAttribute("aria-describedby"), "description");

  click(byId("trigger"));
  await tick();
  assert.equal(content.getAttribute("role"), "dialog");
  assert.equal(content.getAttribute("aria-modal"), "true");
  assert.equal(content.hidden, false);
  assert.equal(backdrop.hidden, false);

  click(byId("close"));
  await tick();
  assert.equal(content.hidden, true);
  assert.equal(backdrop.hidden, true);
});

test("Tooltip parts open on hover with role tooltip", async () => {
  await render(`
    <Tooltip delay={0} closeDelay={0}>
      <TooltipTrigger id="trigger">Info</TooltipTrigger>
      <TooltipContent id="content">Hint</TooltipContent>
    </Tooltip>
  `);
  const trigger = byId("trigger");
  const content = byId("content");
  const enter = new window.PointerEvent("pointerenter", { bubbles: true });
  Object.defineProperty(enter, "pointerType", { value: "mouse" });
  trigger.dispatchEvent(enter);
  await tick();
  assert.equal(content.hidden, false);
  assert.equal(content.getAttribute("role"), "tooltip");
  assert.match(trigger.getAttribute("aria-describedby") ?? "", /content/);
});

test("ContextMenu parts open on contextmenu and select items", async () => {
  const selected: string[] = [];
  await render(
    `
    <ContextMenu>
      <ContextMenuTrigger id="trigger">Edit profile</ContextMenuTrigger>
      <ContextMenuContent id="content">
        <ContextMenuItem id="edit" onselect={() => props.record("edit")}>Edit</ContextMenuItem>
        <ContextMenuItem id="off" disabled onselect={() => props.record("off")}>Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  `,
    "",
    { record: (value: string) => selected.push(value) },
  );
  const trigger = byId("trigger");
  const content = byId("content");
  assert.equal(trigger.getAttribute("tabindex"), "0");

  trigger.dispatchEvent(
    new window.MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: 10,
      clientY: 20,
    }),
  );
  await tick();
  assert.equal(content.hidden, false);
  assert.equal(content.getAttribute("role"), "menu");

  click(byId("off"));
  await tick();
  assert.deepEqual(selected, []);
  assert.equal(content.hidden, false);

  click(byId("edit"));
  await tick();
  assert.deepEqual(selected, ["edit"]);
  assert.equal(content.hidden, true);
});

test("parts throw a clear error outside their root", async () => {
  const originalError = console.error;
  console.error = () => {};
  try {
    await assert.rejects(
      render(`<PopoverTrigger>Open</PopoverTrigger>`),
      /must be used inside an overlay root/,
    );
  } finally {
    console.error = originalError;
  }
});

test("root entry exports every Svelte component part", () => {
  const parts = [
    "ContextMenu",
    "ContextMenuContent",
    "ContextMenuGroup",
    "ContextMenuItem",
    "ContextMenuLabel",
    "ContextMenuSeparator",
    "ContextMenuShortcut",
    "ContextMenuTrigger",
    "Dialog",
    "DialogBackdrop",
    "DialogClose",
    "DialogContent",
    "DialogDescription",
    "DialogFooter",
    "DialogHeader",
    "DialogTitle",
    "DialogTrigger",
    "Popover",
    "PopoverArrow",
    "PopoverClose",
    "PopoverContent",
    "PopoverDescription",
    "PopoverHeader",
    "PopoverTitle",
    "PopoverTrigger",
    "Tooltip",
    "TooltipArrow",
    "TooltipContent",
    "TooltipTrigger",
  ] as const;
  const entry = rootEntry as unknown as Record<string, unknown>;
  for (const name of parts) {
    assert.equal(
      typeof entry[name],
      "function",
      `${name} is not exported from @zealakit/overlay-svelte`,
    );
  }
});

test("context menu group and shortcut forward their attributes and children", async () => {
  await render(`
    <ContextMenu>
      <ContextMenuGroup class="group" data-probe="g" aria-label="Edit">
        <span id="child">Cut</span>
        <ContextMenuShortcut class="keys" data-probe="s">Ctrl+X</ContextMenuShortcut>
      </ContextMenuGroup>
    </ContextMenu>
  `);

  const group = document.querySelector('[data-probe="g"]');
  assert.ok(group);
  assert.equal(group.tagName, "DIV");
  assert.equal(group.getAttribute("role"), "group");
  assert.equal(group.getAttribute("class"), "group");
  assert.equal(group.getAttribute("aria-label"), "Edit");
  assert.ok(group.querySelector("#child"));

  const shortcut = group.querySelector('[data-probe="s"]');
  assert.ok(shortcut);
  assert.equal(shortcut.tagName, "SPAN");
  assert.equal(shortcut.getAttribute("aria-hidden"), "true");
  assert.equal(shortcut.getAttribute("class"), "keys");
  assert.equal(shortcut.textContent?.trim(), "Ctrl+X");
});

// A popover or tooltip inside a modal Dialog is portaled into the Dialog's content, as in
// overlay-react: portaled to `body` it sits outside the focus trap, which then takes focus
// away from everything inside it.
const nested = (popoverProps = "") => `
  <Dialog>
    <DialogTrigger id="dt">Open dialog</DialogTrigger>
    <DialogContent id="dc">
      <Popover ${popoverProps}>
        <PopoverTrigger id="pt">Open popover</PopoverTrigger>
        <PopoverContent id="pc"><input id="field" /></PopoverContent>
      </Popover>
      <Tooltip>
        <TooltipTrigger id="tt">Hint</TooltipTrigger>
        <TooltipContent id="tc">Help</TooltipContent>
      </Tooltip>
    </DialogContent>
  </Dialog>`;
const pressId = async (id: string) => {
  byId(id).dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
  flushSync();
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 20));
};

test("an input in a Popover inside a Dialog can take focus", async () => {
  await render(nested());
  await new Promise((resolve) => setTimeout(resolve, 20));
  await pressId("dt");
  await pressId("pt");
  // Compare booleans, not elements: a failing element assertion prints the whole DOM.
  assert.equal(byId("dc").contains(byId("pc")), true, "the popover stays inside the Dialog");
  byId("field").focus();
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(document.activeElement?.id, "field");
});

test("a Tooltip inside a Dialog is portaled into the Dialog", async () => {
  await render(nested());
  await new Promise((resolve) => setTimeout(resolve, 20));
  await pressId("dt");
  byId("tt").dispatchEvent(new window.FocusEvent("focus"));
  byId("tt").dispatchEvent(new window.FocusEvent("focusin", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 700));
  assert.equal(byId("dc").contains(byId("tc")), true);
});

test("portal={false} inside a Dialog is still respected", async () => {
  await render(nested("portal={false}"));
  await new Promise((resolve) => setTimeout(resolve, 20));
  await pressId("dt");
  await pressId("pt");
  assert.equal(byId("pt").parentElement === byId("pc").parentElement, true, "not moved");
});

test("[TEST-OV-03] a ContextMenu inside a modal Dialog portals into the Dialog", async () => {
  await render(`
    <Dialog>
      <DialogTrigger id="dt">Open dialog</DialogTrigger>
      <DialogContent id="dc">
        <ContextMenu>
          <ContextMenuTrigger id="cmt">Right click</ContextMenuTrigger>
          <ContextMenuContent id="cmc">
            <ContextMenuItem id="cmi">Action</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </DialogContent>
    </Dialog>
  `);
  await new Promise((resolve) => setTimeout(resolve, 20));
  await pressId("dt");
  byId("cmt").dispatchEvent(
    new window.MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: 20,
      clientY: 20,
    }),
  );
  flushSync();
  await tick();
  await new Promise((resolve) => setTimeout(resolve, 20));
  assert.equal(byId("dc").contains(byId("cmc")), true, "ContextMenu portals inside modal Dialog");
});

test("[TEST-OV-05] use:portal safely resolves HTML5 #123 and #r:1 IDs and invalid selectors", () => {
  const numTarget = document.createElement("div");
  numTarget.id = "123";
  const colonTarget = document.createElement("div");
  colonTarget.id = "r:1";
  const node = document.createElement("span");
  document.body.append(numTarget, colonTarget, node);

  const action1 = rootEntry.portal(node, { target: "#123" });
  assert.equal(numTarget.contains(node), true);
  action1?.update?.({ target: "#r:1" });
  assert.equal(colonTarget.contains(node), true);
  assert.doesNotThrow(() => action1?.update?.({ target: "??[" }));
  action1?.destroy?.();

  numTarget.remove();
  colonTarget.remove();
  node.remove();
});
