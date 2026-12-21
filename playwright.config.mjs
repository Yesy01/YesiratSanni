import { defineConfig } from "@playwright/test";
import { basePath } from "./site.config.mjs";

const origin = `http://127.0.0.1:${process.env.PORT ?? 4173}`;
const routes = /routes\.spec\.mjs$/;

export default defineConfig({
  testDir: "./tests/browser",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.CI ? 2 : 4,
  reporter: "list",
  use: { baseURL: origin, trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { browserName: "chromium", viewport: { width: 1440, height: 900 } } },
    { name: "tablet", testMatch: routes, use: { browserName: "chromium", viewport: { width: 768, height: 1024 }, hasTouch: true } },
    { name: "mobile", testMatch: routes, use: { browserName: "chromium", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: "firefox", testMatch: routes, use: { browserName: "firefox", viewport: { width: 1440, height: 900 } } },
    { name: "webkit", testMatch: routes, use: { browserName: "webkit", viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: "node scripts/serve-artifact.mjs",
    url: `${origin}${basePath}/`,
  },
});
