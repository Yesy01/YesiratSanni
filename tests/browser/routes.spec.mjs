import { contentRoutes } from "../../scripts/route-contract.mjs";
import { expect, mounted, test } from "./fixtures.mjs";

for (const route of contentRoutes) {
  test(`${route} serves its main content and local assets`, async ({ page, request }) => {
    const response = await page.goto(mounted(route));
    expect(response.status()).toBe(200);
    const main = page.getByRole("main");
    if (route === "/") {
      await expect(main.getByRole("heading", { level: 1, name: "Yesirat Adésọ̀lá Sanni" })).toBeVisible();
      await expect(main.locator('h1 [lang="yo"]')).toHaveText("Adésọ̀lá");
    }
    if (route === "/about/") {
      await expect(main.getByRole("heading", { level: 1, name: "So, about me 🌹" })).toBeVisible();
      await expect(main.locator(".about-name")).toHaveText("Yesirat Adésọ̀lá Sanni");
      await expect(main.locator('.about-name [lang="yo"]')).toHaveText("Adésọ̀lá");
    }
    await expect(main).toHaveCount(1);
    await expect(main.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => {
        image.loading = "eager";
        return image.decode();
      }));
    });
    const geometry = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth,
      fonts: [...document.fonts].some((face) => face.status === "loaded"),
    }));
    expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.fonts).toBe(true);
    const icon = page.locator('link[rel="icon"]');
    await expect(icon).toHaveAttribute("href", mounted("/favicon.svg"));
    const iconResponse = await request.get(await icon.getAttribute("href"));
    expect(iconResponse.status()).toBe(200);
    expect(iconResponse.headers()["content-type"]).toContain("image/svg+xml");
  });
}

test("keyboard moves through visible navigation with visible focus", async ({ page, browserName }) => {
  await page.goto(mounted("/"));
  const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
  await page.keyboard.press(tab);
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press(tab);
  const home = page.getByRole("banner").getByRole("link", { name: "Yesirat Sanni" });
  await expect(home).toBeFocused();
  await expect(home).toHaveCSS("outline-style", "solid");
  await page.keyboard.press(tab);
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "About" })).toBeFocused();
});

test("homepage reflows at 320px with 200% reading text and reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 768 });
  await page.goto(mounted("/"));
  await page.evaluate(() => document.documentElement.style.setProperty("font-size", "200%", "important"));
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe("32px");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("heading", { name: "Yesirat Adésọ̀lá Sanni", level: 1 })).toBeVisible();

  const layout = await page.evaluate(async () => {
    await document.fonts.ready;
    const portrait = document.querySelector(".signature-portrait img");
    await portrait.decode();
    return {
      width: document.documentElement.scrollWidth,
      bodySize: getComputedStyle(document.querySelector(".signature-intro p")).fontSize,
      portrait: portrait.currentSrc,
      reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
      nameWithinViewport: [...document.querySelectorAll(".signature-name > span")].every((part) => {
        const bounds = part.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= innerWidth;
      }),
    };
  });

  expect(layout.width).toBe(320);
  expect(layout.bodySize).toBe("28px");
  expect(layout.portrait).toContain(mounted("/images/home/portrait-mobile-"));
  expect(layout.reduced).toBe(true);
  expect(layout.nameWithinViewport).toBe(true);
});

for (const [route, title] of [
  ["/playground/", "Playground"], ["/now/", "Now"], ["/life/", "Life"],
  ["/about/", "So, about me 🌹"], ["/projects/", "Work"], ["/research/", "Research"], ["/blog/", "Writing"],
  ["/blog/learning-computer-science-in-the-age-of-llms/", "Learning Computer Science in the Age of LLMs"],
]) {
  test(`${route} reflows at 320px with 200% reading text`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto(mounted(route));
    await page.evaluate(() => document.documentElement.style.setProperty("font-size", "200%", "important"));
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).fontSize)).toBe("32px");
    await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
    if (route === "/projects/") {
      await page.getByText(/Show more software, coursework and experiments/).click();
    }
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });
}

test("Work catalogue collapses repeatedly and returns keyboard focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(mounted("/projects/"));
  const catalogue = page.locator("#software-catalogue");
  const summary = catalogue.locator("summary");
  const lastProject = catalogue.getByRole("heading", { name: "Life Expectancy Task" });
  const close = catalogue.getByRole("button", { name: "Collapse software, coursework and experiments" });

  await expect(summary).toHaveText(/Show more software/, { useInnerText: true });
  await expect(lastProject).toBeHidden();
  await summary.focus();
  await page.keyboard.press("Enter");
  await expect(lastProject).toBeVisible();
  await expect(summary).toHaveText("Collapse software, coursework and experiments", { useInnerText: true });
  await page.keyboard.press("Space");
  await expect(lastProject).toBeHidden();

  for (let attempt = 0; attempt < 2; attempt++) {
    await page.keyboard.press("Enter");
    await expect(close).toBeVisible();
    await close.focus();
    await page.keyboard.press("Enter");
    await expect(lastProject).toBeHidden();
    await expect(summary).toBeFocused();
    await expect(summary).toBeInViewport();
    await expect(summary).toHaveCSS("outline-style", "solid");
    await expect(summary).toHaveText(/Show more software/, { useInnerText: true });
  }
});

test("route metadata follows the configured public mount and article excerpt", async ({ page, request }) => {
  const expectedBase = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  const descriptions = new Set();
  for (const route of contentRoutes) {
    await page.goto(mounted(route));
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toBeTruthy();
    expect(descriptions.has(description)).toBe(false);
    descriptions.add(description);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", await page.title());
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", await page.title());
    const canonical = route === "/expressions/" ? "/playground/" : route;
    const link = page.locator('link[rel="canonical"]');
    const url = new URL(await link.getAttribute("href"));
    expect(url.pathname).toBe(mounted(canonical));
    if (expectedBase) expect(url.href).toBe(expectedBase + canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", url.href);
    const socialImage = new URL(mounted("/og-default.png"), url.origin);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", socialImage.href);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", socialImage.href);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    if (route === "/") {
      const image = await request.get(socialImage.pathname);
      expect(image.ok()).toBe(true);
      expect(image.headers()["content-type"]).toContain("image/png");
      const png = await image.body();
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    }
    if (route.startsWith("/blog/") && route !== "/blog/") {
      expect(description).toContain("make speed easy to achieve and depth easier to fake.");
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    }
  }
});

test("sitemap lists only indexable canonical routes and robots advertises it", async ({ page, request }) => {
  const canonicalUrls = [];
  let sitemapUrl;
  for (const route of contentRoutes) {
    await page.goto(mounted(route));
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    const [robots] = await page.locator('meta[name="robots"]').evaluateAll((tags) =>
      tags.map((tag) => tag.getAttribute("content")),
    );
    if (!robots?.includes("noindex")) canonicalUrls.push(canonical);
    if (route === "/") sitemapUrl = new URL(mounted("/sitemap.xml"), canonical).href;
  }

  const sitemap = await request.get(mounted("/sitemap.xml"));
  expect(sitemap.ok()).toBe(true);
  expect(sitemap.headers()["content-type"]).toContain("application/xml");
  const xml = await sitemap.text();
  const locations = await page.evaluate((source) => {
    const doc = new DOMParser().parseFromString(source, "application/xml");
    return Array.from(doc.getElementsByTagName("loc"), (node) => node.textContent);
  }, xml);
  expect(locations.toSorted()).toEqual(canonicalUrls.toSorted());

  const robots = await request.get(mounted("/robots.txt"));
  expect(robots.ok()).toBe(true);
  expect(robots.headers()["content-type"]).toContain("text/plain");
  expect((await robots.text()).trim().split(/\r?\n/).filter(Boolean)).toEqual([
    "User-Agent: *",
    `Allow: ${mounted("/")}`,
    `Sitemap: ${sitemapUrl}`,
  ]);
});

test("browser loads an ivory and oxblood favicon at tab size", async ({ page }) => {
  await page.goto(mounted("/"));
  const metrics = await page.locator('link[rel="icon"]').evaluate(async (link) => {
    const image = new Image();
    image.src = link.href;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 16;
    const context = canvas.getContext("2d");
    context.drawImage(image, 0, 0, 16, 16);
    const rgba = context.getImageData(0, 0, 16, 16).data;
    let ivory = 0;
    let oxblood = 0;
    for (let i = 0; i < rgba.length; i += 4) {
      if (rgba[i] > 235 && rgba[i + 1] > 230 && rgba[i + 2] > 220 && rgba[i + 3] > 240) ivory++;
      if (rgba[i] === 112 && rgba[i + 1] === 45 && rgba[i + 2] === 61 && rgba[i + 3] === 255) oxblood++;
    }
    return { pathname: new URL(image.src).pathname, ivory, oxblood };
  });
  expect(metrics.pathname).toBe(mounted("/favicon.svg"));
  expect(metrics.ivory).toBeGreaterThan(12);
  expect(metrics.oxblood).toBeGreaterThan(100);
});
