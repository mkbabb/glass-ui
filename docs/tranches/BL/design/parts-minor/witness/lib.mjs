// One browser a run, a context a cell, everything closed in a finally.
// node <script>.mjs --build base|cure|on-lanes [--eng webkit] [--only <pattern>]
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const pw = createRequire(HERE + "/../trees/tree/package.json")("playwright");
export const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : process.argv[i + 1]; };
export const build = arg("build", "cure"), eng = arg("eng", "chromium"), only = arg("only", "");
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/json" };
export function serve(dir) { return new Promise((res) => { const s = http.createServer((q, r) => { let p = path.join(dir, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.extname(p) ? p : path.join(dir, "index.html"); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); }); s.listen(0, "127.0.0.1", () => res(s)); }); }
export const out = (k) => `${HERE}/../trees/${k}-${build}`;
/** cells: [id, { w, touch, theme, q }, async (page) => [pass, detail]] on the witness site; fn gets open(q) for more pages. */
export async function run(name, cells) {
    const s = await serve(out("w")); const W = `http://127.0.0.1:${s.address().port}`;
    const opts = eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {};
    const browser = await pw[eng].launch(opts); const rows = [];
    try {
        for (const [id, o, fn] of cells) {
            if (only && !new RegExp(only).test(id)) continue;
            const ctx = await browser.newContext({ viewport: { width: o.w ?? 1440, height: o.h ?? ((o.w ?? 1440) < 600 ? 844 : 900) }, hasTouch: !!o.touch, isMobile: !!o.touch, reducedMotion: "reduce" });
            const errs = []; let pass, d;
            const open = async (q) => {
                const page = await ctx.newPage(); page.on("pageerror", (e) => errs.push(String(e).slice(0, 160)));
                await page.goto(`${W}/?t=${o.theme ?? "light"}&${q}`, { waitUntil: "load" }); await page.waitForSelector("[data-p=state]", { state: "attached", timeout: 15000 }); await sleep(o.settle ?? 300); return page;
            };
            try { [pass, d] = await Promise.race([(async () => fn(o.q === undefined ? null : await open(o.q), open))(), sleep(60000).then(() => { throw new Error("cell timeout"); })]); }
            catch (e) { pass = false; d = { error: String(e).split("\n")[0].slice(0, 300) }; } finally { await ctx.close().catch(() => {}); }
            if (errs.length) { pass = false; d = { ...d, errs: errs.slice(0, 3) }; }
            rows.push({ id, pass, d }); console.log(`${pass ? "PASS" : "FAIL"} ${id} ${JSON.stringify(d).slice(0, 3000)}`);
        }
    } finally { await browser.close().catch(() => {}); s.close(); s.closeAllConnections?.(); }
    const f = `${HERE}/../readings/${name}-${build}-${eng}${only ? "-part" : ""}.json`;
    fs.writeFileSync(f, JSON.stringify({ at: new Date().toString(), build, eng, version: browser.version(), rows }, null, 1));
    console.log(`${rows.filter((r) => r.pass).length}/${rows.length} ${name} ${build} ${eng}`);
    process.exit(0);
}
/** 390 and 1440, mouse and finger, light and dark. */
export const matrix = (f) => [390, 1440].flatMap((w) => [false, true].flatMap((touch) => ["light", "dark"].flatMap((theme) => f({ w, touch, theme }, `${w} ${touch ? "coarse" : "fine"} ${theme}`))));
/** Every element of the library's on the page, by path, with its box. */
export const boxes = (page) => page.evaluate(() => {
    const all = [...document.querySelectorAll("#app *, body > *:not(#app) *")].filter((e) => !e.closest("[data-p=state]") && !e.closest("svg *") && getComputedStyle(e).display !== "contents");
    return all.map((e) => { const r = e.getBoundingClientRect(); const c = getComputedStyle(e); let q = e, k = ""; for (let i = 0; i < 4 && q; i++, q = q.parentElement) k = `${q.localName}${q.dataset.p ? "#" + q.dataset.p : q.dataset.slot ? "@" + q.dataset.slot : q.classList[0] ? "." + q.classList[0] : ""}>${k}`; return { k, x: r.x, y: r.y, w: r.width, h: r.height, f: parseFloat(c.fontSize), shown: r.width > 0 && c.visibility !== "hidden" }; });
});
