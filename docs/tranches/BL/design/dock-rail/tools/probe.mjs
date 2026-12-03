// probe.mjs <engine> <out.json> <cells> [trees]: the dock-and-rail lane's witness cells on
// the slim page (tools/slim), each tree served from its slim-dist under http://<tree>.test.
//   rim   twelve wheel notches down the page, then a jump after a pause, with motion
//         allowed and under reduced motion. Each frame reads the value the rim was given
//         (aria-valuenow) and the fraction each rim draws (its clip-path).
//   rail  under reduced motion: open, a seat change, close, on a vertical and a
//         horizontal collapsing dock. Each frame reads every plate's box and opacity,
//         each face's box and opacity, each seat's background.
//   trig  with motion allowed: a Select and a DropdownMenu on the dock's trigger, opened
//         by the keyboard (the placement against the trigger at rest), then by a press
//         (a mouse held 160 ms; in Chromium also a touch held 240 ms, through CDP), then
//         closed by Escape. Each frame reads the trigger's box and the list's positioned
//         wrapper.
//   hero  the carousel hero (content webp and none; HERO=webp,webp-flat,webp-still for the
//         variants below), two trackpad-like wheels of 60 % of
//         the strip each (atlas's wheelraw: a rise of 8 steps and a tail of 26 decaying by
//         0.86, a pixel step every 16 ms). Each frame reads scrollLeft and each member's
//         content box.
// trees: comma list (default df,cure; hero reads base). One browser per run, a context per
// tree and cell, each page, context and the browser closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../trees");
const [engine = "chromium", outPath, cellArg = "rim,rail,trig", treeArg = "df,cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const pw = createRequire(join(TREES, "df", "package.json"))("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function route(ctx, tree) {
    const dist = join(TREES, tree, "slim-dist");
    return ctx.route(`http://${tree}.test/**`, (rt) => {
        const u = new URL(rt.request().url());
        let p = u.pathname.replace(/^\/slim\/?/, "");
        if (!p || p.endsWith("/")) p += "index.html";
        const f = join(dist, p);
        if (!existsSync(f)) return rt.fulfill({ status: 404, body: "" });
        return rt.fulfill({ status: 200, body: readFileSync(f), headers: { "content-type": TYPES[extname(f)] ?? "application/octet-stream" } });
    });
}

// A per-frame sampler: `read` is a function source run in each animation frame.
const SAMPLER = `(src) => {
    const read = Function('return (' + src + ')')();
    const S = (window.__S = { rows: [], marks: [], on: true, t0: performance.now() });
    S.mark = (n) => S.marks.push({ n, t: +(performance.now() - S.t0).toFixed(1) });
    const tick = () => {
        if (!S.on) return;
        try { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), ...read() }); } catch (e) { S.rows.push({ t: +(performance.now() - S.t0).toFixed(1), err: String(e) }); }
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}`;
const sample = (page, src) => page.evaluate(([f, r]) => (0, eval)(f)(r), [SAMPLER, src]);
const stop = (page) => page.evaluate(() => { window.__S.on = false; return { rows: window.__S.rows, marks: window.__S.marks }; });
const mark = (page, n) => page.evaluate((x) => window.__S.mark(x), n);

const RIM_READ = `() => {
    const drawn = (el) => {
        const cp = getComputedStyle(el).clipPath;
        const m = /^inset\\((.*)\\)$/.exec(cp);
        if (!m) return null;
        let body = m[1];
        const ri = body.indexOf(' round ');
        if (ri >= 0) body = body.slice(0, ri);
        const toks = []; let depth = 0, cur = '';
        for (const ch of body) {
            if (ch === '(') depth++;
            if (ch === ')') depth--;
            if (ch === ' ' && depth === 0) { if (cur) toks.push(cur); cur = ''; } else cur += ch;
        }
        if (cur) toks.push(cur);
        const right = toks.length === 1 ? toks[0] : toks[1];
        const w = el.getBoundingClientRect().width;
        const expr = right.replace(/calc\\(/g, '(').replace(/(-?[\\d.]+(?:e-?\\d+)?)%/g, '($1*' + w + '/100)').replace(/(-?[\\d.]+(?:e-?\\d+)?)px/g, '($1)');
        return +(1 - Function('return ' + expr)() / w).toFixed(5);
    };
    const inset = document.querySelector('[data-testid=rim-inset]');
    const border = document.querySelector('[data-testid=rim-border]');
    return {
        y: scrollY,
        given: +inset.getAttribute('aria-valuenow'),
        fill: drawn(inset.querySelector('.scroll-progress-rim__fill')),
        stroke: drawn(border.querySelector('.scroll-progress-rim__stroke')),
        follow: inset.hasAttribute('data-follow') ? 1 : 0,
    };
}`;

const railRead = (k) => `() => {
    const root = document.querySelector('[data-testid=rail-${k}]');
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 10) / 10); };
    const eff = (el) => { let o = 1; for (let e = el; e && e !== root.parentElement; e = e.parentElement) o *= +getComputedStyle(e).opacity; return +o.toFixed(4); };
    const plates = [...root.querySelectorAll(':scope > .dock-plate')].map((p) => ({ r: R(p), o: getComputedStyle(p).display === 'none' ? 0 : eff(p), copy: p.hasAttribute('data-copy') ? 1 : 0 }));
    const faces = ['full', 'summary'].map((n) => {
        const el = root.querySelector('.dock-layer--' + n);
        const cs = getComputedStyle(el);
        return { n, r: R(el), o: cs.visibility === 'hidden' || cs.display === 'none' ? 0 : eff(el), active: el.classList.contains('is-active') ? 1 : 0 };
    });
    const seats = [...root.querySelectorAll('[data-seat]')].map((s) => getComputedStyle(s).backgroundColor);
    const mk = root.querySelector('.dock-run-mark');
    return { root: R(root), shadow: getComputedStyle(root).boxShadow === 'none' ? 0 : 1, plates, faces, seats, mark: mk ? (getComputedStyle(mk).display === 'none' ? 'none' : R(mk)) : null };
}`;

const TRIG_READ = (sel) => `() => {
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 100) / 100); };
    const t = document.querySelector('${sel}');
    const w = document.querySelector('[data-reka-popper-content-wrapper]');
    return { trig: R(t), list: w ? R(w) : null, scale: getComputedStyle(t).scale, active: t.matches(':active') ? 1 : 0 };
}`;

const HERO_READ = `() => {
    const strip = document.querySelector('[data-testid=hero-carousel] [data-slot=carousel-content]');
    const sr = strip.getBoundingClientRect();
    const m = [...strip.children].map((el) => { const c = (el.firstElementChild ?? el).getBoundingClientRect(); return [Math.round((c.x - sr.x) * 10) / 10, Math.round(c.width * 10) / 10]; });
    return { sl: +strip.scrollLeft.toFixed(2), sw: Math.round(sr.width * 10) / 10, m };
}`;

async function open(ctx, tree, q) {
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));
    await page.goto(`http://${tree}.test/slim/?${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__error ?? null);
    if (err) errs.push(err);
    await sleep(400);
    return { page, errs };
}

async function rim(ctx, tree, reduce) {
    const { page, errs } = await open(ctx, tree, "c=rim");
    try {
        await page.mouse.move(720, 450);
        await sample(page, RIM_READ);
        await mark(page, "notches");
        for (let k = 0; k < 12; k++) {
            await page.mouse.wheel(0, 100);
            await sleep(50);
        }
        await mark(page, "notches-end");
        await sleep(1000);
        await mark(page, "jump");
        await page.evaluate(() => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * 0.8, behavior: "instant" }));
        await sleep(900);
        return { reduce, errs, ...(await stop(page)) };
    } finally {
        await page.close();
    }
}

async function rail(ctx, tree) {
    const { page, errs } = await open(ctx, tree, "c=rail");
    try {
        const out = { errs };
        for (const k of ["v", "h"]) {
            const steps = [
                ["open", () => page.evaluate((x) => window.__rail.expand(x), k)],
                ["seat", () => page.evaluate(() => window.__rail.seat(2))],
                ["close", () => page.evaluate((x) => window.__rail.collapse(x), k)],
            ];
            for (const [name, act] of steps) {
                await sample(page, railRead(k));
                await sleep(80);
                await mark(page, name);
                await act();
                await sleep(600);
                out[`${k}-${name}`] = await stop(page);
            }
            await page.evaluate(() => window.__rail.seat(0));
            await sleep(400);
        }
        return out;
    } finally {
        await page.close();
    }
}

async function trig(ctx, tree, touch) {
    // Each trigger and each way of opening it gets a fresh page, so no earlier open or
    // focus carries into the next.
    const out = { errs: [] };
    for (const which of ["select", "dropdown"]) {
        const sel = `[data-testid=trig-${which}]`;
        for (const how of ["key", "press"]) {
            const { page, errs } = await open(ctx, tree, "c=trig");
            out.errs.push(...errs);
            try {
                const box = await page.locator(sel).boundingBox();
                const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
                if (how === "key") {
                    // The placement against the trigger at rest: opened from the keyboard.
                    await page.focus(sel);
                    await sample(page, TRIG_READ(sel));
                    await mark(page, "key");
                    await page.keyboard.press("Enter");
                    await sleep(600);
                    await mark(page, "key-esc");
                    await page.keyboard.press("Escape");
                    await sleep(600);
                } else {
                    const cdp = touch ? await ctx.newCDPSession(page) : null;
                    const tp = (type) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: cx, y: cy, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
                    if (!touch) await page.mouse.move(cx, cy);
                    await sleep(300);
                    await sample(page, TRIG_READ(sel));
                    await sleep(80);
                    await mark(page, "down");
                    if (touch) await tp("touchStart");
                    else await page.mouse.down();
                    await sleep(touch ? 240 : 160);
                    await mark(page, "up");
                    if (touch) await tp("touchEnd");
                    else await page.mouse.up();
                    await sleep(600);
                    await mark(page, "esc");
                    await page.keyboard.press("Escape");
                    await sleep(600);
                }
                out[`${which}-${how}`] = await stop(page);
            } finally {
                await page.close();
            }
        }
    }
    return out;
}

// A hero variant: the content (webp or none), and optionally one of the two halves the
// carousel lane found WebKit's early snap-back needs, switched off by a stylesheet:
// -flat the neighbours' dimming (and its transition), -still the travel scale.
const HERO_OFF = {
    flat: ".carousel-item { opacity: 1 !important; transition: none !important; }",
    still: ".carousel-item-content { animation: none !important; scale: none !important; }",
};
async function hero(ctx, tree, variant) {
    const [content, off] = variant.split("-");
    const { page, errs } = await open(ctx, tree, `c=hero&content=${content}`);
    try {
        if (off) await page.addStyleTag({ content: HERO_OFF[off] });
        await sleep(800);
        const b = await page.locator("[data-testid=hero-carousel] [data-slot=carousel-content]").boundingBox();
        const at = { x: b.x + b.width / 2, y: b.y + b.height / 2 };
        await page.mouse.move(at.x, at.y);
        await sample(page, HERO_READ);
        const shape = [];
        for (let k = 1; k <= 8; k++) shape.push(k);
        let v = 8;
        for (let k = 0; k < 26; k++) shape.push((v *= 0.86));
        const sum = shape.reduce((a, c) => a + c, 0);
        for (const name of ["wheel", "wheel2"]) {
            await mark(page, name);
            const steps = shape.map((s) => (s / sum) * b.width * 0.6);
            const t0 = Date.now();
            let acc = 0;
            for (let k = 0; k < steps.length; k++) {
                acc += steps[k];
                const dx = Math.round(acc) - Math.round(acc - steps[k]);
                if (dx) await page.mouse.wheel(dx, 0);
                const wait = t0 + (k + 1) * 16 - Date.now();
                if (wait > 0) await sleep(wait);
            }
            await mark(page, name + "-end");
            await sleep(900);
        }
        return { errs, stripW: b.width, ...(await stop(page)) };
    } finally {
        await page.close();
    }
}

const res = { engine, cells, trees, started: new Date().toISOString(), out: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
res.browser = browser.version();
const ctxFor = (reduce, touch = false) => browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: reduce ? "reduce" : "no-preference", hasTouch: touch });
try {
    for (const cell of cells) {
        const cellTrees = cell === "hero" ? ["base"] : trees;
        const variants = cell === "rim" ? [false, true] : cell === "rail" ? [true] : cell === "hero" ? (process.env.HERO ?? "webp,none").split(",") : engine === "chromium" ? ["mouse", "touch"] : ["mouse"];
        for (const tree of cellTrees) {
            for (const v of variants) {
                const reduce = cell === "rim" || cell === "rail" ? v : false;
                const ctx = await ctxFor(reduce, v === "touch");
                const key = `${cell}/${tree}/${cell === "hero" || cell === "trig" ? v : reduce ? "reduce" : "motion"}`;
                try {
                    await route(ctx, tree);
                    if (cell === "rim") res.out[key] = await rim(ctx, tree, reduce);
                    else if (cell === "rail") res.out[key] = await rail(ctx, tree);
                    else if (cell === "trig") res.out[key] = await trig(ctx, tree, v === "touch");
                    else if (cell === "hero") res.out[key] = await hero(ctx, tree, v);
                } catch (e) {
                    res.out[key] = { error: String(e) };
                } finally {
                    await ctx.close();
                }
                console.log("done", key);
            }
        }
    }
} finally {
    await browser.close();
    res.ended = new Date().toISOString();
    writeFileSync(outPath, JSON.stringify(res));
}
