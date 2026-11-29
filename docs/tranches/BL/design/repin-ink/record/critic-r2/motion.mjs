// motion.mjs <dist> <chromium|webkit> <label> [cells] [motions] [schemes]
// The round-2 critic's motion probe: per animation frame, in the page, the effective
// opacity, transform (translate and angle), `rotate`, box and, for a two-faced chevron,
// each face's opacity, of every target in a cell, through an open and a close.
// One JSON line per cell and setting. One browser per run, one context per cell.
import { createRequire } from "node:module";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/")("@playwright/test");
const [DIST, ENGINE = "chromium", LABEL = "?", CELLS = "anim,chev,config,tooltip,scrim",
    MOTIONS = "reduce,no-preference", SCHEMES = "light,dark"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, "http://x").pathname);
    let file = join(DIST, p === "/" ? "index.html" : p), body;
    try { body = await readFile(file); } catch { file = join(DIST, "index.html"); body = await readFile(file); }
    rs.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }); rs.end(body);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// In the page: start a film of the named targets; each target is a CSS selector, read
// fresh each frame (a target that mounts later appears when it mounts).
const START = (targets) => {
    const rec = (window.__film = { t0: performance.now(), frames: [], marks: [] });
    const eff = (el) => { let o = 1; for (let n = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity); return +o.toFixed(3); };
    const nums = (m) => m.slice(m.indexOf("(") + 1, -1).split(",").map(Number);
    const angle = (m) => { if (!m || m === "none") return 0; const v = nums(m); return Math.round(Math.atan2(v[1], v[0]) * 180 / Math.PI); };
    const tr = (m) => { if (!m || m === "none") return [0, 0]; const v = nums(m); return m.startsWith("matrix3d") ? [v[12], v[13]] : [v[4], v[5]]; };
    const rot = (r) => (!r || r === "none" ? 0 : parseFloat(r));
    const tick = () => {
        const f = { t: +(performance.now() - rec.t0).toFixed(1) };
        for (const [k, sel] of Object.entries(targets)) {
            const el = document.querySelector(sel);
            if (!el) { f[k] = null; continue; }
            const cs = getComputedStyle(el), b = el.getBoundingClientRect();
            const faces = [...el.querySelectorAll(":scope > [data-face]")].map((p) => +Number(getComputedStyle(p).opacity).toFixed(3));
            const [tx, ty] = tr(cs.transform);
            f[k] = { o: eff(el), a: angle(cs.transform) + rot(cs.rotate), tx: +tx.toFixed(1), ty: +ty.toFixed(1), x: +b.x.toFixed(1), y: +b.y.toFixed(1), h: +b.height.toFixed(1), ...(faces.length ? { faces } : {}), st: el.getAttribute("data-state") };
        }
        rec.frames.push(f);
        if (!rec.stop) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
};
const mark = (page, name) => page.evaluate((n) => window.__film.marks.push([n, +(performance.now() - window.__film.t0).toFixed(1)]), name);

const CELL = {
    anim: { targets: { host: '[data-testid="host"]', slideOnly: '[data-testid="slide-only"]', spinnerOpen: '[data-testid="spinner-open"]' },
        async run(page) { await mark(page, "show"); await page.click('[data-testid="toggle"]'); await wait(700); await mark(page, "hide"); await page.click('[data-testid="toggle"]'); await wait(700); } },
    chev: { targets: { dock: '[data-testid="dock-trigger"] svg', acc: '[data-testid="disclosure"] svg', sel: '[data-testid="select-trigger"] svg' },
        async run(page) {
            for (const [name, sel] of [["dock", '[data-testid="dock-trigger"]'], ["acc", '[data-testid="disclosure"]'], ["sel", '[data-testid="select-trigger"]']]) {
                await mark(page, `${name}:open`); await page.click(sel); await wait(600);
                await mark(page, `${name}:close`);
                if (name === "acc") await page.click(sel); else await page.keyboard.press("Escape");
                await wait(600);
            }
        } },
    config: { targets: { chev: '[data-testid="layer"] svg', region: ".configurator-layer-region", body: ".configurator-layer-region > div", below: '[data-testid="below"]' },
        async run(page) { const b = page.locator('[data-testid="layer"] button').first(); await mark(page, "open"); await b.click(); await wait(700); await mark(page, "close"); await b.click(); await wait(700); } },
    tooltip: { targets: { tip: '.glass-reveal[data-reveal="tooltip"]' },
        async run(page) {
            await mark(page, "hover"); await page.hover('[data-testid="tip-trigger"]'); await wait(1100);
            await mark(page, "leave"); await page.mouse.move(5, 790); await wait(700);
            await mark(page, "focus"); await page.focus('[data-testid="tip-trigger"]'); await wait(700);
            await mark(page, "blur"); await page.focus('[data-testid="before"]'); await wait(700);
        } },
    scrim: { targets: { scrim: ".sheet-animate" },
        async run(page) { await mark(page, "open"); await page.click('[data-testid="dialog-trigger"]'); await wait(700); await mark(page, "close"); await page.keyboard.press("Escape"); await wait(700); } },
};

const browser = await pw[ENGINE].launch();
try {
    for (const cell of CELLS.split(","))
        for (const motion of MOTIONS.split(","))
            for (const scheme of SCHEMES.split(",")) {
                const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: scheme, reducedMotion: motion });
                try {
                    const page = await ctx.newPage(), errors = [];
                    page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
                    await page.goto(`${BASE}/?${new URLSearchParams({ critic: "1", s: cell, scheme })}`, { waitUntil: "load" });
                    await page.waitForFunction(() => window.__crReady === true, null, { timeout: 30_000 });
                    await wait(400);
                    await page.evaluate(START, CELL[cell].targets);
                    await wait(150);
                    await CELL[cell].run(page);
                    const film = await page.evaluate(() => { window.__film.stop = true; return window.__film; });
                    console.log(JSON.stringify({ label: LABEL, engine: ENGINE, cell, motion, scheme, marks: film.marks, frames: film.frames, errors }));
                } catch (e) {
                    console.log(JSON.stringify({ label: LABEL, engine: ENGINE, cell, motion, scheme, error: String(e).slice(0, 240) }));
                } finally { await ctx.close(); }
            }
} finally { await browser.close(); server.close(); }
