import assert from "node:assert/strict";
import { test } from "node:test";
import { act, cleanup, render } from "@testing-library/react";
import { createElement as h } from "react";
import { Dialog, DialogContent, DialogPopup, DialogTrigger } from "../dist/index.js";

/**
 * `[NP1]`/`[NP2]`/`[NP4]` for the React adapter. Same invariants as vanilla: the
 * document listener count does not grow with the number of overlays, and a
 * mount/unmount cycle leaves nothing registered.
 */

type Tally = { documentAdds: number; elementAdds: number; elementRemoves: number };

function tally(run: () => void): Tally {
  const result: Tally = { documentAdds: 0, elementAdds: 0, elementRemoves: 0 };
  const add = document.addEventListener.bind(document);
  const remove = document.removeEventListener.bind(document);
  const elementAdd = EventTarget.prototype.addEventListener;
  const elementRemove = EventTarget.prototype.removeEventListener;

  document.addEventListener = ((...args: Parameters<typeof add>) => {
    result.documentAdds += 1;
    return add(...args);
  }) as typeof document.addEventListener;
  EventTarget.prototype.addEventListener = function patched(
    this: EventTarget,
    ...args: Parameters<typeof elementAdd>
  ) {
    if (this !== document) {
      result.elementAdds += 1;
    }
    return elementAdd.apply(this, args as never);
  } as typeof elementAdd;
  EventTarget.prototype.removeEventListener = function patched(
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
    EventTarget.prototype.addEventListener = elementAdd;
    EventTarget.prototype.removeEventListener = elementRemove;
  }
  return result;
}

function dialogs(count: number) {
  return Array.from({ length: count }, (_, index) =>
    h(
      Dialog,
      { key: index, defaultOpen: true },
      h(DialogTrigger, { type: "button" }, `Open ${index}`),
      h(DialogContent, null, h(DialogPopup, null, h("p", null, "Body"))),
    ),
  );
}

test("[NP1] twenty more dialogs add no document listener", async () => {
  // Warm up: the first mount in the process installs the engine's page-wide pair.
  render(h("div", null, dialogs(5)));
  await act(async () => {});
  cleanup();
  await act(async () => {});

  const twenty = tally(() => {
    render(h("div", null, dialogs(20)));
  });
  cleanup();
  await act(async () => {});
  const forty = tally(() => {
    render(h("div", null, dialogs(40)));
  });
  assert.equal(
    forty.documentAdds,
    twenty.documentAdds,
    "doubling the dialogs adds no further document listener",
  );
  assert.ok(
    twenty.documentAdds <= 8,
    `a small constant, not per instance (${twenty.documentAdds})`,
  );
  cleanup();
  await act(async () => {});
});

test("[NP4] mounting and unmounting 200 dialogs leaves no listener behind", async () => {
  const result = tally(() => {
    for (let index = 0; index < 200; index += 1) {
      render(h("div", null, dialogs(1)));
      cleanup();
    }
  });
  assert.equal(
    result.elementRemoves,
    result.elementAdds,
    "every element listener added was removed",
  );
});
