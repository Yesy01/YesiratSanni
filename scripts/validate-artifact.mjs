import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "parse5";
import { basePath, siteUrl } from "../site.config.mjs";
import { contentRoutes } from "./route-contract.mjs";

const artifactOrigin = "https://artifact.invalid";
const errorFiles = new Set(["404.html", "404/index.html", "_not-found/index.html"]);
const privateName = /(?:^\.(?:env(?:rc|\..*)?|git|npmrc|netrc|ssh|aws|DS_Store)$|^(?:id_(?:rsa|ed25519|ecdsa|dsa)(?:\.pub)?|credentials\.json)$|\.(?:pem|key|p12|pfx|jks|tsbuildinfo)$)/i;
const secretPattern = /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{50,}|AKIA[A-Z0-9]{16})\b/;
const textFile = /\.(?:html|css|[cm]?js|json|txt|svg|xml|map)$/i;

export function validateArtifact(directory, mount = basePath, configuredUrl = siteUrl) {
  if (!/^(?:\/[A-Za-z0-9_.-]+)*$/.test(mount) || mount.split("/").some((segment) => segment === "." || segment === "..")) {
    throw new Error(`Invalid artifact mount: ${mount}`);
  }
  const siteOrigin = new URL(configuredUrl).origin;
  const errors = [];
  const files = new Set();
  const documents = new Map();
  const references = [];
  const resolvedReferences = new Set();

  function inventory(prefix = "") {
    for (const entry of readdirSync(resolve(directory, prefix), { withFileTypes: true })) {
      const name = prefix + entry.name;
      if (privateName.test(entry.name) || entry.isSymbolicLink()) {
        errors.push(`Private or unsupported artifact entry: ${name}`);
      } else if (entry.isDirectory()) {
        inventory(`${name}/`);
      } else if (entry.isFile()) {
        files.add(name);
      } else {
        errors.push(`Unsupported artifact entry: ${name}`);
      }
    }
  }

  function scanDocument(file, body) {
    const ids = new Set();
    let favicon = false;
    function visit(node) {
      const attrs = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
      const { tagName } = node;
      if (attrs.id) ids.add(attrs.id);
      if (tagName === "a" && attrs.name) ids.add(attrs.name);
      if (["a", "link", "script", "img", "source"].includes(tagName)) {
        const ref = attrs[tagName === "a" || tagName === "link" ? "href" : "src"];
        const document = tagName === "a" || (tagName === "link" && attrs.rel?.split(/\s+/).includes("canonical"));
        if (ref) references.push({ file, ref, document });
        for (const key of ["srcset", "imagesrcset"]) {
          if (attrs[key] && !attrs[key].startsWith("data:")) {
            for (const candidate of attrs[key].split(",")) {
              const ref = candidate.trim().split(/\s+/)[0];
              if (ref) references.push({ file, ref });
            }
          }
        }
      }
      if (tagName === "link" && attrs.rel?.split(/\s+/).includes("icon")) {
        favicon = true;
        if (attrs.href !== `${mount}/favicon.svg`) errors.push(`Invalid favicon in ${file}`);
      }
      if (tagName === "meta" && ["og:image", "twitter:image"].includes(attrs.property ?? attrs.name) && attrs.content) {
        references.push({ file, ref: attrs.content });
      }
      for (const child of node.childNodes ?? []) visit(child);
    }
    visit(parse(body));
    documents.set(file, ids);
    if (!errorFiles.has(file) && !favicon) errors.push(`Missing favicon in ${file}`);
  }

  inventory();
  const expected = new Set(contentRoutes.map((route) => `${route.slice(1)}index.html`));
  for (const file of [...expected, "404.html", ".nojekyll"]) {
    if (!files.has(file)) errors.push(`Missing artifact: ${file}`);
  }

  for (const file of files) {
    if (!textFile.test(file)) continue;
    const body = readFileSync(resolve(directory, file), "utf8");
    if (secretPattern.test(body)) errors.push(`Possible credential in ${file}`);
    if (file.endsWith(".html")) {
      if (!expected.has(file) && !errorFiles.has(file)) errors.push(`Unexpected content route: ${file}`);
      scanDocument(file, body);
    } else if (file.endsWith(".css")) {
      for (const match of body.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)'"\s]+))\s*\)/gi)) {
        const ref = match[1] ?? match[2] ?? match[3];
        if (!ref.startsWith("#")) references.push({ file, ref });
      }
    }
  }

  for (const { file, ref, document } of references) {
    const referenceLabel = secretPattern.test(ref) ? "[credential-like reference]" : ref.replace(/\?[^#]*/, "");
    try {
      const url = new URL(ref, `${artifactOrigin}${mount}/${file.replace(/(?:^|\/)index\.html$/, (match) => match.startsWith("/") ? "/" : "")}`);
      if (url.origin !== artifactOrigin && url.origin !== siteOrigin) continue;
      const pathname = decodeURIComponent(url.pathname);
      if (!pathname.startsWith(`${mount}/`) || pathname.split("/").some((segment) => segment === "..") || pathname.includes("\\")) {
        errors.push(`Reference outside ${mount || "/"} in ${file}: ${referenceLabel}`);
        continue;
      }
      const relative = pathname.slice(mount.length + 1);
      const target = document && !files.has(relative)
        ? `${relative && !relative.endsWith("/") ? `${relative}/` : relative}index.html`
        : relative;
      if (!files.has(target)) {
        errors.push(`Broken reference in ${file}: ${referenceLabel}`);
        continue;
      }
      resolvedReferences.add(target);
      if (document && url.hash && documents.has(target) && !documents.get(target).has(decodeURIComponent(url.hash.slice(1)))) {
        errors.push(`Missing fragment in ${file}: ${referenceLabel}`);
      }
    } catch {
      errors.push(`Invalid URL in ${file}: ${referenceLabel}`);
    }
  }

  return { errors, routeCount: expected.size, referenceCount: resolvedReferences.size };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, routeCount, referenceCount } = validateArtifact(process.argv[2] ?? "out");
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log(`Verified ${routeCount} content routes and ${referenceCount} local targets at ${basePath || "/"}.`);
  }
}
