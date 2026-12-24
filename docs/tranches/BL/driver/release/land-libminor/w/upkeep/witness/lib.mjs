// One browser a run, a context a cell, everything closed in a finally.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const HERE = path.dirname(new URL(import.meta.url).pathname);
export const require = createRequire(HERE + "/../trees/t/package.json");
const pw = require("playwright");
export const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : process.argv[i + 1]; };
export const build = arg("build", "cure"), eng = arg("eng", "chromium"), only = arg("only", "");
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
export function serve(dir) { return new Promise((res) => { const s = http.createServer((q, r) => { let p = path.join(dir, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.extname(p) ? p : path.join(dir, "index.html"); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); }); s.listen(0, "127.0.0.1", () => res(s)); }); }
export async function launch() { return pw[eng].launch(eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}); }
/** cells: [id, {s, t, w, ctx, q}, async (page) => [pass, detail]] */
export async function run(name, cells) {
    const s = await serve(`${HERE}/../trees/out-${build}/w`); const W = `http://127.0.0.1:${s.address().port}`;
    const browser = await launch(); const rows = [];
    try {
        for (const [id, o, fn] of cells) {
            if (only && !new RegExp(only).test(id)) continue; if (o.eng && o.eng !== eng) continue;
            const ctx = await browser.newContext({ viewport: { width: o.w ?? 1440, height: (o.w ?? 1440) < 600 ? 844 : 1400 }, colorScheme: o.t ?? "light", reducedMotion: "no-preference", ...o.ctx });
            const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e).slice(0, 160))); let pass, d;
            try { await page.goto(`${W}/?t=${o.t ?? "light"}&s=${o.s}${o.q ?? ""}`, { waitUntil: "load" }); await sleep(o.settle ?? 700); [pass, d] = await fn(page, ctx); }
            catch (e) { pass = false; d = { error: String(e).split("\n")[0].slice(0, 300) }; } finally { await ctx.close().catch(() => {}); }
            if (errs.length) d = { ...d, errs: errs.slice(0, 3) };
            rows.push({ id, pass, d }); console.log(`${pass ? "PASS" : "FAIL"} ${id} ${JSON.stringify(d)}`);
        }
    } finally { await browser.close().catch(() => {}); s.close(); s.closeAllConnections?.(); }
    fs.writeFileSync(`${HERE}/../readings/${name}-${build}-${eng}${only ? "-part" : ""}.json`, JSON.stringify({ at: new Date().toString(), build, eng, version: browser.version(), rows }, null, 1));
    console.log(`${rows.filter((r) => r.pass).length}/${rows.length} ${name} ${build} ${eng}`);
    process.exit(rows.every((r) => r.pass) ? 0 : 1);
}
