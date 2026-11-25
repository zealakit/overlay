import assert from "node:assert/strict";
import { test } from "node:test";
import { createSSRApp, h, nextTick, type Component } from "vue";
import { renderToString } from "vue/server-renderer";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../dist/index.js";

/**
 * `[NQ11]` Vue hydration: the server markup already carries the trigger ARIA and
 * the ids, hydration raises no warning, and the client controller changes nothing.
 */

function surface(root: ParentNode): string {
  return [...root.querySelectorAll("*")]
    .map((element) => {
      const attrs = [...element.attributes]
        .filter((attribute) => attribute.name === "id" || attribute.name.startsWith("aria-"))
        .map((attribute) => `${attribute.name}=${attribute.value}`)
        .sort()
        .join(",");
      return `${element.tagName}:${attrs}`;
    })
    .join("|");
}

async function hydrate(
  parts: [Component, Component, Component],
  rootProps: Record<string, unknown> = {},
) {
  const [Root, Trigger, Content] = parts;
  const make = () =>
    createSSRApp({
      render: () =>
        h("div", [
          h(Root, rootProps, {
            default: () => [
              h(Trigger, null, { default: () => "Open" }),
              h(Content, null, { default: () => "Body" }),
            ],
          }),
        ]),
    });
  const container = document.createElement("div");
  container.innerHTML = await renderToString(make());
  document.body.append(container);
  const server = surface(container);

  const messages: string[] = [];
  const { error, warn } = console;
  console.error = (...args: unknown[]) => messages.push(String(args[0]));
  console.warn = (...args: unknown[]) => messages.push(String(args[0]));
  const app = make();
  try {
    app.mount(container);
    await nextTick();
    await nextTick();
  } finally {
    console.error = error;
    console.warn = warn;
  }
  const client = surface(container);
  app.unmount();
  container.remove();
  assert.deepEqual(
    messages.filter((message) => /hydrat|mismatch/i.test(message)),
    [],
  );
  return { server, client };
}

const cases: [string, [Component, Component, Component], Record<string, unknown>, RegExp][] = [
  ["popover", [Popover, PopoverTrigger, PopoverContent], {}, /aria-expanded=false/],
  [
    "open popover",
    [Popover, PopoverTrigger, PopoverContent],
    // Without a portal, so the open content stays where the server put it.
    { defaultOpen: true, portal: false },
    /aria-controls=/,
  ],
  ["dialog", [Dialog, DialogTrigger, DialogContent], {}, /aria-haspopup=dialog/],
  ["context menu", [ContextMenu, ContextMenuTrigger, ContextMenuContent], {}, /aria-haspopup=menu/],
];

for (const [name, parts, props, expected] of cases) {
  test(`[NQ11] Vue: the ${name} server markup matches what the client shows`, async () => {
    const { server, client } = await hydrate(parts, props);
    assert.match(server, expected);
    assert.equal(client, server);
    if (name === "context menu") {
      assert.doesNotMatch(server, /aria-expanded/);
    }
  });
}
