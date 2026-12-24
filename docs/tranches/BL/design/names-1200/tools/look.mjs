// look.mjs: the marks page (both builds) and the short Configurator at 390, one picture each, for the eye.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const S = path.resolve(path.dirname(new URL(import.meta.url).pathname), ".."); const pw = createRequire(`${S}/trees/t/package.json`)("playwright");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const b = await pw.chromium.launch();
try { for (const side of ["base", "cure"]) {
    const D = `${S}/trees/dist-${side}`; const s = http.createServer((q, r) => { let p = path.join(D, new URL(q.url, "http://x").pathname); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = `${D}/index.html`; r.writeHead(200, { "content-type": T[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); }); await new Promise((r) => s.listen(0, "127.0.0.1", r));
    try { for (const [n, q, w, h] of [["marks", "c=marks&scheme=light", 900, 1000], ["config", "c=config&h=320&stage=full&scheme=light", 390, 420]]) { const c = await b.newContext({ viewport: { width: w, height: h } }); try { const p = await c.newPage(); await p.goto(`http://127.0.0.1:${s.address().port}/?${q}`); await p.waitForTimeout(4500); await p.screenshot({ path: `${S}/readings/look/${n}-${side}.png` }); } finally { await c.close(); } } } finally { s.close(); s.closeAllConnections(); }
} } finally { await b.close(); }
