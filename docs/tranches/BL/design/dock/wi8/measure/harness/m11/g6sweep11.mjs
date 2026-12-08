// g6sweep11.mjs <port> <tag> [--engine chromium|webkit] [--mode sweep|theme] [--cell w-seat|w-fourier-app] [--caps a,b]
// MEASURE-11 part H3, the second resume (RU-218, g6-overflow): G-6's press clause needs a run that fits (`data-run-fits`,
// the seats' span within the port) yet overflows its port by 1 to 8 px (fourier's phone overflow: the yielded reserves
// stop at the ring's reach), which the tenth tip's press cell no longer has (RU-139 gave its run 8 px back).
//   sweep  the cell open at 1440 by 900, fine, light; the stage's inline size (`&stagecap`, m11/dock-wi8.vue) stepped down
//          by 1 px from 40 px over the dock's own width, each read three frames and 200 ms after the step: the fit flag,
//          the port (the run's client width), the seats' span (fit7's read), the run's overflow (scroll width less client
//          width) and the dock's width. Then each cap whose read fits and overflows by 1 to 8 px is loaded fresh at that
//          cap and read again (the scenario's form), printed as the cell's widths. As fit7 finds its flip.
//   theme  fourier's theme press (s10/s1cells10.mjs's `fit` cell) at each of --caps on w-fourier-app: opened by a hover,
//          the theme seat pressed: the run's scroll offset every frame for 900 ms against its offset before (bound 0 px).
// One browser per run, a context per read, closed in finally; WebKit is 2287. Log: logs/m11-g6-<tag>.<engine>.json.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const val = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const [port, tag] = a;
const engine = val("--engine", "chromium");
const mode = val("--mode", "sweep");
const cellId = val("--cell", "w-seat");
const caps = val("--caps", "") ? val("--caps").split(",").map(Number) : [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const U = (c, x = "") => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${c}${x}`;
const out = { engine, tag, mode, cell: cellId };
const log = (s) => console.log(s);
const READ = async (id) => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r))));
    const d = document.querySelector(`[data-testid=${id}]`);
    const run = d.querySelector(".dock-layers > .dock-run.is-active") ?? d.querySelector(".dock-layers > .dock-run");
    const kids = [...run.children].filter((c) => c instanceof HTMLElement && c.offsetParent !== null && !c.hasAttribute("data-dock-leaving") && !c.classList.contains("dock-run-mark"));
    const first = Math.min(...kids.map((c) => c.offsetLeft)), last = Math.max(...kids.map((c) => c.offsetLeft + c.offsetWidth));
    return { fits: d.hasAttribute("data-run-fits"), port: run.clientWidth, span: last - first, over: run.scrollWidth - run.clientWidth, overflowX: getComputedStyle(run).overflowX, dock: +d.getBoundingClientRect().width.toFixed(2), open: d.classList.contains("expanded"), scroll: run.scrollLeft };
};
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const ctx = async () => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light" }); return [c, await c.newPage()]; };
    const openIt = async (p, sel) => {
        const b = await p.locator(sel).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {});
        await p.waitForFunction((s) => !document.querySelector(s).hasAttribute("data-morphing"), sel, { timeout: 4000 }).catch(() => {});
        await sleep(600);
    };
    const load = async (p, url, sel) => { await p.goto(url); await p.waitForSelector(sel, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(4, 890); await sleep(700); };
    const sel = `[data-testid=${cellId}]`;
    if (mode === "sweep") {
        const [c, p] = await ctx();
        const steps = [];
        try {
            await load(p, U(cellId), sel); await openIt(p, sel);
            const r0 = await p.evaluate(READ, cellId);
            const top = Math.ceil(r0.dock) + 16 + 40;
            for (let cap = top; cap >= top - 120; cap--) {
                await p.evaluate((cap) => { document.querySelector("[data-testid=wi8-stage]").style.maxInlineSize = `${cap}px`; document.querySelector("[data-testid=wi8-stage]").style.marginInline = "auto"; document.querySelector("[data-testid=wi8-stage]").style.boxSizing = "border-box"; }, cap);
                await sleep(200);
                const r = await p.evaluate(READ, cellId);
                steps.push({ cap, ...r });
                if (!r.fits && steps.filter((s) => !s.fits).length > 6) break;
            }
        } finally { await c.close(); }
        out.sweep = steps;
        const flip = steps.find((s) => !s.fits);
        log(`sweep ${cellId}: ${steps.length} steps from ${steps[0]?.cap} px; the fit flag flips at ${flip ? flip.cap : "-"} px`);
        for (const s of steps) if (s.fits && s.over > 0 || s === flip) log(`   cap ${s.cap}: fits ${s.fits}, port ${s.port}, span ${s.span}, overflow ${s.over} px (overflow-x ${s.overflowX}), dock ${s.dock}, open ${s.open}`);
        const cand = steps.filter((s) => s.fits && s.over >= 1 && s.over <= 8).map((s) => s.cap);
        out.fresh = [];
        for (const cap of cand) {
            const [c2, p2] = await ctx();
            try {
                await load(p2, U(cellId, `&stagecap=${cap}`), sel); await openIt(p2, sel);
                const r = await p2.evaluate(READ, cellId);
                out.fresh.push({ cap, ...r });
                log(`   fresh at cap ${cap}: fits ${r.fits}, port ${r.port}, span ${r.span}, overflow ${r.over} px, dock ${r.dock}, open ${r.open}`);
            } finally { await c2.close(); }
        }
        const ok = out.fresh.filter((r) => r.fits && r.over >= 1 && r.over <= 8);
        out.widths = ok.map((r) => ({ cap: r.cap, over: r.over }));
        log(`sweep ${cellId}: the widths where the run fits and overflows its port by 1 to 8 px, loaded fresh: ${ok.map((r) => `${r.cap} (${r.over} px)`).join(", ") || "none"}`);
    } else if (mode === "theme") {
        out.theme = [];
        for (const cap of caps) {
            const [c, p] = await ctx();
            try {
                await load(p, U("w-fourier-app", `&stagecap=${cap}`), "[data-testid=w-fourier-app]"); await openIt(p, "[data-testid=w-fourier-app]");
                const before = await p.evaluate(READ, "w-fourier-app");
                const FR = () => new Promise((res) => { const d = document.querySelector("[data-testid=w-fourier-app]"), rows = [], t0 = performance.now(); const tick = () => { const r = d.querySelector(".dock-run.is-active") ?? d.querySelector(".dock-run"); rows.push({ t: +(performance.now() - t0).toFixed(1), x: r ? r.scrollLeft : null, s0: r ? +(r.children[0].getBoundingClientRect().left - r.getBoundingClientRect().left).toFixed(2) : null }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
                const fP = p.evaluate(FR);
                const tb = await p.locator("[data-testid=w-fourier-app-theme]").boundingBox();
                await p.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2); await p.mouse.down(); await sleep(60); await p.mouse.up();
                const fr = await fP;
                const worst = Math.max(0, ...fr.filter((f) => f.x !== null).map((f) => Math.abs(f.x - before.scroll)));
                const seatMove = Math.max(0, ...fr.filter((f) => f.s0 !== null).map((f) => Math.abs(f.s0 - fr[0].s0)));
                const row = { cap, before, frames: fr.length, worst, seatMove: +seatMove.toFixed(2), ok: worst === 0 && seatMove <= 0.25 };
                out.theme.push(row);
                log(`theme w-fourier-app at cap ${cap}: fits ${before.fits} (port ${before.port}, span ${before.span}, overflow ${before.over} px), offset ${before.scroll} before the press; over ${fr.length} frames the offset moves ${worst} px and the first seat ${row.seatMove} px -> ${row.ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m11-g6-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
