import AxeBuilder from "@axe-core/playwright";
import { contentRoutes } from "../../scripts/route-contract.mjs";
import { expect, mounted, test } from "./fixtures.mjs";

const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

async function checkAccessibility(page) {
  const results = await new AxeBuilder({ page }).withTags(tags).analyze();
  expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
}

for (const route of contentRoutes) {
  test(`axe WCAG 2.2 AA ${route}`, async ({ page }) => {
    await page.goto(mounted(route));
    await checkAccessibility(page);
  });
}
