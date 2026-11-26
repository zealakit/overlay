import assert from "node:assert/strict";
import { test } from "node:test";
import { blockingViolations } from "../lib/axe-blocking.mjs";

test("[NQ13] critical and serious axe violations block; moderate/minor do not", () => {
  const violations = [
    { id: "serious-rule", impact: "serious", help: "serious", nodes: [{ html: "<div>" }] },
    { id: "critical-rule", impact: "critical", help: "critical", nodes: [{ html: "<span>" }] },
    { id: "minor-rule", impact: "minor", help: "minor", nodes: [{ html: "<p>" }] },
    { id: "moderate-rule", impact: "moderate", help: "moderate", nodes: [{ html: "<b>" }] },
  ];
  assert.deepEqual(
    blockingViolations(violations).map((violation) => violation.id),
    ["serious-rule", "critical-rule"],
  );
});

test("[NQ13] a documented exception is waived by id", () => {
  const violations = [{ id: "region", impact: "serious", help: "landmark", nodes: [] }];
  assert.deepEqual(blockingViolations(violations, [{ id: "region", reason: "demo page" }]), []);
});
