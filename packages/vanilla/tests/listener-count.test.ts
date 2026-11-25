import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { createContextMenu, createDialog, createPopover, createTooltip } from "../dist/index.js";

/**
 * `[NP1]`/`[NP2]` for the vanilla adapter: N overlays must not mean N document
 * listeners, and every listener a mount adds must be gone after `destroy()`
 * (`[NP4]` proxy: mounting and unmounting 200 times does not accumulate).
 *
 * The engine owns the page-global `keydown`/`pointerdown` pair (protocol §3), so
 * overlay's own listeners are per element and scale with the instance, never
 * with the document.
 */

type Tally = {
  documentAdds: number;
  documentRemoves: number;
  elementAdds: number;
  elementRemoves: number;
};

const cleanups: (() => void)[] = [];

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup();
  }
  document.body.replaceChildren();
});

/**
 * The prototype that actually owns `addEventListener` for elements.
 *
 * happy-dom's nodes do **not** inherit from the global `EventTarget`: their chain
 * ends in a second, internal `EventTarget` constructor, so patching the global one
 * counts nothing and every "0 listeners" assertion would be vacuous.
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

/** Count listener registrations while `run` executes. */
function tally(run: () => void): Tally {
  const result: Tally = { documentAdds: 0, documentRemoves: 0, elementAdds: 0, elementRemoves: 0 };
  const add = document.addEventListener.bind(document);
  const remove = document.removeEventListener.bind(document);
  const owner = listenerOwner();
  const elementAdd = owner.addEventListener as typeof EventTarget.prototype.addEventListener;
  const elementRemove =
    owner.removeEventListener as typeof EventTarget.prototype.removeEventListener;

  document.addEventListener = ((...args: Parameters<typeof add>) => {
    result.documentAdds += 1;
    return add(...args);
  }) as typeof document.addEventListener;
  document.removeEventListener = ((...args: Parameters<typeof remove>) => {
    result.documentRemoves += 1;
    return remove(...args);
  }) as typeof document.removeEventListener;
  owner.addEventListener = function patchedAdd(
    this: EventTarget,
    ...args: Parameters<typeof elementAdd>
  ) {
    if (this !== document) {
      result.elementAdds += 1;
    }
    return elementAdd.apply(this, args as never);
  } as typeof elementAdd;
  owner.removeEventListener = function patchedRemove(
    this: EventTarget,
    ...args: Parameters<typeof elementRemove>
  ) {
    if (this !== document) {
      result.elementRemoves += 1;
    }
    return elementRemove.apply(this, args as never);
  } as typeof elementRemove;

  try {
    run();
  } finally {
    document.addEventListener = add;
    document.removeEventListener = remove;
    owner.addEventListener = elementAdd;
    owner.removeEventListener = elementRemove;
  }
  return result;
}

function pair(kind: "popover" | "dialog" | "tooltip" | "menu"): () => void {
  const trigger = document.createElement("button");
  trigger.type = "button";
  const content = document.createElement("div");
  content.textContent = kind;
  document.body.append(trigger, content);
  const handle =
    kind === "dialog"
      ? createDialog({ trigger, content })
      : kind === "tooltip"
        ? createTooltip({ trigger, content })
        : kind === "menu"
          ? createContextMenu({ trigger, content })
          : createPopover({ trigger, content });
  cleanups.push(() => handle.destroy());
  return () => handle.destroy();
}

for (const kind of ["popover", "dialog", "tooltip", "menu"] as const) {
  test(`[NP1] fifty ${kind}s add no document listener per instance`, () => {
    const first = tally(() => {
      pair(kind);
    });
    const fifty = tally(() => {
      for (let index = 0; index < 50; index += 1) {
        pair(kind);
      }
    });
    assert.equal(
      fifty.documentAdds,
      first.documentAdds,
      "the document listener count does not depend on the number of instances",
    );
    // Guard against a vacuous count: overlay does add element listeners.
    assert.ok(
      fifty.elementAdds > 0,
      `the element listener count is real (${fifty.elementAdds} adds for 50 ${kind}s)`,
    );
  });
}

test("[NP2] the first open installs the engine's shared pair; later opens add none", () => {
  const first = (() => {
    const trigger = document.createElement("button");
    const content = document.createElement("div");
    document.body.append(trigger, content);
    const popover = createPopover({ trigger, content });
    cleanups.push(() => popover.destroy());
    return tally(() => popover.open("imperative"));
  })();
  assert.ok(
    first.documentAdds > 0,
    "the first open does install the engine's shared pair (not a vacuous 0)",
  );
  assert.ok(
    first.documentAdds <= 2,
    "at most the engine's keydown/pointerdown pair, installed once per page",
  );

  const second = tally(() => {
    for (let index = 0; index < 50; index += 1) {
      const trigger = document.createElement("button");
      const content = document.createElement("div");
      document.body.append(trigger, content);
      const popover = createPopover({ trigger, content });
      cleanups.push(() => popover.destroy());
      popover.open("imperative");
    }
  });
  assert.equal(second.documentAdds, 0, "fifty more opens add nothing to the document");
});

for (const kind of ["popover", "dialog", "tooltip", "menu"] as const) {
  test(`[NP4] mounting and unmounting 60 ${kind}s leaves no listener behind`, () => {
    const result = tally(() => {
      for (let index = 0; index < 60; index += 1) {
        const trigger = document.createElement("button");
        const content = document.createElement("div");
        document.body.append(trigger, content);
        const overlay =
          kind === "dialog"
            ? createDialog({ trigger, content })
            : kind === "tooltip"
              ? createTooltip({ trigger, content })
              : kind === "menu"
                ? createContextMenu({ trigger, content })
                : createPopover({ trigger, content });
        overlay.open("imperative");
        overlay.destroy();
      }
    });
    assert.ok(result.elementAdds > 0, "the cycle really registers listeners");
    assert.equal(
      result.elementRemoves,
      result.elementAdds,
      "every element listener added was removed",
    );
    assert.equal(result.documentRemoves, result.documentAdds, "and every document one");
  });
}
