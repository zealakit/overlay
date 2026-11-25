import assert from "node:assert/strict";
import { test } from "node:test";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { createElement as h, type ReactNode } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogPopup,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../dist/index.js";

/**
 * `[NP1]`/`[NP2]`/`[NP4]` for the React adapter, one row per overlay kind.
 *
 * The tracker keeps **live** listeners: the set of listener functions per target,
 * type and capture, on `window`, the document and every element, **including
 * elements that are no longer connected**. A component's listeners sit on nodes
 * that are detached after unmount, so filtering by `isConnected` would hide every
 * leak.
 *
 * Only React's own event delegation is excluded, recognised by the react-dom
 * function that registers it (React never removes those).
 */

type Tracker = {
  /** Live listeners on the document. */
  onDocument(): string[];
  /** Live listeners on `window` and on elements, connected or not. */
  onElements(): string[];
  /** Total registrations seen, to prove the cycle really registered something. */
  adds(): number;
  stop(): void;
};

type Method = (this: EventTarget, type: string, listener: unknown, options?: unknown) => void;
type Listening = { addEventListener: Method; removeEventListener: Method };

const captureOf = (options: unknown): boolean =>
  typeof options === "boolean"
    ? options
    : Boolean((options as { capture?: boolean } | null | undefined)?.capture);

/** React's delegation is registered by this react-dom function and never removed. */
const fromReactDelegation = (): boolean =>
  (new Error().stack ?? "").includes("listenToNativeEvent");

/**
 * The prototype that really owns `addEventListener` for elements: happy-dom's
 * nodes do not inherit from the global `EventTarget`, so patching the global one
 * counts nothing.
 *
 * @returns The prototype object to patch.
 */
function listenerOwner(): Listening {
  let proto: object | null = Object.getPrototypeOf(document.createElement("div"));
  while (proto !== null && !Object.prototype.hasOwnProperty.call(proto, "addEventListener")) {
    proto = Object.getPrototypeOf(proto);
  }
  assert.ok(proto !== null, "no prototype owning addEventListener");
  return proto as Listening;
}

function track(): Tracker {
  /** target -> `${type}:${capture}` -> live listeners. */
  const live = new Map<EventTarget, Map<string, Set<unknown>>>();
  let adds = 0;
  const restore: (() => void)[] = [];

  const listenersOf = (target: EventTarget, type: string, options: unknown): Set<unknown> => {
    let types = live.get(target);
    if (types === undefined) {
      types = new Map();
      live.set(target, types);
    }
    const key = `${type}:${captureOf(options) ? "capture" : "bubble"}`;
    let listeners = types.get(key);
    if (listeners === undefined) {
      listeners = new Set();
      types.set(key, listeners);
    }
    return listeners;
  };

  const patch = (host: Listening): void => {
    const own = (name: keyof Listening): boolean =>
      Object.prototype.hasOwnProperty.call(host, name);
    const had = { add: own("addEventListener"), remove: own("removeEventListener") };
    const add = host.addEventListener;
    const remove = host.removeEventListener;
    host.addEventListener = function patchedAdd(type, listener, options) {
      if (!fromReactDelegation()) {
        listenersOf(this, type, options).add(listener);
        adds += 1;
      }
      add.call(this, type, listener, options);
    };
    host.removeEventListener = function patchedRemove(type, listener, options) {
      listenersOf(this, type, options).delete(listener);
      remove.call(this, type, listener, options);
    };
    restore.push(() => {
      if (had.add) {
        host.addEventListener = add;
      } else {
        delete (host as Partial<Listening>).addEventListener;
      }
      if (had.remove) {
        host.removeEventListener = remove;
      } else {
        delete (host as Partial<Listening>).removeEventListener;
      }
    });
  };

  // The element prototype first: `document` and `window` may inherit from it, and
  // must not be wrapped twice.
  const owner = listenerOwner();
  const targets = [document, window] as unknown as Listening[];
  const separate = targets.filter((target) => target.addEventListener !== owner.addEventListener);
  patch(owner);
  for (const target of separate) {
    patch(target);
  }

  const listing = (filter: (target: EventTarget) => boolean): string[] => {
    const result: string[] = [];
    for (const [target, types] of live) {
      if (!filter(target)) {
        continue;
      }
      for (const [key, listeners] of types) {
        if (listeners.size > 0) {
          result.push(`${describe(target)} ${key}=${listeners.size}`);
        }
      }
    }
    return result.sort();
  };

  return {
    onDocument: () => listing((target) => target === document),
    onElements: () => listing((target) => target !== document),
    adds: () => adds,
    stop() {
      for (const undo of restore.splice(0).reverse()) {
        undo();
      }
    },
  };
}

/** A stable label for a target, without leaking ids assigned by React. */
function describe(target: EventTarget): string {
  if (target === document) {
    return "document";
  }
  if (target === (window as unknown as EventTarget)) {
    return "window";
  }
  const element = target as Element;
  const id = element.id === "" ? "" : `#${element.id.replace(/^_?r_?\w*_-?/, "")}`;
  return `${element.tagName ?? "?"}${id}`;
}

const KINDS = ["popover", "dialog", "tooltip", "menu"] as const;
type Kind = (typeof KINDS)[number];

function overlay(kind: Kind, index: number): ReactNode {
  const key = `${kind}-${index}`;
  switch (kind) {
    case "popover":
      return h(
        Popover,
        { key },
        h(PopoverTrigger, { type: "button" }, "Open"),
        h(PopoverContent, null, "Body"),
      );
    case "dialog":
      return h(
        Dialog,
        { key },
        h(DialogTrigger, { type: "button" }, "Open"),
        h(DialogContent, null, h(DialogPopup, null, h("p", null, "Body"))),
      );
    case "tooltip":
      return h(
        TooltipProvider,
        { key },
        h(
          Tooltip,
          { delay: 0, closeDelay: 0 },
          h(TooltipTrigger, { type: "button" }, "Hover"),
          h(TooltipContent, null, "Hint"),
        ),
      );
    case "menu":
      return h(
        ContextMenu,
        { key },
        h(ContextMenuTrigger, null, "Menu"),
        h(ContextMenuContent, null, h(ContextMenuItem, null, "Item")),
      );
  }
}

function openOverlay(kind: "popover" | "dialog" | "tooltip", index: number): ReactNode {
  const key = `${kind}-open-${index}`;
  const trigger = { type: "button" } as const;
  switch (kind) {
    case "popover":
      return h(
        Popover,
        { key, defaultOpen: true },
        h(PopoverTrigger, trigger, "Open"),
        h(PopoverContent, null, "Body"),
      );
    case "dialog":
      return h(
        Dialog,
        { key, defaultOpen: true },
        h(DialogTrigger, trigger, "Open"),
        h(DialogContent, null, h(DialogPopup, null, h("p", null, "Body"))),
      );
    case "tooltip":
      return h(
        TooltipProvider,
        { key },
        h(
          Tooltip,
          { defaultOpen: true },
          h(TooltipTrigger, trigger, "Hover"),
          h(TooltipContent, null, "Hint"),
        ),
      );
  }
}

function many(kind: Kind, count: number): ReactNode {
  return h(
    "div",
    null,
    Array.from({ length: count }, (_, index) => overlay(kind, index)),
  );
}

/** The trigger each kind really renders (React parts carry no `data-part`). */
function realTrigger(kind: Kind): HTMLElement {
  const selector =
    kind === "menu"
      ? "[data-context-menu-trigger]"
      : kind === "popover"
        ? "[data-part='trigger'], button[id$='-trigger']"
        : "button[id$='-trigger'], [data-part='trigger']";
  const element = document.querySelector<HTMLElement>(selector);
  assert.ok(element, `${kind} trigger missing`);
  return element;
}

/** Open the kinds that do not open themselves, the way a user does. */
async function openAsUser(kind: Kind, trigger: HTMLElement): Promise<void> {
  switch (kind) {
    case "tooltip":
      // The repo's own tooltip tests use fireEvent: React delegates events at
      // its root, so a bare non-bubbling pointerenter never reaches a handler.
      fireEvent.pointerEnter(trigger, { pointerType: "mouse" });
      break;
    case "menu":
      fireEvent.contextMenu(trigger);
      break;
    case "popover":
    case "dialog":
      trigger.click();
      break;
  }
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

/** Whether the kind is actually showing, by the signal it really sets. */
function isOpen(kind: Kind): boolean {
  const trigger = realTrigger(kind);
  switch (kind) {
    case "popover":
    case "dialog":
      return trigger.getAttribute("aria-expanded") === "true";
    case "menu":
      return trigger.getAttribute("data-state") === "open";
    case "tooltip":
      return (
        trigger.getAttribute("data-state") === "open" ||
        document.querySelector("[role='tooltip']") !== null
      );
  }
}

test("[NP4] one page-wide listener exists at rest and never grows", async () => {
  render(h("div", null, overlay("popover", 0)));
  await act(async () => {});
  cleanup();
  await act(async () => {});

  const tracker = track();
  render(h("div", null, many("popover", 10)));
  await act(async () => {});
  await openAsUser("popover", realTrigger("popover"));
  const during = tracker.onDocument();
  cleanup();
  await act(async () => {});

  assert.ok(during.length > 0, "the document really has listeners while mounted");
  assert.ok(during.length <= 4, `a small constant, not one per instance (${during.join(", ")})`);
  assert.deepEqual(tracker.onDocument(), [], "and nothing is left once everything is unmounted");
  tracker.stop();
});

for (const kind of KINDS) {
  test(`[NP1] twenty ${kind}s add no document listener per instance`, async () => {
    render(h("div", null, many(kind, 1)));
    await act(async () => {});
    cleanup();
    await act(async () => {});

    const one = track();
    render(h("div", null, many(kind, 1)));
    await act(async () => {});
    const oneDocument = one.onDocument().length;
    cleanup();
    await act(async () => {});
    const oneLeft = one.onDocument();
    one.stop();

    const twenty = track();
    render(h("div", null, many(kind, 20)));
    await act(async () => {});
    const twentyDocument = twenty.onDocument().length;
    cleanup();
    await act(async () => {});
    const twentyLeft = twenty.onDocument();
    twenty.stop();

    assert.equal(
      twentyDocument,
      oneDocument,
      `twenty ${kind}s add no more document listeners than one (${twentyDocument} vs ${oneDocument})`,
    );
    assert.deepEqual(oneLeft, [], `one ${kind} leaves nothing on the document`);
    assert.deepEqual(twentyLeft, [], `twenty ${kind}s leave nothing on the document`);
  });

  test(`[NP4] one ${kind} open/unmount cycle leaves no listener behind`, async () => {
    // Warm-up, so the engine's shared state exists before measuring.
    render(h("div", null, overlay(kind, 0)));
    await act(async () => {});
    await openAsUser(kind, realTrigger(kind));
    cleanup();
    await act(async () => {});

    const tracker = track();
    render(h("div", null, overlay(kind, 1)));
    await act(async () => {});
    const trigger = realTrigger(kind);
    await openAsUser(kind, trigger);
    assert.equal(isOpen(kind), true, `${kind} is really open before measuring`);
    const adds = tracker.adds();

    cleanup();
    await act(async () => {});
    await new Promise((resolve) => setTimeout(resolve, 0));

    assert.ok(adds > 0, `the open really registered listeners (${adds})`);
    assert.deepEqual(tracker.onDocument(), [], `no document listener survived the ${kind} unmount`);
    assert.deepEqual(
      tracker.onElements(),
      [],
      `no listener survived on window or an element for the ${kind}`,
    );
    tracker.stop();
  });
}

/** The kinds that can show several instances at once (a context menu cannot). */
for (const kind of ["popover", "dialog", "tooltip"] as const) {
  test(`[NP2] twenty open ${kind}s hold the same document listeners as one`, async () => {
    const openCount = async (count: number): Promise<{ listeners: string[]; shown: number }> => {
      const tracker = track();
      render(
        h(
          "div",
          null,
          Array.from({ length: count }, (_, index) => openOverlay(kind, index)),
        ),
      );
      await act(async () => {
        await new Promise((resolve) => setTimeout(resolve, 0));
      });
      const listeners = tracker.onDocument();
      const shown = document.querySelectorAll(
        kind === "tooltip" ? "[role='tooltip']" : "[aria-expanded='true']",
      ).length;
      cleanup();
      await act(async () => {});
      tracker.stop();
      return { listeners, shown };
    };

    await openCount(1); // warm-up: the engine's page-wide state exists afterwards
    const one = await openCount(1);
    const twenty = await openCount(20);

    assert.equal(twenty.shown, 20, `all twenty ${kind}s are really open`);
    assert.ok(one.listeners.length > 0, `an open ${kind} listens on the document`);
    assert.deepEqual(twenty.listeners, one.listeners, "opening more adds no document listener");
  });
}
