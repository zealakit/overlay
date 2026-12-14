import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CONTRACT_VERSION,
  PRIMITIVE_CONTRACT,
  REACT_PROP_NAMES,
  toReactProps,
} from "../dist/index.js";
import * as attach from "../dist/attach/index.js";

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

test("toReactProps prefers canonical camelCase, handles __proto__, and exports contract/attach", () => {
  assert.equal(CONTRACT_VERSION, "1.0.0");
  assert.equal(PRIMITIVE_CONTRACT.version, CONTRACT_VERSION);
  assert.equal(PRIMITIVE_CONTRACT.reactPropNames, REACT_PROP_NAMES);
  assert.equal(typeof attach.createOverlayController, "function");
  assert.equal(typeof attach.createPositioner, "function");

  assert.deepEqual(toReactProps({ tabIndex: 0, tabindex: -1, readOnly: false, readonly: true }), {
    tabIndex: 0,
    readOnly: false,
  });

  const withProto = JSON.parse('{"__proto__":{"polluted":true},"id":"x"}') as Record<
    string,
    unknown
  >;
  const safe = toReactProps(withProto);
  assert.equal(Object.hasOwn(safe, "__proto__"), false);
  assert.equal((safe as Record<string, unknown>).polluted, undefined);
  assert.equal(safe.id, "x");
});
