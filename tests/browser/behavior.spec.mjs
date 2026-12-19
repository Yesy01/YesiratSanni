import { getLatestWriting, getPublishedPosts } from "../../src/data/blog.ts";
import { navItems } from "../../src/data/nav.ts";
import { projects } from "../../src/data/projects.ts";
import { expect, mounted, test } from "./fixtures.mjs";

test("primary navigation uses valid destinations and identifies the current page", async ({ page }) => {
  await page.goto(mounted("/"));
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link")).toHaveText(navItems.map(({ label }) => label));
  await expect(page.getByRole("banner").getByRole("link", { name: "Yesirat Sanni" })).toHaveAttribute("aria-current", "page");
  for (const { label, href } of navItems) {
    await expect(navigation.getByRole("link", { name: label })).toHaveAttribute("href", mounted(href));
  }
  await navigation.getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL(mounted("/projects/"));
  await expect(navigation.getByRole("link", { name: "Work" })).toHaveAttribute("aria-current", "page");
  await navigation.getByRole("link", { name: "Research" }).click();
  await expect(page).toHaveURL(mounted("/research/"));
  await expect(navigation.getByRole("link", { name: "Research" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("region", { name: "Undergraduate thesis" }).getByText("Undergraduate thesis · Ongoing")).toBeVisible();
  await expect(page.getByRole("region", { name: "Formal research" }).getByText("Research Assistant · Completed")).toBeVisible();
  await expect(page.getByRole("region", { name: "Exploratory research interests" }).getByRole("listitem")).toHaveCount(6);
  await expect(page.getByText(/DRDO|Jul(?:y)? 2027/i)).toHaveCount(0);
});

test("homepage links to published previews and preserves old fragments", async ({ page }) => {
  await page.goto(mounted("/"));
  const work = page.getByRole("region", { name: "Selected work" });
  await expect(work.getByRole("heading", { level: 3 })).toHaveText(["IssueAtlas", "Monarch", "Blockchain", "Pixels That Think"]);
  await expect(work.getByRole("link", { name: "2026 edition" })).toHaveAttribute("href", mounted("/projects/#pixels-that-think-2026"));
  await expect(page.locator("main details")).toHaveCount(0);
  const latest = getLatestWriting();
  await expect(page.getByRole("region", { name: "Latest writing" }).getByRole("link", { name: latest.title })).toHaveAttribute("href", mounted(`/blog/${latest.slug}/`));
  await page.goto(mounted("/#research"));
  const research = page.getByRole("region", { name: "Currently researching" });
  const thesis = research.getByRole("link", { name: "Privacy-preserving access through anonymous credentials" });
  await expect(thesis).toHaveAttribute("href", mounted("/research/#anonymous-credentials-thesis"));
  await thesis.click();
  await expect(page.locator("#anonymous-credentials-thesis").getByText("How can individuals reliably access online services without compromising their privacy?")).toBeVisible();
  await page.goto(mounted("/#life"));
  const life = page.locator("#life");
  await expect(life).toBeInViewport();
  await life.click();
  await expect(page).toHaveURL(mounted("/life/"));
  await expect(page.getByRole("heading", { name: "Life", level: 1 })).toBeVisible();
});

test("unknown paths return the exported 404 document", async ({ page }) => {
  const response = await page.goto(mounted("/missing-page-for-test/"));
  expect(response.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "404", exact: true })).toBeVisible();
});

test("Work is grouped by contribution and preserves the existing project records", async ({ page }) => {
  await page.goto(mounted("/projects/"));
  const index = page.getByRole("navigation", { name: "Work categories" });
  await expect(index.getByRole("link")).toHaveCount(4);
  await index.getByRole("link", { name: "Teaching and education" }).click();
  await expect(page).toHaveURL(mounted("/projects/#teaching"));
  await expect(page.getByRole("heading", { name: "Pixels That Think", level: 3, exact: true })).toBeVisible();
  const workshop = page.locator("#pixels-that-think");
  await expect(workshop.getByRole("link", { name: "Workshop write-up" })).toBeVisible();
  await expect(workshop.getByText(/2025 edition/)).toBeVisible();
  const workshop2026 = page.locator("#pixels-that-think-2026");
  await expect(workshop2026.getByRole("link", { name: "2026 workshop repository" })).toHaveAttribute(
    "href", "https://github.com/Makerspace-Ashoka/Simple-Rules_Strange-Worlds-IST_YSP_-26",
  );
  await expect(workshop2026.getByText(/160 participants|160 students/)).toHaveCount(0);
  await expect(workshop.locator('a[href="https://ist.makerspace.tools/"]')).toHaveCount(0);

  const study = workshop.getByText("Read case study: How we taught cellular automata");
  await study.click();
  await expect(workshop.getByText("Each student left with a working simulation.", { exact: false })).toBeVisible();

  await workshop.getByRole("button", { name: "Collapse case study" }).click();
  await expect(workshop.locator("summary")).toBeFocused();
  await expect(study).toBeVisible();

  const catalogue = page.locator("#software-catalogue > summary");
  const software = page.getByRole("region", { name: "Software and engineering" });
  await expect(software.locator(":scope > article > div > h3")).toHaveText([
    "IssueAtlas", "Monarch", "Blockchain", "Lumaa SWE", "Portfolio Dashboard", "Interactive prototyping",
  ]);
  await expect(software.getByRole("link", { name: "More repositories on GitHub" })).toHaveAttribute("href", "https://github.com/Yesy01?tab=repositories");
  await page.locator("#portfolio-dashboard").getByRole("link").last().focus();
  await page.keyboard.press("Tab");
  await expect(catalogue).toBeFocused();
  await expect(catalogue).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Software and engineering" }).locator("article")).toHaveCount(8);
  for (const slug of ["sign-up-form", "todo-list", "orbitalweaves", "jobcoach"]) {
    await expect(page.locator(`#${slug}`)).toHaveCount(0);
  }
  for (const project of projects) {
    await expect(page.locator(`#${project.slug}`).getByRole("heading", { name: project.title, exact: true })).toBeVisible();
    for (const { href, availability } of project.proofs) {
      if (!href) continue;
      const link = page.locator(`#${project.slug} a[href="${href}"]`);
      if (availability === "unavailable") await expect(link).toHaveCount(0);
      else await expect(link).toBeVisible();
    }
  }
});

test("About preserves old fragments and Work links to the experience summary", async ({ page }) => {
  await page.goto(mounted("/projects/"));
  const links = page.getByRole("link", { name: "Related experience on About" });
  await expect(links).toHaveCount(2);
  for (const link of await links.all()) await expect(link).toHaveAttribute("href", mounted("/about/#experience"));
  await links.first().click();
  await expect(page).toHaveURL(mounted("/about/#experience"));
  const experience = page.getByRole("heading", { name: "Experience and education" });
  await expect(experience).toBeInViewport();
  await expect(page.getByText(/Over the past ten years/)).toBeVisible();
  for (const fragment of ["ashoka", "rydal"]) {
    await page.goto(mounted(`/about/#${fragment}`));
    await expect(page.locator(`#${fragment}`)).toHaveCount(1);
    await expect(experience).toBeInViewport();
  }
  await page.goto(mounted("/about/#off-the-clock"));
  await expect(page.getByRole("heading", { name: "Off the clock" })).toBeInViewport();
  await expect(page.getByText(/eggs and ketchup/)).toBeVisible();
  await expect(page.getByRole("link", { name: /download.*cv/i })).toHaveCount(0);
  await expect(page.getByText(/find out more.*CV/)).toHaveCount(0);
});

test("Work catalogue remains reversible without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto(new URL(mounted("/projects/"), baseURL).href);
    const catalogue = page.locator("#software-catalogue");
    const summary = catalogue.locator("summary");
    await expect(summary).toHaveText(/Show more software/, { useInnerText: true });
    await summary.click();
    await expect(catalogue.getByRole("heading", { name: "Life Expectancy Task" })).toBeVisible();
    await expect(catalogue.getByRole("button", { name: /Collapse software/ })).toHaveCount(0);
    await summary.click();
    await expect(catalogue.getByRole("heading", { name: "Life Expectancy Task" })).toBeHidden();
  } finally {
    await page.close();
  }
});

test("Writing exposes published topics and the original article text", async ({ page }) => {
  await page.goto(mounted("/blog/"));
  await expect(page.getByRole("heading", { name: "Writing", level: 1 })).toBeVisible();
  await expect(page.locator(".writing-index article")).toHaveCount(getPublishedPosts().length);
  await expect(page.locator(".writing-meta li")).toHaveText(["13 January 2026", "Technology", "Education"]);
  await expect(page.locator(".writing-meta time")).toHaveAttribute("datetime", "2026-01-13");
  for (const { slug, title, body } of getPublishedPosts()) {
    await page.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(mounted(`/blog/${slug}/`));
    await expect(page.getByRole("heading", { name: title, level: 1 })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Writing" })).toHaveAttribute("aria-current", "page");
    expect(await page.locator(".article-prose p").allTextContents()).toEqual([...body, "Best,Yessie"]);
    await page.getByRole("link", { name: "All writing" }).click();
  }
});

test("legacy Expressions links to Playground without surfacing Podcast", async ({ page }) => {
  await page.goto(mounted("/expressions/"));
  await expect(page.getByRole("heading", { name: "Expressions" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Podcast" })).toHaveCount(0);
  await page.getByRole("main").getByRole("link", { name: "Playground" }).click();
  await expect(page).toHaveURL(mounted("/playground/"));
  await expect(page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Playground" })).toHaveAttribute("aria-current", "page");
  await page.goto(mounted("/podcast/"));
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("Playground demos step, edit and reset under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(mounted("/playground/"));
  const life = page.getByRole("region", { name: "Conway’s Game of Life" });
  await life.getByLabel("Starting pattern").selectOption("blinker");
  await expect(life.getByRole("status")).toHaveText("Generation 0 · Live cells 3");
  await life.getByRole("button", { name: "Step" }).click();
  await expect(life.getByRole("status")).toHaveText("Generation 1 · Live cells 3");
  await expect(life.getByRole("button", { name: "Row 3, column 4" })).toHaveAttribute("aria-pressed", "true");
  await life.getByRole("button", { name: "Row 1, column 1" }).focus();
  await page.keyboard.press("ArrowRight");
  const secondCell = life.getByRole("button", { name: "Row 1, column 2" });
  await expect(secondCell).toBeFocused();
  await page.keyboard.press("Space");
  await expect(secondCell).toHaveAttribute("aria-pressed", "true");
  await life.getByRole("button", { name: "Reset" }).click();
  await expect(life.getByRole("status")).toHaveText("Generation 0 · Live cells 3");

  const elementary = page.getByRole("region", { name: "One-dimensional automata" });
  await elementary.getByLabel("Rule", { exact: true }).selectOption("90");
  await elementary.getByRole("button", { name: "Step" }).click();
  await expect(elementary.getByRole("status")).toHaveText("Generation 1 · Live columns 10, 12");
  await elementary.getByRole("button", { name: "Reset" }).click();
  await expect(elementary.getByRole("status")).toHaveText("Generation 0 · Live columns 11");
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("Now shows a dated update without obsolete coursework or animation", async ({ page }) => {
  await page.goto(mounted("/now/"));
  await expect(page.locator('time[datetime="2026-12-18"]')).toBeVisible();
  await expect(page.getByRole("link", { name: "Privacy-preserving access through anonymous credentials" })).toHaveAttribute("href", mounted("/research/#anonymous-credentials-thesis"));
  await expect(page.getByText(/DRDO|key-pair generation|Relevant coursework/i)).toHaveCount(0);
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("Life publishes the approved photo entry and preserves the About anchor", async ({ page }) => {
  await page.goto(mounted("/about/#off-the-clock"));
  await expect(page.getByRole("heading", { name: "Off the clock" })).toBeInViewport();
  await page.getByRole("link", { name: "More from Life" }).click();
  await expect(page).toHaveURL(mounted("/life/#off-the-clock"));
  await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toHaveText(["Hobbies"]);
  await expect(page.getByRole("img", { name: /Yesirat resting/ })).toBeVisible();
  expect(await page.getByRole("main").getByRole("img").evaluate((image) => new URL(image.currentSrc).pathname)).toContain(mounted("/images/home/portrait-square-"));
});

test("Playground preserves a readable static fallback without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto(new URL(mounted("/playground/"), baseURL).href);
    await expect(page.getByText(/The starting patterns are shown below/)).toBeVisible();
    await expect(page.getByRole("grid", { name: "Game of Life board" })).toBeVisible();
    for (const step of await page.getByRole("button", { name: "Step" }).all()) {
      await expect(step).toBeDisabled();
    }
  } finally {
    await page.close();
  }
});

test("interaction transitions respect motion preference and preserve keyboard focus", async ({ page }) => {
  await page.goto(mounted("/playground/"));
  const navigation = page.getByRole("navigation", { name: "Primary" });
  const playground = navigation.getByRole("link", { name: "Playground" });
  await expect(playground).toHaveCSS("transition-duration", "0.14s, 0.14s");
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "active" });
  await expect(playground).toHaveCSS("transition-property", "none");

  const skip = page.getByRole("link", { name: "Skip to content" });
  await skip.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const empty = page.getByRole("button", { name: "Row 1, column 1" });
  const filled = page.getByRole("button", { name: "Row 3, column 4" });
  const color = (cell) => cell.evaluate((button) => getComputedStyle(button).backgroundColor);
  expect(await color(empty)).not.toBe(await color(filled));
  await empty.focus();
  await expect(empty).toHaveCSS("outline-style", "solid");
});

test("OpenProcessing loads only on request and retains source links", async ({ page }) => {
  const requests = [];
  await page.route("https://openprocessing.org/**", async (route) => {
    requests.push(route.request().url());
    await route.fulfill({ contentType: "text/html", body: "<p>Sketch fixture</p>" });
  });
  await page.goto(mounted("/playground/"));
  const first = page.getByRole("article", { name: "From Simplicity to Complexity" });
  const second = page.getByRole("article", { name: "The Golden Order" });
  for (const [card, sketch] of [[first, "3085669"], [second, "3085650"]]) {
    await expect(card.getByRole("link", { name: /creator credit/ })).toHaveAttribute("href", `https://openprocessing.org/sketch/${sketch}`);
    await expect(card.getByRole("link", { name: "CC BY-NC-SA 3.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-nc-sa/3.0/");
    await expect(card.locator("iframe")).toHaveCount(0);
  }
  expect(requests).toEqual([]);
  const toggle = first.getByRole("button", { name: "Load sketch" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  const frame = first.locator('iframe[title="From Simplicity to Complexity"]');
  await expect(first.frameLocator("iframe").getByText("Sketch fixture")).toBeVisible();
  await expect(frame).toHaveAttribute("src", "https://openprocessing.org/sketch/3085669/embed/");
  expect(requests).toEqual(["https://openprocessing.org/sketch/3085669/embed/"]);
  await expect(second.locator("iframe")).toHaveCount(0);
  const unload = first.getByRole("button", { name: "Unload sketch" });
  await expect(unload).toBeFocused();
  await unload.press("Enter");
  await expect(frame).toHaveCount(0);
  await expect(page.getByRole("link", { name: "View the collection on OpenProcessing" })).toHaveAttribute("href", "https://openprocessing.org/curation/91457");
});

test("Now offers a prefilled call request", async ({ page }) => {
  await page.goto(mounted("/now/"));
  const services = page.getByRole("region", { name: "Services" });
  const href = await services.getByRole("link", { name: "Request a call" }).getAttribute("href");
  const request = new URL(href);
  expect(request.protocol).toBe("mailto:");
  expect(request.pathname).toBe("theyesiratsanni@gmail.com");
  expect(request.searchParams.get("subject")).toBe("Request a call");
  expect(request.searchParams.get("body")).toContain("Preferred times and time zone:");
});
