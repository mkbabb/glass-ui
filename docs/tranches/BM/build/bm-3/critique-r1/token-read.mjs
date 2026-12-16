// token-read.mjs <chromium|webkit> <out.json>: what a script reading glass's clocks with
// getComputedStyle().getPropertyValue() is handed on each demo build, motion on and under
// Reduce Motion (the Command list's motion reads `--spring-press-duration` this way and
// parses it with parseFloat). One browser, a context per cell, all closed in `finally`.
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3";
const [ENGINE, OUT] = process.argv.slice(2);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8" };
const serve = (label) => new Promise((ok) => {
    const root = `${L}/builds/demo-${label}`;
    const server = createServer((req, res) => {
        let path = normalize(join(root, decodeURIComponent(new URL(req.url, "http://x").pathname)));
        if (!path.startsWith(root)) { res.writeHead(403); res.end(); return; }
        if (!existsSync(path) || statSync(path).isDirectory()) path = join(root, "index.html");
        res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
        res.end(readFileSync(path));
    });
    server.listen(0, "127.0.0.1", () => ok(server));
});
const servers = {};
let browser = null;
const out = { engine: ENGINE, cells: [] };
try {
    for (const label of ["base", "cure"]) servers[label] = await serve(label);
    browser = await (ENGINE === "webkit" ? webkit : chromium).launch({ headless: true });
    out.version = browser.version();
    for (const label of ["base", "cure"]) for (const reduced of [false, true]) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? "reduce" : "no-preference" });
        try {
            const p = await context.newPage();
            await p.goto(`http://127.0.0.1:${servers[label].address().port}/containers/popover`, { waitUntil: "load" });
            await p.waitForTimeout(500);
            const r = await p.evaluate(() => {
                const cs = getComputedStyle(document.documentElement);
                const names = ["--spring-press-duration", "--spring-press-settle", "--duration-fast", "--spring-bloom-exit-duration"];
                return Object.fromEntries(names.map((n) => { const v = cs.getPropertyValue(n).trim(); return [n, { text: v, parseFloat: Number.parseFloat(v) }]; }));
            });
            out.cells.push({ tree: label, reduced, ...r });
        } finally {
            await context.close().catch(() => {});
        }
    }
} finally {
    if (browser) await browser.close().catch(() => {});
    for (const s of Object.values(servers)) await new Promise((ok) => s.close(ok));
}
writeFileSync(OUT, JSON.stringify(out, null, 1));
for (const c of out.cells) console.log(c.tree, c.reduced ? "reduce" : "motion", JSON.stringify(c["--spring-press-duration"]), JSON.stringify(c["--duration-fast"]));
