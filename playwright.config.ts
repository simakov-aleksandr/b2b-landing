import { defineConfig, devices } from "@playwright/test";

/**
 * Scenario tests: the production build in a real browser, at the two widths
 * the artboards are checked at (1440×900 and 390×844). They run in
 * `bun run test` and in hk's pre-push; `bun run check` leaves them out.
 *
 * The browser is the installed Google Chrome (`channel: "chrome"`), so the
 * tests need no Playwright browser download.
 */
const port = 4337;

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${port}`,
    channel: "chrome",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
    {
      // A phone-sized Chrome with touch. Not a phone device preset: those
      // bring WebKit or Android Chrome settings, and only desktop Chrome is
      // installed.
      name: "mobile",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 390, height: 844 },
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: `astro build && astro preview --port ${port} --ignore-lock`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
});
