// probe.mjs <engine> <out.json> <cells> <trees>: round 2's witness cells on the slim page
// (tools/r2/slim), each tree served from its slim-dist under http://<tree>.test.
//   rim   twelve wheel notches of 100 px, 50 ms apart, then after a second at rest a jump
//         to 80 % of the page; motion allowed and reduced. Each frame reads the value the
//         rim was given (aria-valuenow) and the fraction each rim draws (its clip-path).
//   rimx  a jump with more writes behind it: (j16) a jump, then a 40 px write 16 ms later;
//         (j50) the same 50 ms later; (jw) a jump, then twelve wheel notches from 110 ms in.
//         Motion allowed and reduced. Read as rim.
//   rail  under reduced motion, on run=group and run=direct: open, a seat change (first to
//         third), close, on a vertical and a horizontal collapsing dock. Each frame reads
//         every plate's box and opacity, each face, each seat's box and background.
//   pix   under reduced motion, on a striped page with the docks' controls hidden: open and
//         close on each dock, every animation paused in the first frame and seeked through
//         the 140 ms fade, a screenshot at each step, once as built and once with the two
//         copies' fades put in turn (in over the first half, out over the second). PNGs (CSS
//         pixels) to $PIXDIR, else <out>.pix/.
//   trig  with motion allowed: a Select and a DropdownMenu on the dock's trigger, opened by
//         the keyboard, then by a press (mouse; in Chromium also a held touch), then Escape.
// One browser per run, a context per tree and cell; every page, context and the browser
// closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const TREES = join(HERE, "../../trees");
const [engine = "chromium", outPath, cellArg = "rim,rimx,rail,pix,trig", treeArg = "r2-base,r2-cure"] = process.argv.slice(2);
const cells = cellArg.split(",");
const trees = treeArg.split(",");
const pw = createRequire("/Users/mkbabb/Programming/glass-ui/package.json")("playwright");
const TYPES = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PIX = process.env.PIXDIR ?? `${outPath}.pix`;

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
        lag: +(getComputedStyle(inset).getPropertyValue('--scroll-progress-rim-lag') || 0),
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
    const seatEls = [...root.querySelectorAll('[data-seat]')];
    const seats = seatEls.map((s) => getComputedStyle(s).backgroundColor);
    const seatBoxes = seatEls.map(R);
    const mk = root.querySelector('.dock-run-mark');
    return { root: R(root), shadow: getComputedStyle(root).boxShadow === 'none' ? 0 : 1, plates, faces, seats, seatBoxes, mark: mk ? (getComputedStyle(mk).display === 'none' ? 'none' : R(mk)) : null };
}`;

const TRIG_READ = (sel) => `() => {
    const R = (el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map((v) => Math.round(v * 100) / 100); };
    const t = document.querySelector('${sel}');
    const w = document.querySelector('[data-reka-popper-content-wrapper]');
    return { trig: R(t), list: w ? R(w) : null, scale: getComputedStyle(t).scale, active: t.matches(':active') ? 1 : 0 };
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

// A jump to 80 % in one animation frame, and a write of +40 px in the first frame at least
// `after` ms later: a route that resets its scroll and measures its page a frame later.
const JUMP_THEN = `(after) => new Promise((done) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    requestAnimationFrame((t0) => {
        window.__S.mark('jump');
        scrollTo({ top: max * 0.8, behavior: 'instant' });
        const next = (t) => {
            if (t - t0 < after) return requestAnimationFrame(next);
            window.__S.mark('write');
            scrollTo({ top: max * 0.8 + 40, behavior: 'instant' });
            done();
        };
        requestAnimationFrame(next);
    });
})`;

async function rimx(ctx, tree, reduce) {
    const out = { reduce };
    for (const name of ["j16", "j50", "jw"]) {
        const { page, errs } = await open(ctx, tree, "c=rim");
        try {
            await page.mouse.move(720, 450);
            await sample(page, RIM_READ);
            await sleep(300);
            if (name === "jw") {
                await mark(page, "jump");
                await page.evaluate(() => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * 0.5, behavior: "instant" }));
                await sleep(110);
                await mark(page, "notches");
                for (let k = 0; k < 12; k++) {
                    await page.mouse.wheel(0, 100);
                    await sleep(50);
                }
                await mark(page, "notches-end");
            } else {
                await page.evaluate(([f, a]) => (0, eval)(f)(a), [JUMP_THEN, name === "j16" ? 16 : 50]);
            }
            await sleep(900);
            out[name] = { errs, ...(await stop(page)) };
        } finally {
            await page.close();
        }
    }
    return out;
}

async function rail(ctx, tree) {
    const out = {};
    for (const run of ["group", "direct"]) {
        const { page, errs } = await open(ctx, tree, `c=rail&run=${run}`);
        out[`${run}-errs`] = errs;
        try {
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
                    out[`${run}-${k}-${name}`] = await stop(page);
                }
                await page.evaluate(() => window.__rail.seat(0));
                await sleep(400);
            }
        } finally {
            await page.close();
        }
    }
    return out;
}

// Pause every animation in the frame after the action, then seek them together.
const PAUSE = `(sequential) => new Promise((done) => requestAnimationFrame(() => {
    const runs = document.getAnimations();
    for (const a of runs) a.pause();
    const T = 140;
    if (sequential) {
        for (const a of runs) {
            const el = a.effect && a.effect.target;
            if (!el || !el.hasAttribute || !el.hasAttribute('data-copy')) continue;
            const k = a.effect.getKeyframes();
            const entering = Number(k[0].opacity) === 0;
            a.effect.updateTiming(entering ? { duration: T / 2 } : { delay: T / 2, duration: T / 2 });
        }
    }
    window.__runs = runs;
    done(runs.map((a) => ({ copy: !!(a.effect && a.effect.target && a.effect.target.hasAttribute && a.effect.target.hasAttribute('data-copy')), kind: a.constructor.name })));
}))`;
const SEEK = `(t) => new Promise((done) => { for (const a of window.__runs) a.currentTime = t; requestAnimationFrame(() => requestAnimationFrame(done)); })`;

async function pix(ctx, tree, engineName) {
    const out = {};
    // each dock's region at 1440 x 900, both of its boxes and a margin
    const clips = { v: { x: 300, y: 40, width: 140, height: 380 }, h: { x: 820, y: 40, width: 380, height: 110 } };
    let clip = clips.v;
    const dir = join(PIX, `${engineName}-${tree}`);
    mkdirSync(dir, { recursive: true });
    const shot = (page, name) => page.screenshot({ path: join(dir, `${name}.png`), clip, animations: "allow", scale: "css" });
    for (const schedule of ["built", "turns"]) {
        const { page, errs } = await open(ctx, tree, "c=rail&run=group&bg=1");
        try {
            await page.addStyleTag({ content: ".glass-dock .dock-controls { visibility: hidden !important; }" });
            await sleep(300);
            for (const k of ["v", "h"]) {
                clip = clips[k];
                for (const step of ["open", "close"]) {
                    const key = `${schedule}-${k}-${step}`;
                    const box = () => page.evaluate((x) => { const r = document.querySelector(`[data-testid=rail-${x}]`).getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, k);
                    const before = await box();
                    await page.evaluate((x) => { document.querySelector(`[data-testid=rail-${x}]`).style.visibility = "hidden"; }, k);
                    await sleep(100);
                    await shot(page, `${key}-page`);
                    await page.evaluate((x) => { document.querySelector(`[data-testid=rail-${x}]`).style.visibility = ""; }, k);
                    await sleep(200);
                    await shot(page, `${key}-before`);
                    await page.evaluate((x) => (window.__act = x), [k, step]);
                    const runs = await page.evaluate(([f, x, s, seq]) => { window.__rail[s === "open" ? "expand" : "collapse"](x); return (0, eval)(f)(seq); }, [PAUSE, k, step, schedule === "turns"]);
                    const seeks = [];
                    for (const t of [0, 17.5, 35, 52.5, 70, 87.5, 105, 122.5, 140]) {
                        await page.evaluate(([f, x]) => (0, eval)(f)(x), [SEEK, t]);
                        await shot(page, `${key}-t${t}`);
                        seeks.push(t);
                    }
                    await page.evaluate(() => { for (const a of window.__runs) a.finish(); });
                    await sleep(500);
                    await shot(page, `${key}-after`);
                    out[key] = { before, after: await box(), runs, seeks, clip };
                }
            }
            out[`${schedule}-errs`] = errs;
        } finally {
            await page.close();
        }
    }
    return out;
}

async function trig(ctx, tree, touch) {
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

const res = { engine, cells, trees, started: new Date().toISOString(), out: {} };
const launch = engine === "webkit" ? pw.webkit : pw.chromium;
const browser = await launch.launch(engine === "chromium" ? { args: ["--use-angle=metal", "--enable-gpu-rasterization"] } : {});
res.browser = browser.version();
const ctxFor = (reduce, touch = false) => browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: reduce ? "reduce" : "no-preference", hasTouch: touch });
try {
    for (const cell of cells) {
        const variants = cell === "rim" || cell === "rimx" ? [false, true] : cell === "rail" || cell === "pix" ? [true] : engine === "chromium" ? ["mouse", "touch"] : ["mouse"];
        for (const tree of trees) {
            for (const v of variants) {
                const reduce = cell === "trig" ? false : v;
                const ctx = await ctxFor(reduce, v === "touch");
                const key = `${cell}/${tree}/${cell === "trig" ? v : reduce ? "reduce" : "motion"}`;
                try {
                    await route(ctx, tree);
                    if (cell === "rim") res.out[key] = await rim(ctx, tree, reduce);
                    else if (cell === "rimx") res.out[key] = await rimx(ctx, tree, reduce);
                    else if (cell === "rail") res.out[key] = await rail(ctx, tree);
                    else if (cell === "pix") res.out[key] = await pix(ctx, tree, engine);
                    else if (cell === "trig") res.out[key] = await trig(ctx, tree, v === "touch");
                } catch (e) {
                    res.out[key] = { error: String(e && e.stack || e) };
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
