import assert from "node:assert/strict";
import { test } from "node:test";
import { lockBodyScroll } from "../dist/index.js";

/**
 * The engine locks `documentElement` and restores it exactly (§6); `body` is
 * no longer touched by overlay.
 */
const root = (): HTMLElement => document.documentElement;

test("locks documentElement overflow and restores it exactly", () => {
  root().style.overflow = "auto";
  document.body.style.overflow = "scroll";

  const unlock = lockBodyScroll(document);

  assert.equal(root().style.overflow, "hidden");
  assert.equal(document.body.style.overflow, "scroll");

  unlock();

  assert.equal(root().style.overflow, "auto");
  assert.equal(document.body.style.overflow, "scroll");

  root().style.overflow = "";
  document.body.style.overflow = "";
});

test("nested locks keep the page locked until the last release", () => {
  const first = lockBodyScroll(document);
  const second = lockBodyScroll(document);

  assert.equal(root().style.overflow, "hidden");

  first();
  assert.equal(root().style.overflow, "hidden");

  second();
  assert.equal(root().style.overflow, "");
});

test("release is idempotent", () => {
  const unlock = lockBodyScroll(document);
  unlock();
  unlock();

  assert.equal(root().style.overflow, "");
});
