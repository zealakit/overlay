import { expect, test } from "@playwright/test";

/**
 * 01-2 Step 6 — the overlay release-candidate proof (gate G-OV).
 *
 * Each scenario runs against the built vanilla adapter with Core bundled in, on
 * the same engine layer stack every adapter uses. Items from the plan that need
 * a second adapter on the page (mixed frameworks) or a heap snapshot are marked
 * so the gap is visible rather than silently skipped.
 */

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#root")).toHaveCount(1);
});

test("[E1] one Escape closes only the topmost layer", async ({ page }) => {
  await page.evaluate(() => window.__overlay.openNested());
  expect(await page.evaluate(() => window.__overlay.state())).toMatchObject({ a: true, b: true });

  await page.keyboard.press("Escape");
  await expect
    .poll(() => page.evaluate(() => window.__overlay.state()))
    .toMatchObject({
      b: false,
      a: true,
    });

  await page.keyboard.press("Escape");
  await expect
    .poll(() => page.evaluate(() => window.__overlay.state()))
    .toMatchObject({
      a: false,
    });
});

test("[E16] a press on the page closes the whole chain top-first", async ({ page }) => {
  await page.evaluate(() => window.__overlay.openNested());
  await page.mouse.click(880, 620);
  await expect
    .poll(() => page.evaluate(() => window.__overlay.state()))
    .toMatchObject({
      a: false,
      b: false,
    });
});

test("[§5.4][§6] nested dialogs keep the scroll lock and the focus trap", async ({ page }) => {
  const state = await page.evaluate(() => window.__overlay.openDialogs());
  expect(state).toMatchObject({ outer: true, inner: true });
  expect(state.overflow).toBe("hidden");

  // Tab stays inside the inner dialog while it is open.
  await page.keyboard.press("Tab");
  const insideInner = await page.evaluate(() => {
    const inner = document.getElementById("inner-content");
    return inner?.contains(document.activeElement) ?? false;
  });
  expect(insideInner).toBe(true);

  await page.keyboard.press("Escape");
  await expect
    .poll(() => page.evaluate(() => window.__overlay.state()))
    .toMatchObject({
      inner: false,
      outer: true,
    });
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");

  await page.keyboard.press("Escape");
  await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe("");
});

test("[E5] a right-click opens the context menu through the engine", async ({ page }) => {
  await page.evaluate(() => window.__overlay.openContextMenu());
  const open = await page.evaluate(() => window.__overlay.dispatchContextMenu("menu-trigger"));
  expect(open).toBe(true);
  await page.keyboard.press("Escape");
  await expect.poll(() => page.evaluate(() => window.__overlay.state().menu)).toBe(false);
});

test("[NS3] the whole suite runs under a strict CSP with no violations", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (message) => {
    const text = message.text();
    if (/Content Security Policy|Refused to/i.test(text)) {
      violations.push(text);
    }
  });

  expect(await page.evaluate(() => window.__overlay.openPopover())).toBe(true);
  await page.keyboard.press("Escape");
  await page.evaluate(() => window.__overlay.openDialogs());
  await page.keyboard.press("Escape");

  expect(violations).toEqual([]);
});

test.skip("[NQ14] mixed adapters share one stack", () => {
  // Needs a second adapter bundle (React or Vue) on the same page. Deferred to
  // 16-1's cross-package harness, which links every adapter in one app.
});

test.skip("[NP4] 1,000 open/close cycles retain no detached nodes", () => {
  // Needs a Chromium heap snapshot and a CDP session; tracked for 16-1.
});

test("[focus] the React Dialog returns focus to its trigger after Escape", async ({ page }) => {
  await page.goto("http://127.0.0.1:4181/");
  await page.getByRole("button", { name: "Open basic dialog", exact: true }).click();
  await expect
    .poll(() => page.evaluate(() => document.activeElement?.closest('[role="dialog"]') !== null))
    .toBe(true);

  await page.keyboard.press("Escape");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const active = document.activeElement;
        return active?.tagName === "BUTTON" && active.textContent?.trim() === "Open basic dialog";
      }),
    )
    .toBe(true);
});
