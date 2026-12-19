// dip.mjs <chromium|webkit> [--gaps 120,180,240,320] [--dist <name>]: round 2's witness for the
// dip's moving, the round 1 critic's critic-dip.mjs but for its paths. Two presses one after the other on
// the rows harness's hero (trees/dist-rows-head), each gap after the first press, under Reduce
// Motion and with motion allowed, light and dark, at 1440 (Next twice) and 390 (the second dot,
// then the third). Every frame is read for the active slide and its slot's `moving`. The slide
// the second press asks for must start (`active && !moving`) once, at rest, as rows-fix.mjs's
// dipmoving asks of one press. One browser, a context per cell, all closed in `finally`.
import { createServer } from "node:http";
import { createReadStream, existsSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const E = process.argv[2];
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const GAPS = arg("gaps", "120,180,240,320").split(",").map(Number);
const DIST = join(L, "trees", arg("dist", "dist-rows-head"));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp" };
const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = join(DIST, path);
    if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = join(DIST, "index.html");
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const STRIP = "[data-testid=hero-carousel] [data-slot=carousel-content]";
const out = [];
let browser;
try {
    browser = await pw[E].launch({ headless: true });
    for (const scheme of ["light", "dark"]) for (const w of [1440, 390]) for (const reduce of arg("motions", "reduce,motion").split(",").map((m) => m === "reduce")) for (const gap of GAPS) {
        const context = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, colorScheme: scheme, reducedMotion: reduce ? "reduce" : "no-preference", hasTouch: true, ...(w === 390 && E === "chromium" ? { isMobile: true } : {}) });
        try {
            const page = await context.newPage();
            await page.goto(`${BASE}/?c=carousel-hero&content=none&scheme=${scheme}`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__animReady === true, null, { timeout: 30000 });
            await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: "center", behavior: "instant" }), STRIP);
            await page.waitForTimeout(600);
            const r = await page.evaluate(async ([s, w, gap]) => {
                const strip = document.querySelector(s), kids = [...strip.children];
                const press = (n) => (w > 900 ? document.querySelector("[data-testid=hero-next]") : document.querySelectorAll("[data-testid=hero-dock] .pager-dot")[n]).click();
                const rows = [];
                const t0 = performance.now();
                // Every write of the third slide's state or its slot's `moving`, as a watcher in
                // the slide would see it.
                const third = kids[2], runs = [];
                const run = () => third.getAttribute("data-state") === "active" && third.querySelector("[data-moving]")?.getAttribute("data-moving") === "false";
                let was = run();
                const seen = () => { const is = run(); if (is !== was) { runs.push([+(performance.now() - t0).toFixed(0), is ? "start" : "stop", Math.round(strip.scrollLeft)]); was = is; } };
                new MutationObserver(seen).observe(third, { attributes: true, subtree: true });
                const at = [];
                press(1); at.push(0);
                setTimeout(() => { press(2); at.push(+(performance.now() - t0).toFixed(0)); }, gap);
                await new Promise((done) => {
                    const tick = () => {
                        const act = kids.findIndex((k) => k.getAttribute("data-state") === "active");
                        rows.push({ t: +(performance.now() - t0).toFixed(0), x: Math.round(strip.scrollLeft), act, mv: kids[act]?.querySelector("[data-moving]")?.getAttribute("data-moving") ?? null, o: +(+getComputedStyle(strip).opacity).toFixed(2) });
                        performance.now() - t0 < 2200 ? requestAnimationFrame(tick) : done();
                    };
                    requestAnimationFrame(tick);
                });
                return { rows, at, runs };
            }, [STRIP, w, gap]);
            const on = (x) => x.act === 2 && x.mv === "false";
            const spans = [];
            for (let i = 0; i < r.rows.length; i++) if (on(r.rows[i])) { if (i && on(r.rows[i - 1])) spans.at(-1)[1] = r.rows[i].t; else spans.push([r.rows[i].t, r.rows[i].t]); }
            const last = r.rows.at(-1);
            const restX = last.x;
            const early = r.rows.filter((x) => on(x) && Math.abs(x.x - restX) > 1).length;
            const started = r.runs.filter((x) => x[1] === "start").length;
            const cell = { engine: E, scheme, w, reduce, gap, pressed: r.at, starts: spans.length, spans, rest: { act: last.act, mv: last.mv }, early, runs: r.runs, holds: early === 0 && started === 1 && on(last), trace: r.rows.filter((x) => x.t < 700).map((x) => `${x.t}:${x.x}:${x.act}:${x.mv === "true" ? "m" : "-"}:${x.o}`).join(" ") };
            out.push(cell);
            console.log(`${cell.holds ? "GREEN" : "RED  "} ${E} ${scheme} ${w} ${reduce ? "reduce" : "motion"} gap=${gap} framesRunningBeforeSeat=${early} runs=${JSON.stringify(r.runs)}`);
        } finally { await context.close(); }
    }
} finally {
    if (browser) await browser.close();
    server.close();
}
writeFileSync(`${L}/readings/r2/dip-${arg("dist", "dist-rows-head")}-${E}.json`, JSON.stringify(out, null, 1));
