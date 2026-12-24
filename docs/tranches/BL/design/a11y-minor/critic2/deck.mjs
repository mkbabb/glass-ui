// Round 1's rail on a slide, step by step: critic1's page, built to trees/out-critic-cure.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const HERE = path.dirname(new URL(import.meta.url).pathname); const pw = createRequire(HERE + "/../trees/a/package.json")("playwright"); const dir = HERE + "/../trees/out-critic-cure"; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { let p = path.join(dir, new URL(q.url, "http://x").pathname); if (p.endsWith("/")) p += "index.html"; if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); });
await new Promise((r) => srv.listen(0, "127.0.0.1", r)); const b = await pw.chromium.launch();
try { const x = await b.newContext(); try { const pg = await x.newPage(); await pg.goto(`http://127.0.0.1:${srv.address().port}/?s=deck`); await sleep(900);
  const said = () => pg.evaluate(() => [[...document.querySelectorAll("[aria-live]")].map((e) => [e.closest("[data-p=photos]") ? "photos" : "stage", e.textContent.trim()]), [...document.querySelectorAll("[data-p=photos] button")].map((d) => d.getAttribute("aria-current") ?? "-").join(""), __m.gal]);
  console.log("rest", JSON.stringify(await said())); for (const v of [1, 2, 0, 1]) { await pg.evaluate((v) => (__m.gal = v), v); await sleep(400); console.log("photo", v, JSON.stringify(await said())); }
} finally { await x.close(); } } finally { await b.close(); srv.close(); srv.closeAllConnections(); }
