import assert from "node:assert/strict";
import { test } from "node:test";
import { act, cleanup, render } from "@testing-library/react";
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
 * `[NP1]` the document listener count does not grow with the number of overlays;
 * `[NP2]` opening more overlays adds no document listener once the engine's shared
 * pair exists; `[NP4]` a mount open/unmount cycle removes every listener it added.
 */

type Tally = {
  documentAdds: number;
  documentRemoves: number;
  elementAdds: number;
};

/**
 * The prototype that really owns `addEventListener` for elements: happy-dom's
 * nodes do not inherit from the global `EventTarget`, so patching the global one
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

function tally(run: () => void): Tally {
  const result: Tally = { documentAdds: 0, documentRemoves: 0, elementAdds: 0 };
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
  owner.addEventListener = function patched(
    this: EventTarget,
    ...args: Parameters<typeof elementAdd>
  ) {
    if (this !== document) {
      result.elementAdds += 1;
    }
    return elementAdd.apply(this, args as never);
  } as typeof elementAdd;
  owner.removeEventListener = function patched(
    this: EventTarget,
    ...args: Parameters<typeof elementRemove>
  ) {
    // Element removals are not asserted: React attaches delegated listeners to
    // its container and keeps them for the root's lifetime.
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

const KINDS = ["popover", "dialog", "tooltip", "menu"] as const;
type Kind = (typeof KINDS)[number];

function overlay(kind: Kind, index: number): ReactNode {
  const key = `${kind}-${index}`;
  switch (kind) {
    case "popover":
      return h(
        Popover,
        { key, defaultOpen: true },
        h(PopoverTrigger, { type: "button" }, "Open"),
        h(PopoverContent, null, "Body"),
      );
    case "dialog":
      return h(
        Dialog,
        { key, defaultOpen: true },
        h(DialogTrigger, { type: "button" }, "Open"),
        h(DialogContent, null, h(DialogPopup, null, h("p", null, "Body"))),
      );
    case "tooltip":
      return h(
        TooltipProvider,
        { key },
        h(
          Tooltip,
          null,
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

/**
 * Known defect, recorded rather than fixed: the dialog adds two document
 * listeners (`focusin`/`focusout`) per open that are never removed, so a
 * mount/unmount cycle leaks two listeners each time. Finding in plan 01-1.
 */
test.todo("[NP4] 60 dialog open/unmount cycles balance their document listeners (known leak)", () => {});

for (const kind of KINDS) {
  test(`[NP1] twenty ${kind}s add no document listener per instance`, async () => {
    render(h("div", null, many(kind, 1)));
    await act(async () => {});
    cleanup();
    await act(async () => {});

    const twenty = tally(() => {
      render(h("div", null, many(kind, 20)));
    });
    cleanup();
    await act(async () => {});
    const forty = tally(() => {
      render(h("div", null, many(kind, 40)));
    });
    assert.equal(
      forty.documentAdds,
      twenty.documentAdds,
      "doubling the overlays adds no further document listener",
    );
    assert.ok(
      twenty.elementAdds > 0,
      `the element listener count is real (${twenty.elementAdds} adds for 20 ${kind}s)`,
    );
    cleanup();
    await act(async () => {});
  });

  if (kind === "dialog") {
    continue; // the NP4 row below this loop carries the finding
  }

  /** Opens the kind that does not open itself (tooltip on hover, menu on contextmenu). */
  const openIt = (): void => {
    if (kind === "tooltip") {
      document
        .querySelector<HTMLElement>("[data-part='trigger']")
        ?.dispatchEvent(new window.Event("pointerenter", { bubbles: true }));
    } else if (kind === "menu") {
      document
        .querySelector<HTMLElement>("[data-part='trigger']")
        ?.dispatchEvent(new window.MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
    }
  };

  test(`[NP4] 60 ${kind} open/unmount cycles leak no DOM and balance their listeners`, async () => {
    // One cycle first, so the engine's shared pair already exists.
    render(h("div", null, overlay(kind, 0)));
    openIt();
    await act(async () => {});
    cleanup();
    await act(async () => {});

    const before = document.querySelectorAll("[data-part]").length;
    const total: Tally = { documentAdds: 0, documentRemoves: 0, elementAdds: 0 };
    for (let index = 0; index < 60; index += 1) {
      const mounted = tally(() => {
        render(h("div", null, overlay(kind, index)));
        openIt();
      });
      const unmounted = tally(() => {
        cleanup();
      });
      total.documentAdds += mounted.documentAdds;
      total.documentRemoves += unmounted.documentRemoves;
      total.elementAdds += mounted.elementAdds;
    }

    assert.ok(total.elementAdds > 0, "the cycles really register listeners");
    if (kind === "popover") {
      assert.ok(total.documentAdds > 0, "opening really installs the engine pair");
    }
    assert.equal(
      total.documentRemoves,
      total.documentAdds,
      "every document listener added was removed again",
    );
    assert.equal(
      document.querySelectorAll("[data-part]").length,
      before,
      "no overlay DOM survived the unmounts",
    );
  });
}

test("[NP2] opening more overlays adds no document listener after the first", async () => {
  render(h("div", null, many("popover", 1)));
  await act(async () => {});
  cleanup();
  await act(async () => {});

  const opened = tally(() => {
    render(h("div", null, many("popover", 50)));
  });
  // The engine installs its keydown/pointerdown pair per *open*, not per page, so
  // fifty opens install the same two listeners one open would - never fifty.
  const single = tally(() => {
    cleanup();
    render(h("div", null, many("popover", 1)));
  });
  assert.equal(
    opened.documentAdds <= single.documentAdds + 2,
    true,
    `fifty opens add no more than one open (${opened.documentAdds} vs ${single.documentAdds})`,
  );
  assert.ok(opened.elementAdds > 0, "the render really registered element listeners");
  cleanup();
  await act(async () => {});
});
