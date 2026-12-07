// probe.mjs <chromium|webkit> <out.json> [cell,...] [light|dark]: round 4's cells (the
// round-3 critic's, with cedit4), each read on the base's page (trees/d1/page2-dist-stack,
// release/11.2.1's head, RED), round 3's cure replayed on it (page2-dist-slim) and round
// 4's cure (page2-dist, GREEN). Served through page.route;
// no server runs. One browser per run; a new context per cell and tree, each closed in a
// finally; the browser closed in a finally. REDUCE=1 sets reduced motion on each context.
// TREES=base,r4 narrows the trees.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only, schemeArg] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const DISTS = {
    base: join(TREE, "page2-dist-stack"),
    r3: join(TREE, "page2-dist-slim"),
    r4: join(TREE, "page2-dist"),
};
const TREES = (process.env.TREES ?? "base,r3,r4").split(",");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const wanted = only ? only.split(",") : null;
const scheme = schemeArg ?? "light";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(browser, dist, cell, opts = {}) {
    const ctx = await browser.newContext({
        viewport: { width: 1000, height: 800 },
        colorScheme: scheme,
        ...(process.env.REDUCE ? { reducedMotion: "reduce" } : {}),
        ...opts,
    });
    await ctx.route("http://page.local/**", async (route) => {
        const u = new URL(route.request().url());
        let p = u.pathname.replace(/^\/page\//, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
        return route.fulfill({ status: 200, contentType: TYPES[extname(f)] ?? "application/octet-stream", body: readFileSync(f) });
    });
    const page = await ctx.newPage();
    await page.goto(`http://page.local/page/?cell=${cell}&scheme=${scheme}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 15000 });
    return { ctx, page };
}

// In the page: the painted corners of the dock's own plate and the capsule's plate. A
// corner's painted length is the smaller of its two radii after the engine's fit factor
// and the element's net scale on screen. `shown` is whether the element paints
// (visibility and opacity up its ancestors).
const READ = () => {
    const dock = document.querySelector(".glass-dock");
    const vertical = dock.classList.contains("vertical");
    const plate = dock.querySelector(":scope > .dock-plate:not([data-copy])");
    const capP = dock.querySelector(".dock-capsule-plate:not([data-copy])");
    const px = (s) => parseFloat(s);
    const two = (s) => { const p = s.split(" "); return [px(p[0]), px(p.at(-1))]; };
    const shown = (el) => {
        if (!el) return false;
        if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
        return getComputedStyle(el).visibility === "visible";
    };
    const paint = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        const c = { ss: two(cs.borderStartStartRadius), se: two(cs.borderStartEndRadius), es: two(cs.borderEndStartRadius), ee: two(cs.borderEndEndRadius) };
        const ow = el.offsetWidth || 1, oh = el.offsetHeight || 1;
        const f = Math.min(1, ow / (c.ss[0] + c.se[0] || 1), ow / (c.es[0] + c.ee[0] || 1), oh / (c.ss[1] + c.es[1] || 1), oh / (c.se[1] + c.ee[1] || 1));
        const r = el.getBoundingClientRect();
        const sx = r.width / ow, sy = r.height / oh;
        const p = (k) => +Math.min(c[k][0] * f * sx, c[k][1] * f * sy).toFixed(2);
        return { ss: p("ss"), se: p("se"), es: p("es"), ee: p("ee"), shown: shown(el) };
    };
    const pl = paint(plate), cp = paint(capP);
    const run = dock.querySelector(".dock-run.is-active");
    return {
        posture: dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c",
        lead: pl.ss,
        seam: vertical ? pl.es : pl.se,
        cseam: cp ? cp.ss : null,
        trail: cp ? (vertical ? cp.es : cp.se) : null,
        plShown: pl.shown,
        cpShown: cp ? cp.shown : null,
        copies: dock.querySelectorAll("[data-copy]").length,
        scroll: run ? Math.round(vertical ? run.scrollTop : run.scrollLeft) : null,
    };
};

async function sampleWhile(page, action, ms) {
    await page.evaluate((READ_SRC) => {
        const read = new Function(`return (${READ_SRC})()`);
        window.__frames = [];
        window.__sampling = true;
        const tick = () => {
            window.__frames.push(read());
            if (window.__sampling) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, READ.toString());
    await sleep(60);
    await action();
    await sleep(ms);
    return page.evaluate(() => { window.__sampling = false; return window.__frames; });
}

// The largest change of a key between two frames; `shownKey` limits it to frames where
// that element paints in both.
function steps(frames, key, shownKey) {
    let step = 0, at = -1;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1][key], b = frames[i][key];
        if (a == null || b == null) continue;
        if (shownKey && !(frames[i - 1][shownKey] && frames[i][shownKey])) continue;
        const d = Math.abs(b - a);
        if (d > step) { step = d; at = i; }
    }
    return { step: +step.toFixed(2), at: at >= 0 ? `${frames[at - 1].posture}${frames[at - 1][key]}->${frames[at].posture}${frames[at][key]}` : null };
}
// The largest gap between the two plates' seam corners on a frame where both paint.
function seamGap(frames) {
    let g = 0, at = null;
    for (const f of frames) {
        if (f.seam == null || f.cseam == null || !f.plShown || !f.cpShown) continue;
        const d = Math.abs(f.seam - f.cseam);
        if (d > g) { g = d; at = `${f.posture} ${f.seam}/${f.cseam}`; }
    }
    return { gap: +g.toFixed(2), at };
}

async function capCell(browser, dist, cell, { end = false } = {}) {
    const { ctx, page } = await open(browser, dist, cell);
    try {
        await sleep(700);
        if (end) {
            await page.evaluate(() => {
                const d = document.querySelector(".glass-dock");
                const run = d.querySelector(".dock-run.is-active");
                if (d.classList.contains("vertical")) run.scrollTop = 1e6; else run.scrollLeft = 1e6;
            });
            await sleep(300);
        }
        const restOpen = await page.evaluate(READ);
        const fold = await sampleWhile(page, () => page.click("[data-testid=away]"), 1300);
        await page.mouse.move(5, 5);
        await sleep(300);
        const restFolded = await page.evaluate(READ);
        const box = await page.locator(".glass-dock .dock-layer--summary").boundingBox();
        const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
        const openF = await sampleWhile(page, async () => {
            await page.mouse.move(cx - 6, cy, { steps: 3 });
            for (let i = 0; i < 6; i++) { await sleep(40); await page.mouse.move(cx + (i % 2 ? 2 : -2), cy); }
        }, 1800);
        const restReopened = await page.evaluate(READ);
        const sum = (fr) => ({
            lead: steps(fr, "lead"), leadShown: steps(fr, "lead", "plShown"),
            seam: steps(fr, "seam"), seamShown: steps(fr, "seam", "plShown"),
            trail: steps(fr, "trail"), trailShown: steps(fr, "trail", "cpShown"),
            seamGap: seamGap(fr),
            postures: fr.map((f) => f.posture).join(""),
            frames: fr.length,
        });
        return { restOpen, restFolded, restReopened, fold: sum(fold), open: sum(openF), foldFrames: fold, errors: await page.evaluate(() => window.__errors) };
    } finally { await ctx.close(); }
}

const cells = {
    async cedit4(browser, dist) {
        const res = {};
        for (const id of ["pto", "empty", "inner", "upper", "host", "island", "within", "falsy", "inh", "nokey", "field", "sum", "gap", "midgap"]) {
            const { ctx, page } = await open(browser, dist, "cedit4");
            try {
                await sleep(500);
                await page.evaluate(() => document.querySelector("[data-testid=before]").focus());
                let pt;
                await page.evaluate(() => window.addEventListener("mousedown", (e) => { window.__md = { button: e.button, prevented: e.defaultPrevented }; }));
                if (id === "gap" || id === "midgap") {
                    await page.locator("[data-testid=field]").click();
                    await sleep(100);
                    pt = await page.evaluate(() => {
                        const pane = document.querySelector(".dock-layer--full");
                        const r = pane.getBoundingClientRect();
                        for (let y = r.top + 2; y < r.bottom - 1; y += 2)
                            for (let x = r.left + 1; x < r.right - 1; x += 1) {
                                const el = document.elementFromPoint(x, y);
                                if (el && pane.contains(el) && !el.closest("button, input, [contenteditable], details")) return { x, y };
                            }
                        return null;
                    });
                } else {
                    const b = await page.locator(`[data-testid=${id}]`).boundingBox();
                    pt = { x: b.x + Math.min(b.width / 2, 6), y: b.y + b.height / 2 };
                }
                const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.getAttribute("data-testid") ?? document.elementFromPoint(x, y)?.className, pt);
                if (id === "midgap") {
                    await page.mouse.move(pt.x, pt.y);
                    await page.mouse.down({ button: "middle" });
                    await page.mouse.up({ button: "middle" });
                } else await page.mouse.click(pt.x, pt.y);
                await sleep(150);
                await page.keyboard.press("Shift");
                await sleep(50);
                res[id] = await page.evaluate(() => {
                    const a = document.activeElement;
                    const sel = getSelection();
                    return {
                        active: a?.getAttribute("data-testid") ?? a?.className ?? a?.tagName,
                        ring: a ? getComputedStyle(a).outlineStyle + " " + getComputedStyle(a).outlineWidth : null,
                        caret: sel && sel.rangeCount ? (sel.anchorNode?.parentElement?.getAttribute("data-testid") ?? sel.anchorNode?.nodeName) : null,
                        down: window.__md ?? null,
                    };
                });
                res[id].hit = hit;
            } finally { await ctx.close(); }
        }
        return res;
    },

    async nest(browser, dist) {
        const { ctx, page } = await open(browser, dist, "nest");
        try {
            await sleep(700);
            return await page.evaluate(() => {
                const q = (t) => document.querySelector(`[data-testid=${t}]`);
                const rd = (d) => {
                    const cp = d.querySelector(":scope > .dock-controls > .dock-capsule-plate");
                    const pl = d.querySelector(":scope > .dock-plate");
                    return {
                        lead: getComputedStyle(d).getPropertyValue("--_dock-capsule-lead").trim(),
                        rest: getComputedStyle(d).getPropertyValue("--dock-cap-rest").trim(),
                        plateRest: getComputedStyle(pl).getPropertyValue("--dock-cap-rest").trim(),
                        plateSS: getComputedStyle(pl).borderStartStartRadius,
                        capTrail: cp ? getComputedStyle(cp).borderStartEndRadius : null,
                        capSeam: cp ? getComputedStyle(cp).borderStartStartRadius : null,
                    };
                };
                return { outer: rd(q("outer")), inner: rd(q("inner")), alone: rd(q("alone")), errors: window.__errors };
            });
        } finally { await ctx.close(); }
    },
};
for (const shape of ["pill", "rounded", "card"])
    for (const kind of ["cap", "ovf"])
        for (const axis of ["h", "v"])
            for (const host of ["999", "none"]) {
                const name = `${kind}-${shape}-${axis}-${host}`;
                cells[name] = (b, d) => capCell(b, d, name);
                if (kind === "ovf") cells[`end:${name}`] = (b, d) => capCell(b, d, name, { end: true });
            }
for (const shape of ["pill", "card"])
    for (const axis of ["h", "v"]) {
        const name = `plain-${shape}-${axis}-none`;
        cells[name] = (b, d) => capCell(b, d, name);
    }

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const res = { engine, version: browser.version(), scheme, reduce: !!process.env.REDUCE, cells: {} };
try {
    for (const [name, fn] of Object.entries(cells)) {
        if (wanted && !wanted.includes(name)) continue;
        res.cells[name] = {};
        for (const tree of TREES) {
            try { res.cells[name][tree] = await fn(browser, DISTS[tree]); }
            catch (e) { res.cells[name][tree] = { error: String(e).split("\n")[0] }; }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(res, null, 2));
for (const [name, v] of Object.entries(res.cells)) {
    const brief = (t) => {
        const x = v[t];
        if (!x || x.error) return x?.error ?? "none";
        if (!x.fold) return JSON.stringify(x);
        const s = (y) => `lead ${y.lead.step}(${y.leadShown.step})@${y.lead.at} seam ${y.seam.step}(${y.seamShown.step})@${y.seam.at} trail ${y.trail.step}(${y.trailShown.step}) gap ${y.seamGap.gap}@${y.seamGap.at}`;
        const r = (o) => `${o.posture} l${o.lead} s${o.seam} c${o.cseam} t${o.trail} sc${o.scroll}`;
        return `rest ${r(x.restOpen)} | ${r(x.restFolded)} | FOLD ${s(x.fold)} | OPEN ${s(x.open)} | ${x.fold.postures}/${x.open.postures}`;
    };
    console.log(name);
    for (const t of TREES) console.log(`  ${t}: ${brief(t)}`);
}
