import { createReadStream, realpathSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { basePath } from "../site.config.mjs";

const root = realpathSync(process.argv[2] ?? "out");
const port = Number(process.env.PORT ?? 4173);
const contentTypes = {
  ".html": "text/html; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".xml": "application/xml; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp",
  ".pdf": "application/pdf", ".woff2": "font/woff2", ".json": "application/json", ".ico": "image/x-icon",
};

function send(request, response, file, status) {
  response.writeHead(status, {
    "Content-Type": contentTypes[extname(file)] ?? "application/octet-stream",
    "Cache-Control": "no-store",
  });
  if (request.method === "HEAD") response.end();
  else createReadStream(file).pipe(response);
}

createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  const url = new URL(request.url, "http://localhost");
  const notFound = () => send(request, response, join(root, "404.html"), 404);
  if (!url.pathname.startsWith(`${basePath}/`)) return notFound();
  try {
    const relative = decodeURIComponent(url.pathname.slice(basePath.length + 1));
    const path = resolve(root, relative);
    if (path !== root && !path.startsWith(`${root}${sep}`)) return notFound();
    if (relative.split("/").some((part) => part.startsWith("."))) return notFound();
    const target = statSync(path).isDirectory() ? join(path, "index.html") : path;
    const file = realpathSync(target);
    if (!file.startsWith(`${root}${sep}`) || !statSync(file).isFile()) return notFound();
    if (target !== path && !url.pathname.endsWith("/")) {
      response.writeHead(308, { Location: `${url.pathname}/${url.search}` }).end();
      return;
    }
    send(request, response, file, 200);
  } catch {
    notFound();
  }
}).listen(port, "127.0.0.1", () => console.log(`Serving ${basePath || "/"} on http://127.0.0.1:${port}`));
