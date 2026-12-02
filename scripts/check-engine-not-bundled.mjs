#!/usr/bin/env node
/**
 * The engine must stay an external, shared dependency (spec §2.2, BRD NFR-1).
 *
 * Every package build is scanned for engine internals. The markers below only
 * exist inside engine code, so finding one means the engine was bundled into a
 * Core or adapter build instead of imported as `@zealakit/ui-engine`.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const PACKAGES = ["core", "vanilla", "react", "vue", "svelte"];
const MARKERS = ["@zealakit/ui-engine/v1/", "@zealakit/ui-engine/state-meta"];
const ENGINE_IMPORT =
  /from\s*["']@zealakit\/ui-engine(?:\/(?:pointer|keyboard|position|presence|internal))?["']/;

const failures = [];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

for (const name of PACKAGES) {
  const dist = path.join(rootDir, "packages", name, "dist");
  if (!existsSync(dist)) {
    console.error(`check-engine: packages/${name}/dist is missing; run \`pnpm build\` first.`);
    process.exit(1);
  }

  let externalImportFound = false;
  for (const file of walk(dist)) {
    if (!file.endsWith(".js") && !file.endsWith(".d.ts")) {
      continue;
    }
    const source = readFileSync(file, "utf8");
    for (const marker of MARKERS) {
      if (source.includes(marker)) {
        failures.push(`${path.relative(rootDir, file)}: contains "${marker}"`);
      }
    }
    // 00-2 G2: when a package uses the engine, the built output must keep it as
    // a bare external import, never inline it.
    if (file.endsWith(".js") && ENGINE_IMPORT.test(source)) {
      externalImportFound = true;
    }
  }
  const sourceUsesEngine = walk(path.join(rootDir, "packages", name, "src")).some(
    (file) =>
      /\.(ts|tsx|js|svelte|vue)$/.test(file) &&
      readFileSync(file, "utf8").includes("@zealakit/ui-engine"),
  );
  if (sourceUsesEngine && !externalImportFound) {
    failures.push(
      `packages/${name}/dist: imports the engine in src but the build has no bare "@zealakit/ui-engine" import (it was bundled)`,
    );
  }
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(failure);
  }
  console.error(`\ncheck-engine: ${failures.length} build file(s) bundle the engine.`);
  process.exit(1);
}

console.log(`check-engine: no engine internals in ${PACKAGES.length} package builds.`);
