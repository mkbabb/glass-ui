// probe.mjs <chromium|webkit> <out.json>: the critic's cross-lane cells on the menus lane's witness page,
// built over the base (trees/critic-r1/w-dist-base) and the head (w-dist-head), served by a route on a
// fake host, so no server runs. One browser per run; a fresh context per cell; each page, context and
// the browser closed in finally.
//   sheet  a phone Select (390 x 844, 40 options) opened by a mouse click on its trigger at top 120 (the
//          sheet rises under it) and at top 600 (the seated card), then closed by Escape: per frame, the
//          list's effective opacity (its own times its ancestors') and its box top. Light and dark, with
//          Reduce Motion and without.
//   press  the Button that opens a DropdownMenu on its press (desk): its drawn scale per frame through a
//          400 ms hold and 300 ms after the release, with Reduce Motion and without, light and dark.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/critic-r1";
const [engine = "chromium", outPath] = process.argv.slice(2);
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TREES = ["base", "head"];

async function ctxFor(browser, tree, opts) {
    const ctx = await browser.newContext(opts);
    await ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/w\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(T, `w-dist-${tree}`, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
    return ctx;
}
async function load(page, tree, qs) {
    await page.goto(`http://${tree}.test/w/?${qs}`, { timeout: 20000 });
    await page.waitForFunction(() => window.__ready === true || window.__error, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error);
    if (err) throw new Error(err);
}
// Start a per-frame recorder in the page; read() returns the frames.
const REC = `
window.__rec = (sel, kind) => {
    const frames = [];
    let on = true;
    const t0 = performance.now();
    const eff = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
    const tick = () => {
        if (!on) return;
        const el = document.querySelector(sel);
        if (kind === "sheet") {
            if (el) { const r = el.getBoundingClientRect(); frames.push({ t: +(performance.now() - t0).toFixed(1), op: +eff(el).toFixed(3), top: +r.top.toFixed(1), h: +r.height.toFixed(1) }); }
            else frames.push({ t: +(performance.now() - t0).toFixed(1), op: 0, top: null, h: null });
        } else {
            const cs = getComputedStyle(el);
            frames.push({ t: +(performance.now() - t0).toFixed(1), scale: cs.scale, w: +el.getBoundingClientRect().width.toFixed(2) });
        }
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    return { stop: () => { on = false; return frames; } };
};`;
function sheetStats(fr) {
    const vis = fr.filter((f) => f.op > 0.02);
    let maxStep = 0, maxMove = 0;
    for (let i = 1; i < fr.length; i++) {
        maxStep = Math.max(maxStep, Math.abs(fr[i].op - fr[i - 1].op));
        if (fr[i].op > 0.05 && fr[i - 1].op > 0.05 && fr[i].top !== null && fr[i - 1].top !== null) maxMove = Math.max(maxMove, Math.abs(fr[i].top - fr[i - 1].top));
    }
    const first = vis[0], last = fr[fr.length - 1];
    return {
        frames: fr.length,
        firstVisible: first ? { t: first.t, op: first.op, top: first.top } : null,
        maxOpacityStep: +maxStep.toFixed(3),
        maxVisibleMovePx: +maxMove.toFixed(1),
        travelPx: first && last.top !== null && first.top !== null ? +(last.top - first.top).toFixed(1) : null,
        tFull: fr.find((f) => f.op >= 0.99)?.t ?? null,
        tGone: (() => { const i = fr.findIndex((f, k) => k > 0 && f.op <= 0.02 && fr.slice(k).every((g) => g.op <= 0.02)); return i >= 0 ? fr[i].t : null; })(),
        end: { op: last.op, top: last.top, h: last.h },
    };
}

const out = { engine, version: null, started: new Date().toISOString(), cells: {} };
const browser = await pw[engine].launch({ headless: true });
try {
    out.version = browser.version();
    for (const tree of TREES) {
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["reduce", "no-preference"]) {
                for (const top of [120, 600]) {
                    const key = `sheet|${tree}|${scheme}|${motion}|${top}`;
                    const ctx = await ctxFor(browser, tree, { viewport: { width: 390, height: 844 }, reducedMotion: motion, colorScheme: scheme });
                    const page = await ctx.newPage();
                    try {
                        await page.addInitScript(REC);
                        await load(page, tree, `c=selx&n=40&top=${top}${scheme === "dark" ? "&scheme=dark" : ""}`);
                        await sleep(300);
                        const box = await page.locator("[data-t]").boundingBox();
                        await page.evaluate(() => { window.__r = window.__rec('[data-slot="select-content"]', "sheet"); });
                        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
                        await sleep(900);
                        const open = await page.evaluate(() => window.__r.stop());
                        const trig = await page.evaluate(() => { const r = document.querySelector("[data-t]").getBoundingClientRect(); return [+r.top.toFixed(1), +r.bottom.toFixed(1)]; });
                        await page.evaluate(() => { window.__r = window.__rec('[data-slot="select-content"]', "sheet"); });
                        await page.keyboard.press("Escape");
                        await sleep(700);
                        const close = await page.evaluate(() => window.__r.stop());
                        out.cells[key] = { trigger: trig, open: sheetStats(open), close: sheetStats(close) };
                    } catch (e) {
                        out.cells[key] = { error: String(e).slice(0, 300) };
                    } finally {
                        await page.close().catch(() => {});
                        await ctx.close().catch(() => {});
                    }
                    console.log(key, JSON.stringify(out.cells[key]).slice(0, 260));
                }
                const key = `press|${tree}|${scheme}|${motion}`;
                const ctx = await ctxFor(browser, tree, { viewport: { width: 1440, height: 900 }, reducedMotion: motion, colorScheme: scheme });
                const page = await ctx.newPage();
                try {
                    await page.addInitScript(REC);
                    await load(page, tree, `c=press${scheme === "dark" ? "&scheme=dark" : ""}`);
                    await sleep(300);
                    const box = await page.locator("[data-menu-btn]").boundingBox();
                    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
                    await sleep(100);
                    await page.evaluate(() => { window.__r = window.__rec("[data-menu-btn]", "press"); });
                    await page.mouse.down();
                    await sleep(400);
                    const held = await page.evaluate(() => window.__r.stop());
                    const menuOpen = await page.evaluate(() => !!document.querySelector('[role="menu"]'));
                    await page.evaluate(() => { window.__r = window.__rec("[data-menu-btn]", "press"); });
                    await page.mouse.up();
                    await sleep(300);
                    const after = await page.evaluate(() => window.__r.stop());
                    const sc = (f) => (f.scale === "none" ? 1 : +String(f.scale).split(" ")[0]);
                    const ws = held.map((f) => f.w);
                    out.cells[key] = {
                        menuOpen,
                        heldMinScale: Math.min(...held.map(sc)),
                        heldEndScale: sc(held[held.length - 1]),
                        heldScales: [...new Set(held.map((f) => f.scale))].slice(0, 6),
                        heldWidth: [Math.min(...ws), Math.max(...ws)],
                        afterEndScale: sc(after[after.length - 1]),
                        afterMaxStep: Math.max(0, ...after.slice(1).map((f, i) => Math.abs(sc(f) - sc(after[i])))),
                    };
                } catch (e) {
                    out.cells[key] = { error: String(e).slice(0, 300) };
                } finally {
                    await page.close().catch(() => {});
                    await ctx.close().catch(() => {});
                }
                console.log(key, JSON.stringify(out.cells[key]).slice(0, 260));
            }
        }
    }
} finally {
    await browser.close();
    out.finished = new Date().toISOString();
    if (outPath) writeFileSync(outPath, JSON.stringify(out, null, 1));
}
