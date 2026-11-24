#!/usr/bin/env node
/**
 * Publish preflight: refuse to publish while the engine is a local link.
 *
 * D23 keeps the engine unpublished, so the pilot branch depends on
 * `link:../../../ui-engine`. A release must switch every package to the npm
 * version first; this guard makes publishing from the local state impossible.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ENGINE = "@zealakit/ui-engine";
const LOCAL_PREFIXES = ["link:", "file:"];
const failures = [];

for (const name of ["core", "vanilla", "react", "vue", "svelte"]) {
  const manifestPath = path.join(rootDir, "packages", name, "package.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

  for (const field of ["dependencies", "devDependencies", "peerDependencies"]) {
    const value = manifest[field]?.[ENGINE];
    if (typeof value === "string" && LOCAL_PREFIXES.some((prefix) => value.startsWith(prefix))) {
      failures.push(`${path.relative(rootDir, manifestPath)}: ${field}.${ENGINE} is "${value}"`);
    }
  }
}

const lockfile = readFileSync(path.join(rootDir, "pnpm-lock.yaml"), "utf8");
for (const prefix of LOCAL_PREFIXES) {
  if (lockfile.includes(`specifier: ${prefix}`) && lockfile.includes(ENGINE)) {
    const offender = lockfile
      .split("\n")
      .find((line) => line.includes(`specifier: ${prefix}`) && line.includes("ui-engine"));
    if (offender !== undefined) {
      failures.push(`pnpm-lock.yaml: ${offender.trim()}`);
    }
  }
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(failure);
  }
  console.error(
    "\ncheck-local-engine: this branch still depends on the local engine. Switching to the npm version is a user-led release step (D23).",
  );
  process.exit(1);
}

console.log("check-local-engine: no local engine dependency; safe to publish.");
