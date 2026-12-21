import { expect, test } from "@playwright/test";
import { basePath, productionSiteUrl, siteUrl } from "../../site.config.mjs";

const beaconSource = "https://static.cloudflareinsights.com/beacon.min.js";
const beaconSelector = `script[src="${beaconSource}"]`;
const productionBuild = basePath === "" && new URL(siteUrl).origin === productionSiteUrl;

async function serveExportOnProductionOrigin(page, request, baseURL) {
  await page.route(`${productionSiteUrl}/**`, async (route) => {
    const url = new URL(route.request().url());
    await route.fulfill({ response: await request.get(`${baseURL}${url.pathname}${url.search}`) });
  });
}

test("localhost never loads the analytics beacon", async ({ page }) => {
  let requests = 0;
  await page.route(beaconSource, (route) => {
    requests++;
    return route.abort();
  });
  await page.goto(`${basePath}/`, { waitUntil: "networkidle" });
  await expect(page.locator(beaconSelector)).toHaveCount(0);
  expect(requests).toBe(0);
});

test("production loads one analytics beacon while navigating and other builds load none", async ({ page, request, baseURL }) => {
  await serveExportOnProductionOrigin(page, request, baseURL);
  let requests = 0;
  await page.route(beaconSource, async (route) => {
    requests++;
    await route.fulfill({
      contentType: "application/javascript",
      headers: { "access-control-allow-origin": productionSiteUrl },
      body: "globalThis.analyticsBeaconLoaded = true;",
    });
  });

  await page.goto(`${productionSiteUrl}${basePath}/`, { waitUntil: "domcontentloaded" });
  if (productionBuild) {
    await expect.poll(() => page.evaluate(() => globalThis.analyticsBeaconLoaded)).toBe(true);
    await expect(page.locator(beaconSelector)).toHaveAttribute("type", "module");
    const data = await page.locator(beaconSelector).getAttribute("data-cf-beacon");
    expect(JSON.parse(data).token).toMatch(/^[a-f0-9]{32}$/);
    await expect(page.getByRole("contentinfo")).toContainText(/Cloudflare Web Analytics.*without cookies/);
  } else {
    await expect(page.getByRole("contentinfo")).not.toContainText("Cloudflare Web Analytics");
  }

  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(`${productionSiteUrl}${basePath}/about/`);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("So, about me");
  await expect(page.locator(beaconSelector)).toHaveCount(productionBuild ? 1 : 0);
  expect(requests).toBe(productionBuild ? 1 : 0);
});

test("blocking the production beacon leaves navigation functional", async ({ page, request, baseURL }) => {
  test.skip(!productionBuild, "Only the production export can request the beacon.");
  await serveExportOnProductionOrigin(page, request, baseURL);
  await page.route(beaconSource, (route) => route.abort("blockedbyclient"));
  const loadError = page.waitForEvent("requestfailed", (req) => req.url() === beaconSource);
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.goto(productionSiteUrl);
  await loadError;

  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Work" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Work" })).toBeVisible();
  await expect(page.locator(beaconSelector)).toHaveCount(1);
  expect(pageErrors).toEqual([]);
});
