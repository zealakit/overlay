import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { createElement as h } from "react";
import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../dist/index.js";
import { dispatchEscape, resetDom } from "./support/dom.ts";

afterEach(() => {
  cleanup();
  resetDom();
});

const button = (name: string) => {
  const found = [...document.querySelectorAll<HTMLButtonElement>("button")].find(
    (element) => element.textContent?.trim() === name,
  );
  assert.ok(found, `button ${name} not found`);
  return found;
};
const text = () => document.body.textContent ?? "";
const open = async (name: string) => {
  await act(async () => {
    button(name).focus();
    fireEvent.click(button(name));
    await Promise.resolve();
  });
};
const pressEscape = async () => {
  await act(async () => {
    dispatchEscape();
    await Promise.resolve();
  });
};

test("[NQ14] a dialog inside a popover takes the first Escape and leaves the popover open", async () => {
  render(
    h(
      Popover,
      null,
      h(PopoverTrigger, null, "Open popover"),
      h(
        PopoverContent,
        null,
        h("span", null, "popover body"),
        h(
          Dialog,
          null,
          h(DialogTrigger, null, "Open dialog"),
          h(DialogContent, null, h(DialogTitle, null, "dialog body")),
        ),
      ),
    ),
  );
  await open("Open popover");
  await waitFor(() => assert.ok(text().includes("popover body")));
  await open("Open dialog");
  await waitFor(() => assert.ok(text().includes("dialog body")));

  await pressEscape();

  await waitFor(() => assert.ok(!text().includes("dialog body")));
  assert.ok(text().includes("popover body"), "the popover stays open");
});
