// One browser a run, a context a cell, everything closed in a finally.
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const HERE = path.dirname(new URL(import.meta.url).pathname);
const require = createRequire(HERE + "/../trees/a/package.json");
const pw = require("playwright");
export const arg = (n, d) => { const i = process.argv.indexOf("--" + n); return i < 0 ? d : process.argv[i + 1]; };
export const build = arg("build", "cure"), eng = arg("eng", "chromium"), only = arg("only", ""), theme = arg("t", "light"), width = +arg("w", "1440");
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const AXE = `${process.env.HOME}/Programming/hassio-config/frontend/node_modules/axe-core/axe.min.js`;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/json" };
const crExe = (v) => { const d = `${process.env.HOME}/Library/Caches/ms-playwright/chromium_headless_shell-${v}`; return `${d}/${fs.readdirSync(d).find((x) => x.startsWith("chrome"))}/chrome-headless-shell`; };
function serve(dir) { return new Promise((res) => { const s = http.createServer((q, r) => { let p = path.join(dir, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.extname(p) ? p : path.join(dir, "index.html"); if (!fs.existsSync(p)) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": TYPES[path.extname(p)] ?? "application/octet-stream" }); fs.createReadStream(p).pipe(r); }); s.listen(0, "127.0.0.1", () => res(s)); }); }
export async function run(name, cells) {
    const OUT = `${HERE}/../trees/out-${build}`; const sw = await serve(OUT + "/w"), sd = await serve(OUT + "/demo");
    const W = `http://127.0.0.1:${sw.address().port}`, D = `http://127.0.0.1:${sd.address().port}`;
    const opts = eng === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : process.env.CR ? { executablePath: crExe(process.env.CR) } : {};
    const browser = await pw[eng].launch(opts); const rows = [];
    try {
        for (const [id, o, fn] of cells) {
            if (only && !new RegExp(only).test(id)) continue; if (o.eng && o.eng !== eng) continue;
            const w = o.w ?? width; const phone = o.phone ?? w < 600;
            const ctx = await browser.newContext({ viewport: { width: w, height: phone ? 844 : 900 }, hasTouch: !!o.touch, isMobile: !!o.touch, colorScheme: theme, reducedMotion: process.env.RM ? "reduce" : "no-preference" });
            const page = await ctx.newPage(); const errs = []; page.on("pageerror", (e) => errs.push(String(e).slice(0, 160)));
            if (o.init) await page.addInitScript(o.init); let pass, d;
            try {
                await page.addInitScript((t) => { try { localStorage.setItem("vueuse-color-scheme", t); } catch {} }, theme);
                const url = o.s ? `${W}/?t=${theme}&${o.s}` : D + (o.demo ?? "/");
                await page.goto(url, { waitUntil: "load" }); await page.waitForSelector(o.s ? "main > *:nth-child(2)" : "main h1", { timeout: 15000, state: "attached" }); await sleep(o.settle ?? 700);
                [pass, d] = await Promise.race([fn(page, { ctx, D, W }), sleep(o.max ?? 60000).then(() => { throw new Error("cell timeout"); })]);
            } catch (e) { pass = false; d = { error: String(e).split("\n")[0].slice(0, 300) }; } finally { await ctx.close().catch(() => {}); }
            if (errs.length) d = { ...d, errs: errs.slice(0, 3) };
            rows.push({ id, pass, d }); console.log(`${pass ? "PASS" : "FAIL"} ${id} ${JSON.stringify(d)}`);
        }
    } finally { await browser.close().catch(() => {}); sw.close(); sd.close(); sw.closeAllConnections?.(); sd.closeAllConnections?.(); }
    const f = `${HERE}/../critic4/${name}-${build}-${eng}-${theme}-${width}${process.env.RM ? "-rm" : ""}${only ? "-part" : ""}.json`;
    fs.writeFileSync(f, JSON.stringify({ at: new Date().toString(), build, eng, theme, width, version: browser.version(), rows }, null, 1));
    console.log(`${rows.filter((r) => r.pass).length}/${rows.length} ${name} ${build} ${eng} ${theme} ${width}`);
    process.exit(0); // a cell's time limit is a timer that would hold the run open
}
