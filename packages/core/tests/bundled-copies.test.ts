import assert from "node:assert/strict";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { getTopLayer, subscribeLayers } from "@zealakit/ui-engine";
import * as primary from "../dist/index.js";

/**
 * Each public adapter bundles its own copy of Core. Load a second, physically
 * separate copy of the build (as two adapters on one page would) and check
 * that page-global state is still shared between the copies.
 */
const packageDir = dirname(dirname(fileURLToPath(import.meta.url)));
// Inside the package so the copy still resolves `@floating-ui/dom`.
const copyDir = mkdtempSync(join(packageDir, ".tmp-core-copy-"));
cpSync(join(packageDir, "dist"), copyDir, { recursive: true });
const secondary = (await import(pathToFileURL(join(copyDir, "index.js")).href)) as typeof primary;

after(() => {
  rmSync(copyDir, { recursive: true, force: true });
});

test("the second copy is a separate module instance", () => {
  assert.notEqual(primary.lockBodyScroll, secondary.lockBodyScroll);
});

test("copies share ordering and dismissal through the engine", () => {
  const first = primary.acquireSharedLayerStack(document);
  const second = secondary.acquireSharedLayerStack(document);
  const snapshots: string[][] = [];
  const stop = subscribeLayers((layers) => snapshots.push(layers.map((layer) => layer.id)));
  try {
    // X7: each bundled copy owns its wrapper object (module-local registry), so
    // identity is no longer shared. Ordering and dismissal still are, because
    // both wrappers register into the engine's one page-wide stack.
    assert.notEqual(first.stack, second.stack);

    const lower = first.stack.register();
    const upper = second.stack.register();
    const latest = snapshots.at(-1) ?? [];
    assert.equal(latest.length, 2, "both copies' layers live in one engine stack");
    assert.equal(latest.at(-1), getTopLayer()?.id, "the last registration is topmost");

    lower.dispose();
    upper.dispose();
  } finally {
    stop();
    first.release();
    second.release();
  }
});

test("copies share the reference-counted scroll lock", () => {
  const unlockPrimary = primary.lockBodyScroll(document);
  const unlockSecondary = secondary.lockBodyScroll(document);
  unlockPrimary();
  assert.equal(document.documentElement.style.overflow, "hidden");
  unlockSecondary();
  assert.equal(document.documentElement.style.overflow, "");
});
