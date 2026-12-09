// r4/probe-lane.mjs (round 4: the round-3 critic's copy of the lane probe, its page built into slim-dist-r4; round 3's cells vt-cb
// and route-bare) <engine> <out.json> <trees> <cells> <schemes> <motions>: the reduced-motion lane's witness reads.
// The page is tools/r4/slim, built into each tree's slim-dist-r4 (tools/r4/build.sh) and served from it by a route
// on a fake host, so no server runs. For each tree, cell, scheme (light, dark) and motion (reduce,
// no-preference) the probe opens a fresh context, runs the cell's steps and reads computed styles each frame
// (slim/sampler.ts). One browser per run; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8"; // MEASURE-11 part M: the one tree, .m10-tip // the release landing: the lane's probe, read on its assembled head
const [engine = "chromium", outPath, treeArg = "base,cure", cellArg = "dialog", schemeArg = "light,dark", motionArg = "reduce,no-preference"] =
    process.argv.slice(2);
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = req("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PLATE = ["opacity", "transform", "scale", "translate", "filter"];
const COLOR = ["background-color", "color", "border-color", "box-shadow"];
/* Each cell: the mount and its params, the viewport, and its steps. A step is an action on window.__m (or a
   key press), then a read of `ms` milliseconds of the specs. */
const CELLS = {
    dialog: { c: "dialog", steps: [["open", 700, [{ key: "plate", sel: '[data-slot="dialog-content"]', props: PLATE }]], ["close", 700, [{ key: "plate", sel: '[data-slot="dialog-content"]', props: PLATE }]]] },
    sheet: { c: "sheet", steps: [["open", 800, [{ key: "plate", sel: '[data-slot="sheet-content"]', props: PLATE }]], ["close", 800, [{ key: "plate", sel: '[data-slot="sheet-content"]', props: PLATE }]]] },
    dsheet: { c: "sheet", q: { detents: "1" }, steps: [["open", 900, [{ key: "plate", sel: '[data-slot="sheet-content"]', props: PLATE }]], ["close", 900, [{ key: "plate", sel: '[data-slot="sheet-content"]', props: PLATE }]]] },
    tooltip: { c: "tooltip", steps: [["open", 600, [{ key: "plate", sel: '[data-slot="tooltip-content"]', props: PLATE }]], ["close", 600, [{ key: "plate", sel: '[data-slot="tooltip-content"]', props: PLATE }]]] },
    accordion: {
        c: "accordion",
        steps: [
            ["open", 700, [{ key: "region", sel: ".disclosure-content", props: ["opacity", "height"] }, { key: "under", sel: "[data-under]", props: ["opacity"] }]],
            ["close", 700, [{ key: "region", sel: ".disclosure-content", props: ["opacity", "height"] }, { key: "under", sel: "[data-under]", props: ["opacity"] }]],
        ],
    },
    fadeless: { c: "fadeless", steps: [["show", 500, [{ key: "slide", sel: "#fl-slide", props: ["opacity", "transform"] }, { key: "zoom", sel: "#fl-zoom", props: ["opacity", "transform"] }]]] },
    scrim: { c: "scrim", steps: [["show", 900, [{ key: "scrim", sel: "#scrim", props: ["opacity"] }]], ["hide", 500, [{ key: "scrim", sel: "#scrim", props: ["opacity"] }]]] },
    aurora: { c: "aurora", steps: [["show", 1200, [{ key: "root", sel: ".aurora-root", props: ["opacity"] }, { key: "field", sel: ".aurora-canvas-layer", props: ["opacity"] }]]] },
    specular: {
        c: "specular",
        steps: [
            ["disable", 600, [{ key: "light", sel: "[data-held]", pseudo: "::before", props: ["opacity"] }]],
            ["enable", 600, [{ key: "light", sel: "[data-held]", pseudo: "::before", props: ["opacity"] }]],
        ],
    },
    pair: {
        c: "controls",
        steps: [["table", 500, [{ key: "table", sel: '[data-pair="table"]', props: COLOR }, { key: "chart", sel: '[data-pair="chart"]', props: COLOR }]]],
    },
    toggle: {
        c: "controls",
        steps: [["pickB", 500, [{ key: "b", sel: '[data-tg="b"]', props: COLOR }, { key: "a", sel: '[data-tg="a"]', props: COLOR }]]],
    },
    "toggle-still": {
        c: "controls",
        steps: [["pickC", 500, [{ key: "c", sel: '[data-tg="c"]', props: COLOR }]]],
    },
    menurow: {
        c: "controls",
        // WebKit's browser stops answering after this cell closes, so each one ends its browser.
        fresh: true,
        pre: [["menu", 700], ["key:ArrowDown", 500]],
        steps: [["key:ArrowDown", 500, [{ key: "r1", sel: '[data-row="1"]', props: COLOR }, { key: "r2", sel: '[data-row="2"]', props: COLOR }]]],
    },
    "vt-rerank": { c: "vt", vt: true, steps: [["rerank", 700, [{ key: "row", sel: '[data-row="Alder"]', props: ["opacity"] }]]] },
    "vt-zoom": { c: "vt", vt: true, steps: [["zoom", 1100, [{ key: "win", sel: "[data-route-window]", props: ["opacity"] }]], ["back", 1100, [{ key: "card", sel: "[data-card]", props: ["opacity"] }]]] },
    expand: {
        c: "expand",
        steps: [
            ["open", 900, [{ key: "root", sel: "[data-ec]", props: ["opacity", "background-color"] }, { key: "panel", sel: '[data-ec] > [data-part="panel"]', props: ["opacity", "scale", "transform"] }]],
            ["close", 1100, [{ key: "root", sel: "[data-ec]", props: ["opacity", "background-color"] }, { key: "panel", sel: '[data-ec] > [data-part="panel"]', props: ["opacity", "scale", "transform"] }]],
        ],
    },
    "dock-vs": {
        c: "dock",
        q: { vs: "0 0 0 3px rgb(0, 160, 0)" },
        pre: [["expand", 900]],
        steps: [["collapse", 700, [{ key: "root", sel: '[data-testid="pd"]', props: ["box-shadow"] }, { key: "glass", sel: '[data-copy="glass"]', props: ["box-shadow", "filter"] }]]],
        after: "dock",
    },
    "dock-vf": {
        c: "dock",
        pre: [["expand", 900], ['eval:document.querySelector(\'[data-p="end"]\').style.setProperty("filter", "brightness(0.5)", "important")', 100]],
        steps: [["collapse", 700, [{ key: "seat", sel: '[data-p="end"]', props: ["filter"] }]]],
        after: "dock",
    },
    "dock-ps": {
        c: "dock",
        q: { ps: "inset 0 0 0 3px rgb(200, 0, 0)" },
        pre: [["expand", 900]],
        steps: [
            [
                "collapse",
                700,
                [
                    { key: "plate", sel: '[data-testid="pd"] > .dock-plate:not([data-copy])', props: ["box-shadow", "visibility"] },
                    { key: "edgeOut", sel: '[data-copy="edge"]', props: ["box-shadow", "filter"] },
                    { key: "edgeIn", sel: '[data-copy="edge"] ~ [data-copy="edge"]', props: ["box-shadow", "filter"] },
                ],
            ],
        ],
    },
    submenu: { c: "submenu", w: 390, h: 844, pre: [["menu", 700], ["sub", 700]], steps: [], after: "submenu" },
    "c-ctl": {
        c: "crit-ctl",
        steps: [["move", 500, [{ key: "tg", sel: '[data-tg="a"]', props: ["translate"] }, { key: "ii", sel: "[data-ii]", props: ["translate"] }, { key: "plain", sel: "[data-plain]", props: ["translate"] }]]],
    },
    "c-vsi": {
        c: "dock",
        q: { vs: "0 0 0 3px rgb(0, 160, 0) !important" },
        pre: [["expand", 900]],
        steps: [["collapse", 700, [{ key: "root", sel: '[data-testid="pd"]', props: ["box-shadow"] }, { key: "glass", sel: '[data-copy="glass"]', props: ["box-shadow"] }, { key: "glass2", sel: '[data-copy="glass"] ~ [data-copy="glass"]', props: ["box-shadow"] }]]],
        after: "dock",
    },
    "c-vtd": { c: "crit-vtd", vt: true, steps: [["swap", 700, [{ key: "film", sel: "[data-film]", props: ["view-transition-name", "opacity"] }]]] },
    "c-ground": {
        c: "crit-aurora",
        pre: [["wait", 900]],
        steps: [["ground", 600, [{ key: "fade", sel: ".aurora-placeholder[data-aurora-ground-fade]", props: ["opacity"] }, { key: "root", sel: ".aurora-root", props: ["opacity"] }]]],
    },
    cb: { c: "auth", steps: [["check", 500, [{ key: "face", sel: ".control-bit__face", props: ["background-color", "border-color"] }, { key: "mark", sel: ".control-bit__mark", props: ["opacity", "scale"] }]]] },
    field: { c: "auth", steps: [["focus", 500, [{ key: "field", sel: "[data-field]", props: ["border-color", "outline-color", "box-shadow", "background-color"] }]]] },
    tab: { c: "auth", steps: [["tab", 500, [{ key: "b", sel: ".segmented-tab ~ .segmented-tab", props: ["color"] }, { key: "a", sel: ".segmented-tab", props: ["color"] }]]] },
    trig: { c: "auth", steps: [['hover:.expandable-container [data-part="trigger"]', 500, [{ key: "trig", sel: '.expandable-container [data-part="trigger"]', props: ["color"] }]]] },
    // the leaving slide's clocks as computed, frame by frame, beside its visibility
    "deck-clocks": { c: "auth2", steps: [["turn", 400, [{ key: "s0", sel: '[data-slide="0"]', props: ["visibility", "opacity", "transition-property", "transition-duration", "transition-delay"] }]]] },
    deck: { c: "auth2", steps: [["turn", 700, [{ key: "s0", sel: '[data-slide="0"]', props: ["opacity", "visibility", "translate", "transform"] }, { key: "s1", sel: '[data-slide="1"]', props: ["opacity", "visibility", "translate", "transform"] }]]] },
    staff: { c: "auth2", steps: [["wait", 2600, [{ key: "line", sel: ".music-staff__line", props: ["opacity"] }]]] },
    le: { c: "auth2", steps: [["enter", 500, [{ key: "le", sel: "[data-le]", props: ["opacity", "translate", "scale", "filter"] }]]] },
    theme: { c: "theme", steps: [], theme: true },
    // Critic round 2: each mount samples itself; `run` names the action, whose promise returns the reads.
    "c2-kf": { c: "c2-kf", run: "run" },
    "c2-fade": { c: "c2-fade", run: "run" },
    "c2-named": { c: "c2-named", run: "run" },
    "c2-route": { c: "c2-named", run: "route" },
    "c2-out": { c: "c2-out", run: "run" },
    // Round 3: the zoom with the type probe answering no (an engine with no transition types), and fourier's
    // route over a page with nothing named.
    "vt-cb": {
        c: "vt",
        vt: true,
        steps: [["zoomCb", 1100, [{ key: "win", sel: "[data-route-window]", props: ["opacity", "view-transition-name"] }, { key: "card", sel: "[data-card]", props: ["view-transition-name"] }]]],
    },
    "route-bare": { c: "r3-bare", run: "route" },
};

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist-r4");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        let p = new URL(rt.request().url()).pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

async function act(page, name) {
    if (name.startsWith("key:")) return page.keyboard.press(name.slice(4));
    if (name.startsWith("eval:")) return page.evaluate(name.slice(5));
    if (name.startsWith("hover:")) return page.hover(name.slice(6), { timeout: 3000 });
    return page.evaluate((n) => window.__m?.[n]?.(), name);
}

/* A view transition's animations, read every frame while it runs: each one's name, pseudo-element, duration
   and progress. */
const VT_READ = `(ms) => new Promise((resolve) => {
    const rows = []; const t0 = performance.now(); const seen = new Map();
    const tick = (now) => {
        const frame = [];
        for (const a of document.getAnimations()) {
            const e = a.effect; const p = e && e.pseudoElement;
            if (!p || !p.startsWith("::view-transition")) continue;
            const t = e.getTiming(); const c = e.getComputedTiming();
            const id = (a.animationName || "") + p;
            if (!seen.has(id)) seen.set(id, { name: a.animationName || a.constructor.name, pseudo: p, duration: t.duration, delay: t.delay, easing: t.easing });
            frame.push([id, c.progress == null ? null : +c.progress.toFixed(3)]);
        }
        rows.push({ t: +(now - t0).toFixed(1), a: frame });
        if (now - t0 < ms) requestAnimationFrame(tick); else resolve({ rows, anims: [...seen.values()] });
    };
    requestAnimationFrame(tick);
})`;

async function cell(browser, tree, name, scheme, motion) {
    const spec = CELLS[name];
    const qs = new URLSearchParams({ c: spec.c, ...(spec.q ?? {}) });
    if (scheme === "dark" && !spec.theme) qs.set("scheme", "dark");
    const ctx = await browser.newContext({
        viewport: { width: spec.w ?? 1440, height: spec.h ?? 900 },
        deviceScaleFactor: 1,
        reducedMotion: motion,
        colorScheme: scheme === "dark" ? "dark" : "light",
    });
    try {
        await route(ctx, tree);
        const page = await ctx.newPage();
        try {
            const errors = [];
            page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
            page.on("crash", () => crashes.push(`${name}|${tree}|${scheme}|${motion}`));
            await page.goto(`http://${tree}.test/slim/?${qs}`, { timeout: 15000 });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
            const err = await page.evaluate(() => window.__error ?? null);
            if (err) return { error: err };
            await sleep(300);
            for (const [a, wait] of spec.pre ?? []) {
                await act(page, a);
                await sleep(wait);
            }
            const out = { steps: [] };
            if (spec.run) {
                out.run = await page.evaluate((n) => window.__m[n](), spec.run);
                out.errors = errors;
                return out;
            }
            if (spec.theme) {
                // The OS scheme flips (by emulation); each frame's interval and each long task are read for 1 s.
                out.theme = await page.evaluate(() => {
                    window.__lt = [];
                    try {
                        new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push([+e.startTime.toFixed(1), +e.duration.toFixed(1)]))).observe({ type: "longtask" });
                    } catch {
                        window.__lt = null;
                    }
                    window.__gaps = [];
                    let last = performance.now();
                    const t0 = last;
                    const tick = (now) => {
                        window.__gaps.push([+(now - t0).toFixed(1), +(now - last).toFixed(1)]);
                        last = now;
                        if (now - t0 < 1500) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                    return { t0: +t0.toFixed(1), dark: window.__m.dark() };
                });
                await sleep(300);
                const flipAt = await page.evaluate(() => performance.now());
                await page.emulateMedia({ colorScheme: scheme === "dark" ? "light" : "dark" });
                await sleep(1400);
                out.theme = { ...out.theme, flipAt: +flipAt.toFixed(1), gaps: await page.evaluate(() => window.__gaps), longtasks: await page.evaluate(() => window.__lt), darkAfter: await page.evaluate(() => window.__m.dark()) };
            }
            for (const [a, ms, specs] of spec.steps ?? []) {
                if (spec.vt) {
                    const reading = page.evaluate(`(${VT_READ})(${ms})`);
                    const rows = page.evaluate(({ specs, ms }) => window.__sample(specs, ms), { specs, ms });
                    // Round 4: a page that closes mid-step fails the cell, not the run.
                    reading.catch(() => {});
                    rows.catch(() => {});
                    await sleep(40);
                    const ret = await act(page, a);
                    out.steps.push({ act: a, ret: ret ?? null, vt: await reading, rows: await rows });
                } else {
                    const rows = page.evaluate(({ specs, ms }) => window.__sample(specs, ms), { specs, ms });
                    // A lead-in of a few frames, so each read shows where the change starts from.
                    await sleep(40);
                    await act(page, a);
                    out.steps.push({ act: a, rows: await rows });
                }
                await sleep(250);
            }
            if (spec.after === "dock") {
                out.after = await page.evaluate(() => {
                    const r = document.querySelector('[data-testid="pd"]');
                    const s = document.querySelector('[data-p="end"]');
                    return {
                        rootShadow: r?.style.getPropertyValue("box-shadow") ?? null,
                        rootPriority: r?.style.getPropertyPriority("box-shadow") ?? null,
                        rootFading: r?.hasAttribute("data-fading") ?? null,
                        rootComputed: r ? getComputedStyle(r).boxShadow : null,
                        seatFilter: s?.style.getPropertyValue("filter") ?? null,
                        seatPriority: s?.style.getPropertyPriority("filter") ?? null,
                    };
                });
            }
            if (spec.after === "submenu") {
                out.after = await page.evaluate(() => ({
                    menu: document.querySelector('[data-slot="menu-content"]')?.getAttribute("data-plate") ?? null,
                    sub: document.querySelector('[data-slot="menu-sub-content"]')?.getAttribute("data-plate") ?? null,
                    subFound: !!document.querySelector('[data-slot="menu-sub-content"]'),
                    subBg: (() => {
                        const el = document.querySelector('[data-slot="menu-sub-content"]');
                        return el ? getComputedStyle(el).backgroundColor : null;
                    })(),
                    menuBg: (() => {
                        const el = document.querySelector('[data-slot="menu-content"]');
                        return el ? getComputedStyle(el).backgroundColor : null;
                    })(),
                }));
            }
            out.errors = errors;
            return out;
        } finally {
            await page.close();
        }
    } finally {
        await ctx.close();
    }
}

/* A cell has 25 s. One that fails or overruns takes the browser with it, and the next cell gets a new one,
   so a wedged engine costs one cell; there is never more than one browser at a time. */
const deadline = (p, ms, what) =>
    Promise.race([p, new Promise((_, reject) => setTimeout(() => reject(new Error(`${what} over ${ms} ms`)), ms))]);
let browser = await pw[engine].launch({ headless: true });
const crashes = [];
const result = { engine, version: browser.version(), started: new Date().toISOString(), cells: {}, relaunched: [], crashes };
try {
    for (const name of cellArg.split(",")) {
        for (const tree of treeArg.split(",")) {
            for (const scheme of schemeArg.split(",")) {
                for (const motion of motionArg.split(",")) {
                    const id = `${name}|${tree}|${scheme}|${motion}`;
                    const t = Date.now();
                    try {
                        result.cells[id] = await deadline(cell(browser, tree, name, scheme, motion), 25000, "the cell");
                    } catch (e) {
                        result.cells[id] = { error: String(e).slice(0, 300) };
                        await deadline(browser.close(), 10000, "the close").catch(() => {});
                        browser = await pw[engine].launch({ headless: true });
                        result.relaunched.push(id);
                    }
                    if (CELLS[name].fresh && !result.cells[id].error) {
                        await deadline(browser.close(), 10000, "the close").catch(() => {});
                        browser = await pw[engine].launch({ headless: true });
                    }
                    console.log(`${new Date().toISOString().slice(11, 19)} ${id} ${Date.now() - t}ms${result.cells[id].error ? " ERROR " + result.cells[id].error : ""}`);
                }
            }
        }
    }
} finally {
    await browser.close();
    result.finished = new Date().toISOString();
    writeFileSync(outPath, JSON.stringify(result));
}
