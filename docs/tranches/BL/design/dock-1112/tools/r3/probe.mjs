// probe.mjs <chromium|webkit> <out.json> [cell,...] [light|dark]: the lane's round-3 cells
// (the round-2 critic's probe, extended), each read on stack3's page (trees/d1/
// page2-dist-stack, RED), round 2's cure (page2-dist-slim, cure2) and round 3's
// (page2-dist, cure3). TREES=a,b picks trees. Served through page.route; no server runs.
// One browser per run; a new context per cell and tree, each closed in a finally; the
// browser closed in a finally. REDUCE=1 sets reduced motion on each context. FRAMES=1 keeps
// every frame of the fold and the open.
import { chromium, webkit } from "playwright";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const [engine, out, only, schemeArg] = process.argv.slice(2);
const TREE = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1";
const DISTS = { stack3: join(TREE, "page2-dist-stack"), cure2: join(TREE, "page2-dist-slim"), cure3: join(TREE, "page2-dist") };
const TREES = (process.env.TREES ?? "stack3,cure2,cure3").split(",");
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

// In the page: the painted corners of the root, the dock's own plate and the capsule's
// plate. A corner's painted length is the smaller of its two radii after the engine's
// fit factor (every radius scaled down until each side's two fit) and the element's net
// scale on screen (its box over its layout size).
const READ = () => {
    const dock = document.querySelector(".glass-dock");
    const vertical = dock.classList.contains("vertical");
    const plate = dock.querySelector(":scope > .dock-plate:not([data-copy])");
    const capP = dock.querySelector(".dock-capsule-plate:not([data-copy])");
    const px = (s) => parseFloat(s);
    const two = (s) => { const p = s.split(" "); return [px(p[0]), px(p.at(-1))]; };
    const paint = (el) => {
        if (!el) return null;
        const cs = getComputedStyle(el);
        const c = { ss: two(cs.borderStartStartRadius), se: two(cs.borderStartEndRadius), es: two(cs.borderEndStartRadius), ee: two(cs.borderEndEndRadius) };
        const ow = el.offsetWidth || 1, oh = el.offsetHeight || 1;
        const f = Math.min(1, ow / (c.ss[0] + c.se[0] || 1), ow / (c.es[0] + c.ee[0] || 1), oh / (c.ss[1] + c.es[1] || 1), oh / (c.se[1] + c.ee[1] || 1));
        const r = el.getBoundingClientRect();
        const sx = r.width / ow, sy = r.height / oh;
        const p = (k) => +Math.min(c[k][0] * f * sx, c[k][1] * f * sy).toFixed(2);
        return { ss: p("ss"), se: p("se"), es: p("es"), ee: p("ee"), vis: getComputedStyle(el).visibility, op: +getComputedStyle(el).opacity };
    };
    const root = paint(dock), pl = paint(plate), cp = paint(capP), sm = paint(dock.querySelector(".dock-layer--summary"));
    // lead: the plate's leading corner; seam: its trailing corner beside the capsule;
    // trail: the capsule plate's trailing corner; rootLead: the root's leading corner.
    return {
        posture: dock.hasAttribute("data-morphing") ? "m" : dock.classList.contains("expanded") ? "e" : "c",
        fits: dock.hasAttribute("data-run-fits"),
        rootLead: root.ss,
        lead: pl.ss,
        seam: vertical ? pl.es : pl.se,
        trail: cp ? (vertical ? cp.es : cp.se) : null,
        trailVis: cp ? cp.vis : null,
        sum: sm ? sm.ss : null,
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

function steps(frames, key) {
    let step = 0, at = -1;
    for (let i = 1; i < frames.length; i++) {
        const a = frames[i - 1][key], b = frames[i][key];
        if (a == null || b == null) continue;
        const d = Math.abs(b - a);
        if (d > step) { step = d; at = i; }
    }
    return { step: +step.toFixed(2), at: at >= 0 ? `${frames[at - 1].posture}${frames[at - 1][key]}->${frames[at].posture}${frames[at][key]}` : null };
}

async function capCell(browser, dist, cell) {
    const { ctx, page } = await open(browser, dist, cell);
    try {
        await sleep(700);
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
        const sum = (fr) => ({ lead: steps(fr, "lead"), seam: steps(fr, "seam"), trail: steps(fr, "trail"), postures: fr.map((f) => f.posture).join("") });
        const r = { restOpen, restFolded, restReopened, fold: sum(fold), open: sum(openF), errors: await page.evaluate(() => window.__errors) };
        if (process.env.FRAMES) Object.assign(r, { foldFrames: fold, openFrames: openF });
        return r;
    } finally { await ctx.close(); }
}

const cells = {
    async cedit(browser, dist) {
        const res = {};
        // Each field in its own load: a press on it, from focus on a button outside.
        for (const id of ["pto", "empty", "inner", "truthy", "upper", "host", "island", "off", "field", "gap"]) {
            const { ctx, page } = await open(browser, dist, "cedit");
            try {
                await sleep(500);
                await page.evaluate(() => document.querySelector("[data-testid=before]").focus());
                let pt;
                if (id === "gap") {
                    await page.locator("[data-testid=field]").click();
                    await sleep(100);
                    pt = await page.evaluate(() => {
                        const pane = document.querySelector(".dock-layer--full");
                        const r = pane.getBoundingClientRect();
                        for (let y = r.top + 2; y < r.bottom - 1; y += 2)
                            for (let x = r.left + 1; x < r.right - 1; x += 1) {
                                const el = document.elementFromPoint(x, y);
                                if (el && pane.contains(el) && !el.closest("button, input, [contenteditable]")) return { x, y };
                            }
                        return null;
                    });
                } else {
                    const b = await page.locator(`[data-testid=${id}]`).boundingBox();
                    pt = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
                }
                const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.getAttribute("data-testid") ?? document.elementFromPoint(x, y)?.className, pt);
                await page.mouse.click(pt.x, pt.y);
                await sleep(150);
                res[id] = { hit, active: await page.evaluate(() => document.activeElement?.getAttribute("data-testid") ?? document.activeElement?.className) };
            } finally { await ctx.close(); }
        }
        return res;
    },

    async frametap(browser, dist) {
        const { ctx, page } = await open(browser, dist, "frametap", { hasTouch: true });
        try {
            await sleep(500);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            await page.touchscreen.tap(seat.x + seat.width / 2, seat.y + seat.height / 2);
            await sleep(250);
            const fr = await page.locator("[data-testid=outer]").boundingBox();
            await page.mouse.click(fr.x + 40, fr.y + 40);
            let posture = "";
            for (let i = 0; i < 12; i++) {
                await sleep(100);
                posture += await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            }
            return { posture, active: await page.evaluate(() => document.activeElement?.tagName) };
        } finally { await ctx.close(); }
    },

    async presstap(browser, dist) {
        const { ctx, page } = await open(browser, dist, "presstap");
        try {
            await sleep(500);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            await page.mouse.click(seat.x + seat.width / 2, seat.y + seat.height / 2);
            await sleep(250);
            const fr = await page.locator("[data-testid=outer]").boundingBox();
            await page.mouse.click(fr.x + 40, fr.y + 40);
            let posture = "";
            for (let i = 0; i < 12; i++) {
                await sleep(100);
                posture += await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            }
            return { posture, active: await page.evaluate(() => document.activeElement?.tagName) };
        } finally { await ctx.close(); }
    },

    async shadow(browser, dist) {
        const { ctx, page } = await open(browser, dist, "shadow", { hasTouch: true });
        try {
            await sleep(500);
            const seat = await page.locator("[data-testid=seat]").boundingBox();
            await page.touchscreen.tap(seat.x + seat.width / 2, seat.y + seat.height / 2);
            await sleep(250);
            const h = await page.locator("[data-testid=host]").boundingBox();
            await page.mouse.click(h.x + 40, h.y + 40);
            let posture = "";
            for (let i = 0; i < 12; i++) {
                await sleep(100);
                posture += await page.evaluate(() => (document.querySelector(".glass-dock").classList.contains("expanded") ? "e" : "c"));
            }
            const a = await page.evaluate(() => ({ active: document.activeElement?.tagName, deep: document.activeElement?.shadowRoot?.activeElement?.tagName ?? null }));
            return { posture, ...a };
        } finally { await ctx.close(); }
    },
};
for (const shape of ["pill", "rounded", "card"])
    for (const kind of ["cap", "ovf"])
        for (const axis of ["h", "v"])
            for (const host of ["999", "none"]) {
                const name = `${kind}-${shape}-${axis}-${host}`;
                cells[name] = (b, d) => capCell(b, d, name);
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
        return `open ${JSON.stringify(x.restOpen)} folded ${JSON.stringify(x.restFolded)} | fold lead ${x.fold.lead.step}@${x.fold.lead.at} seam ${x.fold.seam.step} trail ${x.fold.trail.step}@${x.fold.trail.at} | open lead ${x.open.lead.step}@${x.open.lead.at} seam ${x.open.seam.step} trail ${x.open.trail.step}@${x.open.trail.at} | ${x.fold.postures}/${x.open.postures}`;
    };
    console.log(`${name}\n` + TREES.map((t) => `  ${t}: ${brief(t)}`).join("\n"));
}
