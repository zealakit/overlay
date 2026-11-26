#!/usr/bin/env node
/**
 * Real-browser axe-core pass over overlay's e2e fixture page (01-2 NQ13).
 * Colour contrast and landmark (`region`) rules are enabled — the point of a
 * real browser. Fails on critical/serious findings.
 *
 *   pnpm check:browser-axe
 *
 * Serves `e2e/fixtures` itself (run `pnpm build:e2e` first) and audits the
 * baseline page, an open popover, two open dialogs and an open context menu on
 * Chromium, Firefox and WebKit.
 */
import { createRequire } from "node:module";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { blockingViolations } from "./lib/axe-blocking.mjs";

const require = createRequire(import.meta.url);
const playwright = require("@playwright/test");
const root = fileURLToPath(new URL("..", import.meta.url));
const fixtures = join(root, "e2e", "fixtures");
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
};

const server = createServer(async (request, response) => {
  const pathname = new URL(request.url ?? "/", "http://x").pathname;
  const file = join(fixtures, pathname === "/" ? "index.html" : pathname.slice(1));
  try {
    const body = await readFile(file);
    response.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    response.writeHead(404).end("not found");
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const url = `http://127.0.0.1:${server.address().port}/`;

const states = [
  ["baseline", async () => {}],
  ["popover", (page) => page.evaluate(() => window.__overlay.openPopover())],
  ["dialogs", (page) => page.evaluate(() => window.__overlay.openDialogs())],
  [
    "context-menu",
    async (page) => {
      await page.evaluate(() => window.__overlay.openContextMenu());
      await page.evaluate(() => window.__overlay.dispatchContextMenu("menu-trigger"));
    },
  ],
];

let failures = 0;
for (const browserName of ["chromium", "firefox", "webkit"]) {
  const browser = await playwright[browserName].launch();
  try {
    for (const [name, prepare] of states) {
      const page = await browser.newPage();
      await page.goto(url, { waitUntil: "networkidle" });
      await prepare(page);
      await page.waitForTimeout(300);
      await page.evaluate(axeSource);
      const results = await page.evaluate(async () =>
        window.axe.run(document, {
          resultTypes: ["violations"],
          rules: { "color-contrast": { enabled: true }, region: { enabled: true } },
        }),
      );
      const blocking = blockingViolations(results.violations);
      if (blocking.length > 0) {
        failures += 1;
        console.error(`FAIL ${browserName} ${name}: ${blocking.length} serious/critical`);
        for (const violation of blocking) {
          console.error(`  ${violation.impact} ${violation.id}: ${violation.help}`);
          for (const html of violation.nodes) console.error(`    ${html}`);
        }
      } else {
        console.log(`ok   ${browserName} ${name}`);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
server.close();
if (failures > 0) process.exit(1);
console.log("check:browser-axe: no serious/critical violations");
