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
 * The tracker keeps **live** listeners: a Set keyed by target, type and capture,
 * adding on `addEventListener` and deleting on `removeEventListener`. It works
 * across the whole mount/open/unmount cycle rather than counting adds at mount
 * and removes at cleanup, so a listener that is added and never removed shows up.
 *
 * React's own delegation: React attaches its ~90 native listeners to the
 * container element it renders into, once per root, and does not remove them
 * when it unmounts (the container is then garbage). Those targets are detached,
 * so the measurement only counts targets that are the `document` or still
 * connected — that is how the delegation is excluded, by identity-free liveness
 * rather than by a hard-coded allow-list.
 */

type Tracker = {
  /** Live listeners on the document. */
  onDocument(): string[];
  /** Live listeners on elements that are still connected to the document. */
  onConnected(): string[];
  /** Total registrations seen, to prove the cycle really registered something. */
  adds(): number;
  stop(): void;
};

const captureOf = (options: unknown): boolean =>
  typeof options === "boolean"
    ? options
    : Boolean((options as { capture?: boolean } | null)?.capture);

/**
 * The prototype that really owns `addEventListener` for elements: happy-dom's
 * nodes do not inherit from the global `EventTarget`, so patching the global one
 * counts nothing.
 *
 * @returns The prototype object to patch.
 */
function listenerOwner(): { addEventListener: unknown; removeEventListener: unknown } {
  let proto: object | null = Object.getPrototypeOf(document.createElement("div"));
  while (proto !== null && !Object.prototype.hasOwnProperty.call(proto, "addEventListener")) {
    proto = Object.getPrototypeOf(proto);
  }
  assert.ok(proto !== null, "no prototype owning addEventListener");
  return proto as { addEventListener: unknown; removeEventListener: unknown };
}

function track(): Tracker {
  /** target -> `${type}:${capture}` -> live count. */
  const live = new Map<EventTarget, Map<string, number>>();
  let adds = 0;
  const owner = listenerOwner();
  const ownerAdd = owner.addEventListener as typeof EventTarget.prototype.addEventListener;
  const ownerRemove = owner.removeEventListener as typeof EventTarget.prototype.removeEventListener;
  const docAdd = document.addEventListener;
  const docRemove = document.removeEventListener;

  const record = (target: EventTarget, type: string, capture: boolean, delta: number): void => {
    let types = live.get(target);
    if (types === undefined) {
      types = new Map();
      live.set(target, types);
    }
    const key = `${type}:${capture ? "capture" : "bubble"}`;
    types.set(key, (types.get(key) ?? 0) + delta);
    if (delta > 0) {
      adds += 1;
    }
  };

  document.addEventListener = function patched(this: Document, type: string, ...rest: unknown[]) {
    record(this, type, captureOf(rest[1]), 1);
    return (docAdd as never as (...args: unknown[]) => void).call(this, type, ...rest);
  } as typeof document.addEventListener;
  document.removeEventListener = function patched(
    this: Document,
    type: string,
    ...rest: unknown[]
  ) {
    record(this, type, captureOf(rest[1]), -1);
    return (docRemove as never as (...args: unknown[]) => void).call(this, type, ...rest);
  } as typeof document.removeEventListener;
  owner.addEventListener = function patched(this: EventTarget, type: string, ...rest: unknown[]) {
    record(this, type, captureOf(rest[1]), 1);
    return (ownerAdd as never as (...args: unknown[]) => void).call(this, type, ...rest);
  } as typeof ownerAdd;
  owner.removeEventListener = function patched(
    this: EventTarget,
    type: string,
    ...rest: unknown[]
  ) {
    record(this, type, captureOf(rest[1]), -1);
    return (ownerRemove as never as (...args: unknown[]) => void).call(this, type, ...rest);
  } as typeof ownerRemove;

  const listing = (filter: (target: EventTarget) => boolean): string[] => {
    const result: string[] = [];
    for (const [target, types] of live) {
      if (!filter(target)) {
        continue;
      }
      for (const [key, count] of types) {
        if (count !== 0) {
          result.push(`${describe(target)} ${key}=${count}`);
        }
      }
    }
    return result.sort();
  };

  return {
    onDocument: () => listing((target) => target === document),
    onConnected: () =>
      listing(
        (target) =>
          target !== document &&
          target !== (document.body as unknown as EventTarget) &&
          (target as Element).isConnected === true,
      ),
    adds: () => adds,
    stop() {
      document.addEventListener = docAdd;
      document.removeEventListener = docRemove;
      owner.addEventListener = ownerAdd;
      owner.removeEventListener = ownerRemove;
    },
  };
}

/** A stable label for a target, without leaking ids assigned by React. */
function describe(target: EventTarget): string {
  if (target === document) {
    return "document";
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
    const oneElement = one.onConnected().length;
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
    if (kind === "popover" || kind === "dialog") {
      assert.ok(oneElement > 0, `an open ${kind} really registers element listeners`);
    }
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
      tracker.onConnected(),
      [],
      `no listener survived on a connected element for the ${kind}`,
    );
    tracker.stop();
  });
}
