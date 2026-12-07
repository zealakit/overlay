import assert from "node:assert/strict";
import { test } from "node:test";
import { createLayer } from "@zealakit/ui-engine";
import { createLayerStack, createLayerStackRegistry } from "../dist/index.js";
import { dispatchKey, dispatchPointer } from "./support/dom.ts";

test("layer stack registers, orders, and notifies subscribers", () => {
  const stack = createLayerStack({ document });
  const snapshots: string[][] = [];
  const unsubscribe = stack.subscribe((entries) => {
    snapshots.push(entries.map((entry) => entry.id));
  });

  const first = stack.register({ element: document.createElement("div") });
  const second = stack.register({ element: document.createElement("div") });

  assert.equal(stack.size, 2);
  assert.equal(stack.getTopmost()?.id, second.id);
  assert.equal(stack.isTopmost(second.id), true);
  assert.deepEqual(
    snapshots.map((ids) => ids.length),
    [1, 2],
  );
  assert.match(snapshots[0]?.[0] ?? "", /^zealakit-layer-\d+$/);
  assert.match(snapshots[1]?.[0] ?? "", /^zealakit-layer-\d+$/);
  assert.match(snapshots[1]?.[1] ?? "", /^zealakit-layer-\d+$/);
  assert.notEqual(snapshots[1]?.[0], snapshots[1]?.[1]);
  assert.equal(snapshots[1]?.[1], second.id);

  unsubscribe();
  first.dispose();
  assert.equal(stack.size, 1);
  stack.dispose();
});

test("layer stack routes outside presses to the topmost layer", () => {
  const stack = createLayerStack({ document });
  const panel = document.createElement("div");
  const outside = document.createElement("p");
  document.body.append(panel, outside);

  let dismissals = 0;
  stack.register({
    element: panel,
    onDismiss: () => {
      dismissals += 1;
    },
  });

  dispatchPointer(panel);
  assert.equal(dismissals, 0);

  dispatchPointer(outside);
  assert.equal(dismissals, 1);

  stack.dispose();
});

test("layer stack registry reuses and disposes stacks per document", () => {
  const registry = createLayerStackRegistry();
  const first = registry.acquire(document);
  const second = registry.acquire(document);

  assert.equal(first.stack, second.stack);

  first.release();
  assert.equal(second.stack.size, 0);

  second.release();
  const third = registry.acquire(document);
  assert.notEqual(third.stack, first.stack);
  third.release();
});

test("a press on empty page dismisses a nested chain from the top", () => {
  const stack = createLayerStack({ document });
  const parentPanel = document.createElement("div");
  const childPanel = document.createElement("div");
  const outside = document.createElement("p");
  document.body.append(parentPanel, childPanel, outside);

  const parentCalls: string[] = [];
  const childCalls: string[] = [];
  const parent = stack.register({
    element: parentPanel,
    onDismiss: (reason) => {
      parentCalls.push(reason);
      parent.dispose();
    },
  });
  const child = stack.register({
    element: childPanel,
    parent,
    onDismiss: (reason) => {
      childCalls.push(reason);
      child.dispose();
    },
  });

  dispatchPointer(outside);

  // §4.4: an empty-page press walks the chain, top first.
  assert.deepEqual(childCalls, ["outside-press"]);
  assert.deepEqual(parentCalls, ["outside-press"]);
  assert.equal(stack.size, 0);

  stack.dispose();
});

test("Escape goes to the topmost nested layer only", () => {
  const stack = createLayerStack({ document });
  const parentPanel = document.createElement("div");
  const childPanel = document.createElement("div");
  document.body.append(parentPanel, childPanel);

  const parentCalls: string[] = [];
  const childCalls: string[] = [];
  const parent = stack.register({
    element: parentPanel,
    onDismiss: (reason) => {
      parentCalls.push(reason);
    },
  });
  stack.register({
    element: childPanel,
    parent,
    onDismiss: (reason) => {
      childCalls.push(reason);
    },
  });

  dispatchKey(document);

  assert.deepEqual(childCalls, ["escape-key"]);
  assert.deepEqual(parentCalls, []);

  stack.dispose();
});

test("Escape closes a nested popover before its dialog", () => {
  const stack = createLayerStack({ document });
  const dialogPanel = document.createElement("div");
  const popoverPanel = document.createElement("div");
  document.body.append(dialogPanel, popoverPanel);

  const order: string[] = [];
  const dialog = stack.register({
    element: dialogPanel,
    modal: true,
    onDismiss: (reason) => {
      order.push(`dialog:${reason}`);
      dialog.dispose();
    },
  });
  const popover = stack.register({
    element: popoverPanel,
    parent: dialog,
    onDismiss: (reason) => {
      order.push(`popover:${reason}`);
      popover.dispose();
    },
  });

  dispatchKey(document);
  assert.deepEqual(order, ["popover:escape-key"]);
  assert.equal(stack.isTopmost(dialog.id), true);

  dispatchKey(document);
  assert.deepEqual(order, ["popover:escape-key", "dialog:escape-key"]);
  assert.equal(stack.size, 0);

  stack.dispose();
});

test("releasing a parent notifies descendants but keeps them registered", () => {
  const stack = createLayerStack({ document });
  const parent = stack.register({ element: document.createElement("div") });
  const calls: string[] = [];
  const child = stack.register({
    element: document.createElement("div"),
    parent,
    onDismiss: (reason) => {
      calls.push(reason);
    },
  });

  assert.equal(stack.size, 2);
  parent.dispose();

  // D4: a child that ignores "parent-dismissed" stays and is re-parented.
  assert.deepEqual(calls, ["parent-dismissed"]);
  assert.equal(stack.size, 1);
  assert.equal(child.isRegistered, true);
  assert.equal(stack.getTopmost()?.parentId, null);

  child.dispose();
  assert.equal(stack.size, 0);

  stack.dispose();
});

test("layer boundaries include extra elements and the reference", () => {
  const stack = createLayerStack({ document });
  const panel = document.createElement("div");
  const reference = document.createElement("button");
  const extra = document.createElement("button");
  const outside = document.createElement("p");
  document.body.append(panel, reference, extra, outside);

  let dismissals = 0;
  stack.register({
    element: panel,
    reference,
    boundaries: [extra],
    onDismiss: () => {
      dismissals += 1;
    },
  });

  dispatchPointer(panel);
  dispatchPointer(reference);
  dispatchPointer(extra);
  assert.equal(dismissals, 0);

  dispatchPointer(outside);
  assert.equal(dismissals, 1);

  stack.dispose();
});

test("secondary, composed, and prevented events do not dismiss", () => {
  const stack = createLayerStack({ document });
  const panel = document.createElement("div");
  const outside = document.createElement("p");
  document.body.append(panel, outside);

  let dismissals = 0;
  stack.register({
    element: panel,
    onDismiss: () => {
      dismissals += 1;
    },
  });

  dispatchPointer(outside, { button: 2 });
  assert.equal(dismissals, 0);

  dispatchKey(document, { key: "Escape", composing: true });
  assert.equal(dismissals, 0);

  const prevented = new window.KeyboardEvent("keydown", {
    key: "Escape",
    bubbles: true,
    cancelable: true,
  });
  prevented.preventDefault();
  document.dispatchEvent(prevented);
  assert.equal(dismissals, 0);

  dispatchKey(document);
  assert.equal(dismissals, 1);

  stack.dispose();
});

test("[§4.1] unknown parents and duplicate ids are rejected", () => {
  const stack = createLayerStack({ document });

  assert.throws(() => {
    const foreign = createLayerStack({ document }).register({ id: "foreign" });
    stack.register({ id: "child", parent: foreign });
  }, /Unknown parent layer/);

  const first = stack.register({ id: "same" });
  assert.throws(() => stack.register({ id: "same" }), /Duplicate layer id/);

  first.dispose();
  stack.dispose();
});

test("[TEST-OV-04] LayerStackHandle.isTopmost respects non-overlay ui-engine layers on top", () => {
  const stack = createLayerStack({ document });
  const panel = document.createElement("div");
  const enginePanel = document.createElement("div");
  document.body.append(panel, enginePanel);

  const handle = stack.register({ element: panel });
  assert.equal(handle.isTopmost, true);
  assert.equal(stack.isTopmost(handle.id), true);

  const engineLayer = createLayer({ element: enginePanel, onDismiss: () => {} });
  assert.equal(handle.isTopmost, false);
  assert.equal(stack.isTopmost(handle.id), false);

  engineLayer.release();
  assert.equal(handle.isTopmost, true);
  assert.equal(stack.isTopmost(handle.id), true);

  stack.dispose();
});
