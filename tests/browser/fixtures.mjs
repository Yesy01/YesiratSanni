import { test as base, expect } from "@playwright/test";
import { basePath } from "../../site.config.mjs";

export const mounted = (path) => `${basePath}${path}`;

export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const failures = [];
    const expected404 = mounted("/missing-page-for-test/");
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      // The explicit not-found test checks the response and its rendered body.
      if (message.location().url === `${baseURL}${expected404}` && /\b404\b/.test(message.text())) return;
      failures.push(message.text());
    });
    page.on("requestfailed", (request) => {
      const error = request.failure()?.errorText ?? "failed";
      // A navigation may cancel background prefetches from the previous page.
      if (new URL(request.url()).origin === baseURL && !/ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(error)) {
        failures.push(`${error} ${request.url()}`);
      }
    });
    page.on("response", (response) => {
      const url = new URL(response.url());
      if (url.origin !== baseURL || response.status() < 400) return;
      if (url.pathname === expected404 && response.status() === 404 && response.request().isNavigationRequest()) return;
      failures.push(`HTTP ${response.status()} ${url.pathname}`);
    });
    await use(page);
    expect(failures, "Unexpected browser errors or failed local resources").toEqual([]);
  },
});

export { expect };
