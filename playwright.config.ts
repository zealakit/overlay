import { defineConfig, devices } from "@playwright/test";

/**
 * Release-candidate proof for overlay on the engine (01-2 Step 6, gate G-OV).
 *
 * Not part of `pnpm check`: `pnpm e2e` runs it, and CI runs it as a separate job.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  reporter: "list",
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: "http://127.0.0.1:4180",
    viewport: { width: 900, height: 640 },
    screenshot: "only-on-failure",
  },
  webServer: [
    {
      command: "node e2e/build-bundle.mjs && node e2e/server.mjs",
      port: 4180,
      reuseExistingServer: !process.env.CI,
      timeout: 30_000,
    },
    {
      // The React adapter's own close path: the example page is the regression
      // surface for focus returning to the trigger after Escape.
      cwd: "./examples/react",
      command: "pnpm run build && pnpm exec vite preview --host 127.0.0.1 --port 4181 --strictPort",
      port: 4181,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    {
      name: "firefox",
      use: {
        ...devices["Desktop Firefox"],
        // macOS sandbox_init is denied in this environment; this only affects
        // the local e2e run.
        launchOptions: {
          env: {
            ...process.env,
            MOZ_DISABLE_CONTENT_SANDBOX: "1",
            MOZ_DISABLE_GMP_SANDBOX: "1",
          },
        },
      },
    },
    { name: "webkit", use: { ...devices["Desktop Safari"] } },
  ],
});
