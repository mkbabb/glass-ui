// node serve.mjs <dir> <port>: static server with SPA fallback; a folder with its own index.html serves it.
import { createServer } from "node:http"; import { readFile, stat } from "node:fs/promises"; import { join, extname, resolve } from "node:path";
const [dir, port] = [resolve(process.argv[2]), +process.argv[3]];
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };
createServer(async (q, s) => { let p = join(dir, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!p.startsWith(dir)) { s.writeHead(403).end(); return; }
  // A folder with a page of its own serves that page, at an address ending in a slash so its relative assets resolve.
  try { if ((await stat(p)).isDirectory()) { const own = join(p, "index.html"); await stat(own); if (!new URL(q.url, "http://x").pathname.endsWith("/")) { s.writeHead(302, { location: new URL(q.url, "http://x").pathname + "/" }).end(); return; } p = own; } } catch { if (extname(p)) { s.writeHead(404).end(); return; } p = join(dir, "index.html"); }
  s.writeHead(200, { "content-type": T[extname(p)] ?? "application/octet-stream", "cache-control": "no-store" }); s.end(await readFile(p)); }).listen(port, "127.0.0.1", () => console.log("up", port));
