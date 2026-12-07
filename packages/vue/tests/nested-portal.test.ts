import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { defineComponent, h, nextTick } from "vue";
import { mount, type VueWrapper } from "@vue/test-utils";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

/**
 * A popover or tooltip inside a modal Dialog is portaled into the Dialog's
 * content, as in React. Portaled to `body` it sits outside the focus trap,
 * which then takes focus away from everything inside the popover.
 */

const wrappers: VueWrapper[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  resetDom();
});

const settle = async () => {
  await nextTick();
  await new Promise((resolve) => setTimeout(resolve, 20));
};
const el = (id: string) => document.getElementById(id) as HTMLElement;
const click = (id: string) =>
  el(id).dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));

function app(popoverProps: Record<string, unknown> = {}) {
  const component = defineComponent({
    setup: () => () =>
      h(Dialog, null, {
        default: () => [
          h(DialogTrigger, { id: "dt" }, () => "Open dialog"),
          h(DialogContent, { id: "dc" }, () => [
            h(Popover, popoverProps, {
              default: () => [
                h(PopoverTrigger, { id: "pt" }, () => "Open popover"),
                h(PopoverContent, { id: "pc" }, () => h("input", { id: "field" })),
              ],
            }),
            h(Tooltip, null, {
              default: () => [
                h(TooltipTrigger, { id: "tt" }, () => "Hint"),
                h(TooltipContent, { id: "tc" }, () => "Help"),
              ],
            }),
          ]),
        ],
      }),
  });
  wrappers.push(mount(component, { attachTo: document.body }));
}

test("an input in a Popover inside a Dialog can take focus", async () => {
  app();
  await settle();
  click("dt");
  await settle();
  click("pt");
  await settle();
  // Compare booleans, not elements: a failing element assertion prints the whole DOM.
  assert.equal(el("dc").contains(el("pc")), true, "the popover stays inside the Dialog");
  el("field").focus();
  await settle();
  assert.equal(document.activeElement?.id, "field");
});

test("a Tooltip inside a Dialog is portaled into the Dialog", async () => {
  app();
  await settle();
  click("dt");
  await settle();
  el("tt").dispatchEvent(new window.FocusEvent("focus"));
  el("tt").dispatchEvent(new window.FocusEvent("focusin", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 700));
  assert.equal(el("dc").contains(el("tc")), true);
});

test("an explicit portal target or portal=false is still respected", async () => {
  const target = document.createElement("div");
  target.id = "target";
  document.body.append(target);
  app({ portal: target });
  await settle();
  click("dt");
  await settle();
  click("pt");
  await settle();
  assert.equal(target.contains(el("pc")), true);
});

test("outside a Dialog a Popover still portals to body", async () => {
  const component = defineComponent({
    setup: () => () =>
      h("div", { id: "wrap" }, [
        h(Popover, null, {
          default: () => [
            h(PopoverTrigger, { id: "pt" }, () => "Open"),
            h(PopoverContent, { id: "pc" }, () => "Body"),
          ],
        }),
      ]),
  });
  wrappers.push(mount(component, { attachTo: document.body }));
  await settle();
  click("pt");
  await settle();
  assert.equal(el("pc").parentElement === document.body, true);
});

test("[TEST-OV-03] a ContextMenu inside a modal Dialog portals into the Dialog", async () => {
  const component = defineComponent({
    setup: () => () =>
      h(Dialog, null, {
        default: () => [
          h(DialogTrigger, { id: "dt" }, () => "Open dialog"),
          h(DialogContent, { id: "dc" }, () => [
            h(ContextMenu, null, {
              default: () => [
                h(ContextMenuTrigger, { id: "cmt" }, () => "Right click"),
                h(ContextMenuContent, { id: "cmc" }, () =>
                  h(ContextMenuItem, { id: "cmi" }, () => "Action"),
                ),
              ],
            }),
          ]),
        ],
      }),
  });
  wrappers.push(mount(component, { attachTo: document.body }));
  await settle();
  click("dt");
  await settle();
  el("cmt").dispatchEvent(
    new window.MouseEvent("contextmenu", {
      bubbles: true,
      cancelable: true,
      clientX: 20,
      clientY: 20,
    }),
  );
  await settle();
  assert.equal(el("dc").contains(el("cmc")), true, "ContextMenu portals inside modal Dialog");
});
