import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { contentRoutes } from "../../scripts/route-contract.mjs";
import { validateArtifact } from "../../scripts/validate-artifact.mjs";

function fixture(t, mount = "") {
  const directory = mkdtempSync(join(tmpdir(), "portfolio-artifact-"));
  t.after(() => rmSync(directory, { recursive: true }));
  function write(file, body = "") {
    const path = join(directory, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, body);
  }
  for (const route of contentRoutes) {
    write(`${route.slice(1)}index.html`, `<link rel="icon" href="${mount}/favicon.svg"><script src="${mount}/app.js"></script><main id="main"><a href="#main">Skip</a></main>`);
  }
  for (const file of ["favicon.svg", "app.js", ".nojekyll", "404.html", "_not-found/index.html"]) write(file);
  return { directory, write, validate: () => validateArtifact(directory, mount).errors };
}

test("accepts the content contract and framework 404 artifacts at both mounts", (t) => {
  assert.deepEqual(fixture(t).validate(), []);
  assert.deepEqual(fixture(t, "/portfolio").validate(), []);
});

test("rejects a missing route, including an article generated from content", (t) => {
  const f = fixture(t);
  const article = contentRoutes.find((route) => route.startsWith("/blog/") && route !== "/blog/");
  rmSync(join(f.directory, `${article.slice(1)}index.html`));
  assert(f.validate().some((error) => error.startsWith("Missing artifact: blog/")));
});

test("rejects unexpected duplicate routes", (t) => {
  const f = fixture(t);
  f.write("blog 2/index.html");
  assert(f.validate().includes("Unexpected content route: blog 2/index.html"));
});

test("rejects missing script, CSS font, and HTML fragment targets", (t) => {
  const f = fixture(t);
  rmSync(join(f.directory, "app.js"));
  f.write("app.css", "@font-face{src:url(./absent.woff2)}");
  f.write("404.html", '<a href="/about/#missing">About</a>');
  const errors = f.validate();
  assert(errors.some((error) => error.endsWith("/app.js")));
  assert(errors.some((error) => error.endsWith("./absent.woff2")));
  assert(errors.some((error) => error.startsWith("Missing fragment")));
});

test("rejects escaped mount links and flags private paths and credential markers", (t) => {
  const f = fixture(t, "/portfolio");
  f.write("404.html", '<a href="/about/">About</a>');
  f.write(".env.production");
  f.write("private.txt", "-----BEGIN PRIVATE KEY-----");
  const errors = f.validate();
  for (const prefix of ["Reference outside /portfolio", "Private or unsupported", "Possible credential"]) {
    assert(errors.some((error) => error.startsWith(prefix)));
  }
});

test("checks canonical document targets at a repository mount", (t) => {
  const f = fixture(t, "/portfolio");
  f.write("404.html", '<link rel="canonical" href="/portfolio/playground/">');
  assert.deepEqual(f.validate(), []);
  f.write("404.html", '<link rel="canonical" href="/portfolio/missing/">');
  assert(f.validate().includes("Broken reference in 404.html: /portfolio/missing/"));
});
