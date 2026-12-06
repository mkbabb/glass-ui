// probe-c1.mjs (critic round 1; the lane's probe.mjs with the critic's cells) <engine> <out.json> <trees> <cells> <schemes> <motions>: the reduced-motion lane's witness reads.
// The page is tools/slim, built into each tree's slim-dist-r11 (tools/build.sh) and served from it by a route
// on a fake host, so no server runs. For each tree, cell, scheme (light, dark) and motion (reduce,
// no-preference) the probe opens a fresh context, runs the cell's steps and reads computed styles each frame
// (slim/sampler.ts). One browser per run; each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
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
};

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist-c1");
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
            for (const [a, ms, specs] of spec.steps) {
                if (spec.vt) {
                    const reading = page.evaluate(`(${VT_READ})(${ms})`);
                    const rows = page.evaluate(({ specs, ms }) => window.__sample(specs, ms), { specs, ms });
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
const result = { engine, version: browser.version(), started: new Date().toISOString(), cells: {}, relaunched: [] };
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
