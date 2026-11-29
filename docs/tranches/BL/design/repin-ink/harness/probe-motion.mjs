// probe-motion.mjs <dist-demo-dir> <chromium|webkit> <label> [cells] [motions] [schemes]
// Per-frame readings, sampled in the page on every animation frame, of what moves when a
// cell's control is pressed and pressed again: the tw-animate boxes (opacity, transform,
// box), the chevrons (the glyph's rotation, each face's opacity), a Configurator layer
// (the region's height, the body's opacity), a tooltip on hover and on focus (its
// painted opacity from its first frame), a Dialog's scrim. One browser per run, one
// context per cell, each closed in a finally. Prints one JSON line a cell. TIP_DELAY sets
// the tooltip provider's delay (the `delayed-open` path). Serves the dist in-process on
// 127.0.0.1, closed in the finally with the browser.
import { createRequire } from "node:module";
import http from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/");
const pw = req("@playwright/test");
const [DIST, ENGINE = "chromium", LABEL = "?", CELLS = "anim,chev,config,tooltip,scrim", MOTIONS = "reduce,no-preference", SCHEMES = "light,dark"] = process.argv.slice(2);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json" };
const server = http.createServer(async (rq, rs) => {
    const p = decodeURIComponent(new URL(rq.url, "http://x").pathname);
    let file = join(DIST, p === "/" ? "index.html" : p);
    let body;
    try { body = await readFile(file); } catch { file = join(DIST, "index.html"); body = await readFile(file); }
    rs.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    rs.end(body);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}`;

// The sampler: one rAF loop; `targets` names what to read each frame.
function sampler(targets) {
    const opacityChain = (el) => { let o = 1; for (let n = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity); return o; };
    const read = {
        box: (el) => { const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); const m = /matrix\(([^,]+), ([^,]+)/.exec(cs.transform); return { op: +Number(cs.opacity).toFixed(3), tf: cs.transform, tr: cs.translate, sc: cs.scale, ro: cs.rotate, ang: m ? +(Math.atan2(+m[2], +m[1]) * 180 / Math.PI).toFixed(1) : 0, x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; },
        chev: (el) => { const cs = getComputedStyle(el); const f = [...el.querySelectorAll("[data-face]")].map((p) => +Number(getComputedStyle(p).opacity).toFixed(3)); return { ro: cs.rotate, tf: cs.transform, faces: f, op: +opacityChain(el).toFixed(3) }; },
        region: (el) => { const r = el.getBoundingClientRect(); const body = el.firstElementChild; return { h: +r.height.toFixed(1), op: +Number(getComputedStyle(body).opacity).toFixed(3), rows: getComputedStyle(el).gridTemplateRows }; },
        surface: (el) => { const r = el.getBoundingClientRect(); return { op: +opacityChain(el).toFixed(3), state: el.getAttribute("data-state"), x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1) }; },
    };
    window.__frames = [];
    const t0 = performance.now();
    const tick = () => {
        const f = { t: +(performance.now() - t0).toFixed(1) };
        for (const [name, kind, sel] of targets) {
            const el = document.querySelector(sel);
            f[name] = el ? read[kind](el) : null;
        }
        window.__frames.push(f);
        if (!window.__stop) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    window.__mark = (m) => window.__frames.push({ t: +(performance.now() - t0).toFixed(1), mark: m });
}

const CELL = {
    anim: {
        targets: [["host", "box", '[data-testid="host"]'], ["slide", "box", '[data-testid="slide"]'], ["zoom", "box", '[data-testid="zoom"]'], ["spin", "box", '[data-testid="spin"]'], ["state", "box", '[data-testid="state"]'], ["spinner", "box", '[data-testid="spinner"]']],
        steps: [["show", async (p) => p.locator('[data-testid="toggle"]').click()], ["hide", async (p) => p.locator('[data-testid="toggle"]').click()]],
    },
    chev: {
        targets: [["dock", "chev", '[data-testid="dock-trigger"] svg'], ["disclosure", "chev", '[data-testid="disclosure"] svg'], ["select", "chev", '[data-testid="select-trigger"] svg']],
        steps: [
            ["dock-open", async (p) => p.locator('[data-testid="dock-trigger"]').click()],
            ["dock-close", async (p) => p.keyboard.press("Escape")],
            ["disclosure-open", async (p) => p.locator('[data-testid="disclosure"]').click()],
            ["disclosure-close", async (p) => p.locator('[data-testid="disclosure"]').click()],
            ["select-open", async (p) => p.locator('[data-testid="select-trigger"]').click()],
            ["select-close", async (p) => p.keyboard.press("Escape")],
        ],
    },
    config: {
        targets: [["region", "region", '[data-slot="configurator-layer"] [role="region"]'], ["chevron", "chev", '[data-slot="configurator-layer-trigger"] svg'], ["below", "box", '[data-testid="below"]']],
        steps: [["open", async (p) => p.locator('[data-slot="configurator-layer-trigger"]').click()], ["close", async (p) => p.locator('[data-slot="configurator-layer-trigger"]').click()]],
    },
    tooltip: {
        targets: [["tip", "surface", '[data-slot="tooltip-content"]']],
        steps: [
            ["hover", async (p) => p.locator('[data-testid="tip-trigger"]').hover()],
            ["unhover", async (p) => p.mouse.move(5, 700)],
            ["focus", async (p) => p.locator('[data-testid="tip-trigger"]').focus()],
            ["blur", async (p) => p.locator('[data-testid="before"]').focus()],
            ["dock-hover", async (p) => p.locator('[data-testid="dock-tip-trigger"]').hover()],
            ["dock-unhover", async (p) => p.mouse.move(5, 700)],
        ],
    },
    scrim: {
        targets: [["scrim", "surface", ".z-overlay.bg-overlay-scrim"], ["plate", "surface", '[role="dialog"]']],
        steps: [["open", async (p) => p.locator('[data-testid="dialog-trigger"]').click()], ["close", async (p) => p.keyboard.press("Escape")]],
    },
};

const browser = await pw[ENGINE].launch();
try {
    for (const scheme of SCHEMES.split(","))
        for (const motion of MOTIONS.split(","))
            for (const cell of CELLS.split(",")) {
                const spec = CELL[cell];
                const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: scheme, reducedMotion: motion });
                try {
                    const page = await ctx.newPage();
                    const errors = [];
                    page.on("pageerror", (e) => errors.push(String(e)));
                    const extra = cell === "tooltip" && process.env.TIP_DELAY ? { delay: process.env.TIP_DELAY } : {};
                    await page.goto(`${BASE}/?${new URLSearchParams({ ink: "1", s: cell, scheme, ...extra })}`, { waitUntil: "load" });
                    await page.waitForFunction(() => window.__inkReady === true, null, { timeout: 30_000 });
                    await page.mouse.move(5, 700);
                    await wait(400);
                    await page.evaluate(sampler, spec.targets);
                    await wait(150);
                    for (const [mark, act] of spec.steps) {
                        await page.evaluate((m) => window.__mark(m), mark);
                        await act(page);
                        await wait(cell === "tooltip" && process.env.TIP_DELAY ? 700 + Number(process.env.TIP_DELAY) : 700);
                    }
                    const frames = await page.evaluate(() => { window.__stop = true; return window.__frames; });
                    console.log(JSON.stringify({ label: LABEL, engine: ENGINE, scheme, motion, cell, errors, frames }));
                } finally {
                    await ctx.close();
                }
            }
} finally {
    await browser.close();
    server.close();
}
