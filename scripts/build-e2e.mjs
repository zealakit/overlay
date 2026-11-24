import { build } from "esbuild";
import { fileURLToPath } from "node:url";

/**
 * Bundle the e2e entry with Core inlined, mirroring what `bundle-core.mjs` does
 * to a published adapter tarball. The page then loads one file and needs no
 * import map (the browser cannot resolve bare `@zealakit/*` specifiers).
 */
const root = fileURLToPath(new URL("..", import.meta.url));

await build({
  entryPoints: [`${root}e2e/entry.js`],
  bundle: true,
  format: "iife",
  outfile: `${root}e2e/fixtures/bundle.js`,
  platform: "browser",
  target: "es2020",
  logLevel: "warning",
});

console.log("overlay e2e bundle built");
