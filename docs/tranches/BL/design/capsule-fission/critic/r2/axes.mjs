// axes.mjs (critic round 2: trees/k1, TREES from the environment, the bud's floor from the folded
// plate's rest corner, half its cross extent on a pill, never from the first bud) <chromium|webkit> <out.json>: the vertical, right-to-left and overflowing cells, light, 1440,
// fine, full motion, on rc.5 (base) and the cure: the folded room against the twin, the
// capsule's seats folded, and the expand and the fold read per frame against the scalar's
// law (the pair's silhouette, the bud and the gap along the dock's axis). One browser,
// a context per cell and tree, each closed in a finally.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission/trees/k1";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const READ = () => {
    const d = document.querySelector('[data-testid="dock"]');
    const v = d.classList.contains("vertical");
    const rtl = getComputedStyle(d).direction === "rtl";
    const plate = d.querySelector(":scope > .dock-plate:not([data-copy])");
    const cp = d.querySelector(".dock-capsule-plate:not([data-copy])");
    const seat = d.querySelector('.dock-capsule:not([data-copy]) [data-testid="theme"]');
    // Along the axis, from the leading edge: [lead, trail] in a frame where the trailing
    // side runs positive.
    const span = (el) => {
        const b = el.getBoundingClientRect();
        if (v) return [b.top, b.bottom];
        return rtl ? [-b.right, -b.left] : [b.left, b.right];
    };
    const mt = Number.parseFloat(getComputedStyle(d).getPropertyValue("--dock-morph-t"));
    const morphing = d.hasAttribute("data-morphing");
    const folding = d.classList.contains("collapsed");
    const shown = cp.checkVisibility({ visibilityProperty: true, opacityProperty: true });
    // The run's painted trailing end: its box less its clip's trailing inset (a run clip
    // of -100vmax reaches past it).
    const run = d.querySelector(".dock-run");
    const insets = (getComputedStyle(run).clipPath.match(/inset\(([^)]*)\)/)?.[1] ?? "").split(/\s+/).map((x) => (x.endsWith("px") ? Number.parseFloat(x) : 0));
    const trailInset = v ? (insets[2] ?? insets[0] ?? 0) : rtl ? (insets[3] ?? insets[1] ?? 0) : (insets[1] ?? insets[0] ?? 0);
    const runSpan = span(run);
    return {
        runEnd: runSpan[1] - Math.max(0, trailInset),
        runBoxEnd: runSpan[1],
        runClip: getComputedStyle(run).clipPath,
        posture: morphing ? "m" : folding ? "c" : "e",
        T: morphing ? (folding ? 1 - mt : mt) : folding ? 0 : 1,
        main: span(plate),
        cap: shown ? span(cp) : null,
        seatShown: seat.checkVisibility({ visibilityProperty: true, opacityProperty: true }),
        seatInert: !!seat.closest("[inert]"),
        cross: v ? plate.getBoundingClientRect().width : plate.getBoundingClientRect().height,
        size: v ? d.getBoundingClientRect().height : d.getBoundingClientRect().width,
        twin: v ? document.querySelector('[data-testid="twin"]').getBoundingClientRect().height : document.querySelector('[data-testid="twin"]').getBoundingClientRect().width,
    };
};

async function sample(page, action, ms) {
    await page.evaluate((src) => {
        const read = new Function(`return (${src})()`);
        window.__frames = [];
        window.__sampling = true;
        const tick = () => {
            window.__frames.push(read());
            if (window.__sampling) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, READ.toString());
    await sleep(50);
    await action();
    await sleep(ms);
    return page.evaluate(() => {
        window.__sampling = false;
        return window.__frames;
    });
}

// The law: the silhouette's two ends linear in T between the folded and the open rest,
// the bud r + (K - r) T, the gap G part. Max residual over the morph's frames.
function law(frames, folded, open, r0) {
    const K = open.cap[1] - open.cap[0];
    const G = open.cap[0] - open.main[1];
    const e = { lead: 0, trail: 0, bud: 0, gap: 0 };
    for (const f of frames.filter((f) => f.posture === "m")) {
        const T = f.T;
        const trail = f.cap ? Math.max(f.cap[1], f.main[1]) : f.main[1];
        const part = Math.min(1, Math.max(0, 1 - (1 - T) / 0.55));
        const got = {
            lead: f.main[0] - (folded.main[0] + (open.main[0] - folded.main[0]) * T),
            trail: trail - (folded.main[1] + (open.cap[1] - folded.main[1]) * T),
            bud: f.cap ? f.cap[1] - f.cap[0] - (r0 + (K - r0) * T) : 0,
            gap: f.cap ? f.cap[0] - f.main[1] - G * part : 0,
        };
        for (const k in got) if (Math.abs(got[k]) > Math.abs(e[k])) e[k] = +got[k].toFixed(2);
        // The run painting past the dock's own plate (into the gap or on the capsule).
        if (f.cap) e.runPast = Math.max(e.runPast ?? -Infinity, +(f.runEnd - f.main[1]).toFixed(2));
        // The same without the clip: how far past the plate the run's box reaches.
        if (f.cap) e.runBoxPast = Math.max(e.runBoxPast ?? -Infinity, +(f.runBoxEnd - f.main[1]).toFixed(2));
    }
    return e;
}

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const cell of (process.env.CELLS ?? "vert,rtl,ovf").split(",")) {
        for (const tree of (process.env.TREES ?? "base,c2top").split(",")) {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
            const r = { cell, tree };
            try {
                await ctx.route("http://page.local/**", async (route) => {
                    const u = new URL(route.request().url());
                    let p = u.pathname.replace(/^\/page\//, "");
                    if (!p || p.endsWith("/")) p += "index.html";
                    const f = join(TREE, `cpage-dist-${tree}`, p);
                    if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
                    return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
                });
                const page = await ctx.newPage();
                await page.goto(`http://page.local/page/?cell=${cell}`);
                await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
                await sleep(900);
                r.folded = await page.evaluate(READ);
                const ex = await sample(page, () => page.evaluate(() => window.__dock.expand()), 1100);
                r.open = await page.evaluate(READ);
                const fo = await sample(page, () => page.evaluate(() => window.__dock.collapse()), 1100);
                r.refolded = await page.evaluate(READ);
                const firstShown = ex.find((f) => f.posture === "m" && f.cap);
                const r0 = Math.min(r.folded.cross / 2, r.open.cap ? r.open.cap[1] - r.open.cap[0] : 0);
                r.r0 = +r0.toFixed(2);
                r.firstBud = firstShown ? +(firstShown.cap[1] - firstShown.cap[0]).toFixed(2) : null;
                r.expandLaw = law(ex, r.folded, r.open, r0);
                r.foldLaw = law(fo, r.folded, r.open, r0);
                r.errors = await page.evaluate(() => window.__errors);
            } catch (e) {
                r.error = String(e).slice(0, 300);
            } finally {
                await ctx.close();
            }
            results.push(r);
            console.log(`${engine} ${cell} ${tree}: room ${(r.folded?.size - r.folded?.twin).toFixed(2)} seat ${r.folded?.seatShown}/${r.folded?.seatInert} firstBud ${r.firstBud} r0 ${r.r0} expand ${JSON.stringify(r.expandLaw)} fold ${JSON.stringify(r.foldLaw)}${r.error ? ` ERROR ${r.error}` : ""}`);
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify({ engine, results }, null, 1));
