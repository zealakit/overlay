import assert from "node:assert/strict";
import { test } from "node:test";
import { StrictMode, act, createElement, useState } from "react";
import { createRoot } from "react-dom/client";
import { Dialog, DialogContent, Portal, useLayer } from "../dist/index.js";

test("hardening P0.2: React <DialogContent portal={false}> applies inert to outside siblings", async () => {
  const host = document.createElement("div");
  const outside = document.createElement("button");
  outside.textContent = "Outside";
  document.body.append(outside, host);

  const root = createRoot(host);
  await act(async () => {
    root.render(
      createElement(
        StrictMode,
        null,
        createElement(
          Dialog,
          { open: true, modal: true, onOpenChange: () => {} },
          createElement(DialogContent, { portal: false }, "Modal Body"),
        ),
      ),
    );
  });

  assert.equal(
    outside.hasAttribute("inert") || outside.getAttribute("aria-hidden") === "true",
    true,
  );

  await act(async () => {
    root.unmount();
  });
  assert.equal(outside.hasAttribute("inert"), false);
  outside.remove();
  host.remove();
});

test("hardening P1.4: React <Portal disabled> renders inline children", async () => {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);

  await act(async () => {
    root.render(
      createElement(Portal, {
        disabled: true,
        // oxlint-disable-next-line react/no-children-prop -- PortalProps requires children in props
        children: createElement("span", null, "Inline"),
      }),
    );
  });

  assert.equal(host.textContent, "Inline");

  await act(async () => {
    root.unmount();
  });
  host.remove();
});

test("hardening P1.3: useLayer does not tear down and re-register when boundaries is an inline array", async () => {
  const host = document.createElement("div");
  const el = document.createElement("div");
  const boundaryEl = document.createElement("div");
  document.body.append(host, el, boundaryEl);

  let registerCount = 0;
  let disposeCount = 0;
  const fakeStack = {
    size: 0,
    top: null,
    isTopmost: () => true,
    subscribe: () => () => {},
    dispose: () => {},
    register: () => {
      registerCount += 1;
      return {
        id: "l1",
        isTopmost: true,
        dispose: () => {
          disposeCount += 1;
        },
      };
    },
  };

  let triggerRerender: (() => void) | null = null;
  function Probe() {
    const [, setTick] = useState(0);
    triggerRerender = () => setTick((t) => t + 1);
    useLayer({
      element: el,
      boundaries: [boundaryEl],
      stack: fakeStack as never,
    });
    return null;
  }

  const root = createRoot(host);
  await act(async () => {
    root.render(createElement(Probe));
  });
  assert.equal(registerCount, 1);
  assert.equal(disposeCount, 0);

  await act(async () => {
    triggerRerender?.();
  });
  assert.equal(registerCount, 1, "inline boundaries array must not re-register layer");
  assert.equal(disposeCount, 0);

  await act(async () => {
    root.unmount();
  });
  assert.equal(disposeCount, 1);
  host.remove();
  el.remove();
  boundaryEl.remove();
});
