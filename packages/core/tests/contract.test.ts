import assert from "node:assert/strict";
import { test } from "node:test";
import { toReactProps } from "../dist/index.js";

test("toReactProps maps known HTML attribute aliases and preserves other keys", () => {
  assert.deepEqual(
    toReactProps({
      id: "overlay-1",
      tabindex: 0,
      readonly: true,
      "aria-expanded": false,
    }),
    {
      id: "overlay-1",
      tabIndex: 0,
      readOnly: true,
      "aria-expanded": false,
    },
  );
});

test("toReactProps ignores Object.prototype keys when looking up aliases", () => {
  const result = toReactProps({
    toString: "custom-to-string",
    constructor: "custom-constructor",
    valueOf: "custom-value-of",
  });
  assert.equal(Object.hasOwn(result, "toString"), true);
  assert.equal(result.toString, "custom-to-string");
  assert.equal(Object.hasOwn(result, "constructor"), true);
  assert.equal(result.constructor, "custom-constructor");
  assert.equal(Object.hasOwn(result, "valueOf"), true);
  assert.equal(result.valueOf, "custom-value-of");
  assert.deepEqual(Object.keys(result), ["toString", "constructor", "valueOf"]);
});
