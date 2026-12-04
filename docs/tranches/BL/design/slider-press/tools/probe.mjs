// probe.mjs: the slider press row's readings, off the press page of each built label.
//
//   node probe.mjs <chromium|webkit> <port> <out.json> <label,label...> <cell,cell...>
//
// <port> serves every build under /<label>/ (serve.mjs). One browser per run, a new
// context per reading, each context and the browser closed in finally.
// Cells:
//   ink       1440 with a mouse, light and dark, motion and reduced: slider p hovered, then
//             pressed on its track, dragged along and released. Per frame: data-held, the
//             fill's ink (computed background colour), its transform, its end against the
//             thumb's. Painted: a crop inside the fill at rest, held and after the release.
//   range     1440 with a mouse, light, motion: each end of slider r pressed and released.
//   disabled  1440 with a mouse, light and dark: slider d pressed, held, dragged, released.
//   touch     Chromium at 390 (CDP touch), light and dark: a still finger, then a slide;
//             a vertical swipe; a tap. Also a still finger and a slide on slider d.
//   wtap      WebKit at 390 (taps only), light: a tap on slider p.
//   forced    Chromium at 1440, forced colours: slider p at rest and held.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
if (!engine || !port || !out || !labelArg || !cellArg) {
    console.error("usage: node probe.mjs <chromium|webkit> <port> <out.json> <labels> <cells>");
    process.exit(2);
}
const LABELS = labelArg.split(",");
const CELLS = cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (n) => Math.round(n * 100) / 100;
const r4 = (n) => Math.round(n * 10000) / 10000;

function ctxOpts(vp, { scheme = "light", motion = "no-preference", forced = "none" } = {}) {
    const base = { colorScheme: scheme, reducedMotion: motion, forcedColors: forced };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    return { ...base, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: IPHONE_UA };
}

let LABEL = "";
async function open(ctx, scheme) {
    const page = await ctx.newPage();
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sp=1${scheme === "dark" ? "&dark=1" : ""}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__spReady === true, null, { timeout: 20000 });
    const err = await page.evaluate(() => window.__spError ?? null);
    if (err) throw new Error(`page error: ${err}`);
    await page.evaluate(() => document.querySelector('[data-name="p"]').scrollIntoView({ block: "center" }));
    await sleep(300);
    return page;
}

const rectOf = (page, sel) =>
    page.evaluate((sel) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
    }, sel);
const modelOf = (page, name) =>
    page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), name);
const logOf = (page, name) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sp[n] ?? null)), name);

/** What the slider shows now: data-held, :hover, :active, the fill's ink and transform. */
const stateOf = (page, name) =>
    page.evaluate((n) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const fill = root.querySelector(".slider-range");
        const s = getComputedStyle(fill);
        return {
            held: root.hasAttribute("data-held"),
            hover: root.matches(":hover"),
            active: root.matches(":active"),
            ink: s.backgroundColor,
            transform: s.transform,
        };
    }, name);

/** The mean colour of a crop inside the fill: 16 x (H / 3) px, centred on the track's line
 *  at `at` of the track's width (a place the fill covers at every value the cell takes). */
async function painted(page, name, at) {
    const t = await rectOf(page, `[data-name="${name}"] .slider-track`);
    const w = 16;
    const h = Math.max(2, t.h / 3);
    const clip = { x: t.x + t.w * at - w / 2, y: t.y + t.h / 2 - h / 2, width: w, height: h };
    const png = PNG.sync.read(await page.screenshot({ clip }));
    const sum = [0, 0, 0];
    const n = png.width * png.height;
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) sum[c] += png.data[i * 4 + c];
    return sum.map((v) => Math.round((v / n) * 10) / 10);
}
const dist = (a, b) => r2(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));

/** A per-frame film of slider `name`: held, ink, transform, fill end, thumb end. */
async function startFilm(page, name) {
    await page.evaluate((n) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const fill = root.querySelector(".slider-range");
        const thumbs = root.querySelectorAll(".slider-thumb");
        const thumb = thumbs[thumbs.length - 1];
        const film = { t0: performance.now(), frames: [], stop: false };
        window.__film = film;
        const tick = (now) => {
            const s = getComputedStyle(fill);
            const f = fill.getBoundingClientRect();
            const th = thumb.getBoundingClientRect();
            film.frames.push({ t: r(now - film.t0), held: root.hasAttribute("data-held"), ink: s.backgroundColor, transform: s.transform, fillEnd: f.right, thumbEnd: th.right, fillH: f.height, thumbH: th.height });
            if (!film.stop) requestAnimationFrame(tick);
        };
        const r = (v) => Math.round(v * 10) / 10;
        requestAnimationFrame(tick);
    }, name);
    await page.waitForFunction(() => window.__film.frames.length > 1);
}
const stopFilm = (page) =>
    page.evaluate(() => {
        window.__film.stop = true;
        return window.__film.frames;
    });

/** The film read: the ink at rest, held and after; how many frames the ink took between
 *  its ends on the way in and out, and over how long; every transform; the fill's end
 *  against the thumb's far edge less the 0.25 px tuck, on every held frame. */
function judge(frames) {
    const firstHeld = frames.findIndex((f) => f.held);
    const lastHeld = frames.length - 1 - [...frames].reverse().findIndex((f) => f.held);
    const rest = frames[0].ink;
    const after = frames[frames.length - 1].ink;
    const res = {
        frames: frames.length,
        heldFrames: frames.filter((f) => f.held).length,
        transforms: [...new Set(frames.map((f) => f.transform))],
        rest,
        after,
        afterIsRest: after === rest,
    };
    if (firstHeld < 0) return { ...res, held: null, inksSeen: [...new Set(frames.map((f) => f.ink))].length };
    const held = frames[lastHeld].ink;
    const leg = (from, to, start, end) => {
        // frames from `start` up to `end`: those whose ink is neither end's, and the time
        // from the leg's start to the first frame that reads its end
        const seg = frames.slice(start, end);
        const between = seg.filter((f) => f.ink !== from && f.ink !== to).length;
        const reach = seg.findIndex((f) => f.ink === to);
        return { between, ms: reach < 0 ? null : r2(seg[reach].t - frames[start].t) };
    };
    const heldSeg = frames.slice(firstHeld, lastHeld + 1);
    const dev = (f) => f.fillEnd - (f.thumbEnd - 0.25);
    return {
        ...res,
        held,
        heldIsRest: held === rest,
        in: leg(rest, held, firstHeld, lastHeld + 1),
        out: leg(held, after, lastHeld + 1, frames.length),
        heldEndOffMax: r4(Math.max(...heldSeg.map((f) => Math.abs(dev(f))))),
        heldHeightOffMax: r4(Math.max(...heldSeg.map((f) => Math.abs(f.fillH - f.thumbH)))),
        allEndOffMax: r4(Math.max(...frames.map((f) => Math.abs(dev(f))))),
    };
}

const CELL = {
    async ink(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["no-preference", "reduce"]) {
                const ctx = await browser.newContext(ctxOpts("1440", { scheme, motion }));
                try {
                    const page = await open(ctx, scheme);
                    const t = await rectOf(page, '[data-name="p"] .slider-track');
                    const y = t.y + t.h / 2;
                    await page.mouse.move(t.x + t.w * 0.65, y);
                    await sleep(400);
                    const restPaint = await painted(page, "p", 0.2);
                    const restState = await stateOf(page, "p");
                    await startFilm(page, "p");
                    await page.mouse.down();
                    await sleep(150);
                    for (let i = 1; i <= 12; i++) {
                        await page.mouse.move(t.x + t.w * (0.65 + i * 0.015), y);
                        await sleep(16);
                    }
                    for (let i = 11; i >= 0; i--) {
                        await page.mouse.move(t.x + t.w * (0.65 + i * 0.015), y);
                        await sleep(16);
                    }
                    await sleep(400);
                    const heldState = await stateOf(page, "p");
                    const heldPaint = await painted(page, "p", 0.2);
                    await page.mouse.up();
                    await sleep(700);
                    const afterState = await stateOf(page, "p");
                    const afterPaint = await painted(page, "p", 0.2);
                    const film = judge(await stopFilm(page));
                    res[`${scheme}/${motion}`] = {
                        film,
                        states: { rest: restState, held: heldState, after: afterState },
                        painted: { rest: restPaint, held: heldPaint, after: afterPaint, heldFromRest: dist(restPaint, heldPaint), afterFromRest: dist(restPaint, afterPaint) },
                        model: await modelOf(page, "p"),
                    };
                } finally {
                    await ctx.close();
                }
            }
        }
        return res;
    },
    async range(browser) {
        const res = {};
        const ctx = await browser.newContext(ctxOpts("1440"));
        try {
            const page = await open(ctx, "light");
            await page.evaluate(() => document.querySelector('[data-name="r"]').scrollIntoView({ block: "center" }));
            await sleep(300);
            for (const [end, idx] of [["lower", 0], ["upper", 1]]) {
                const th = await page.evaluate((i) => {
                    const r = document.querySelectorAll('[data-name="r"] .slider-thumb')[i].getBoundingClientRect();
                    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
                }, idx);
                await page.mouse.move(th.x, th.y);
                await sleep(300);
                const rest = { state: await stateOf(page, "r"), paint: await painted(page, "r", 0.45) };
                await page.mouse.down();
                await sleep(400);
                const held = { state: await stateOf(page, "r"), paint: await painted(page, "r", 0.45) };
                await page.mouse.up();
                await sleep(600);
                const after = { state: await stateOf(page, "r"), paint: await painted(page, "r", 0.45) };
                res[end] = { rest, held, after, heldFromRest: dist(rest.paint, held.paint), afterFromRest: dist(rest.paint, after.paint) };
                await page.mouse.move(th.x, th.y + 200);
                await sleep(400);
            }
            res.model = await modelOf(page, "r");
        } finally {
            await ctx.close();
        }
        return res;
    },
    async disabled(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(ctxOpts("1440", { scheme }));
            try {
                const page = await open(ctx, scheme);
                await page.evaluate(() => document.querySelector('[data-name="d"]').scrollIntoView({ block: "center" }));
                await sleep(300);
                const t = await rectOf(page, '[data-name="d"] .slider-track');
                const y = t.y + t.h / 2;
                await page.mouse.move(t.x + t.w * 0.7, y);
                await sleep(300);
                const restPaint = await painted(page, "d", 0.2);
                await startFilm(page, "d");
                await page.mouse.down();
                for (let i = 1; i <= 8; i++) {
                    await page.mouse.move(t.x + t.w * (0.7 + i * 0.02), y);
                    await sleep(16);
                }
                await sleep(400);
                const heldState = await stateOf(page, "d");
                const heldPaint = await painted(page, "d", 0.2);
                await page.mouse.up();
                await sleep(500);
                const film = judge(await stopFilm(page));
                res[scheme] = {
                    heldState,
                    inksSeen: [...new Set((await page.evaluate(() => window.__film.frames)).map((f) => f.ink))].length,
                    film: { heldFrames: film.heldFrames, transforms: film.transforms, rest: film.rest, after: film.after, afterIsRest: film.afterIsRest },
                    painted: { rest: restPaint, held: heldPaint, heldFromRest: dist(restPaint, heldPaint) },
                    model: await modelOf(page, "d"),
                    log: await logOf(page, "d"),
                };
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    async touch(browser) {
        if (engine !== "chromium") return { skipped: "CDP touch is Chromium's" };
        const res = {};
        const touchAt = async (cdp, type, x, y) =>
            cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
        for (const scheme of ["light", "dark"]) {
            const r = {};
            // A still finger on p's track, then a slide along it, then the lift.
            for (const name of ["p", "d"]) {
                const ctx = await browser.newContext(ctxOpts("390", { scheme }));
                try {
                    const page = await open(ctx, scheme);
                    await page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), name);
                    await sleep(300);
                    const cdp = await ctx.newCDPSession(page);
                    const t = await rectOf(page, `[data-name="${name}"] .slider-track`);
                    const x = t.x + t.w * 0.7;
                    const y = t.y + t.h / 2;
                    const rest = await stateOf(page, name);
                    const restPaint = await painted(page, name, 0.2);
                    await touchAt(cdp, "touchStart", x, y);
                    await sleep(400);
                    const still = await stateOf(page, name);
                    const stillPaint = await painted(page, name, 0.2);
                    for (let i = 1; i <= 10; i++) {
                        await sleep(16);
                        await touchAt(cdp, "touchMove", x - i * 5, y);
                    }
                    await sleep(400);
                    const sliding = await stateOf(page, name);
                    const slidingPaint = await painted(page, name, 0.2);
                    await touchAt(cdp, "touchEnd");
                    await sleep(600);
                    const after = await stateOf(page, name);
                    const afterPaint = await painted(page, name, 0.2);
                    r[`still-then-slide/${name}`] = {
                        rest,
                        still,
                        sliding,
                        after,
                        painted: { rest: restPaint, still: stillPaint, sliding: slidingPaint, after: afterPaint, stillFromRest: dist(restPaint, stillPaint), slidingFromRest: dist(restPaint, slidingPaint), afterFromRest: dist(restPaint, afterPaint) },
                        model: await modelOf(page, name),
                    };
                } finally {
                    await ctx.close();
                }
            }
            // A vertical swipe from p's track: the page scrolls and the slider shows nothing.
            {
                const ctx = await browser.newContext(ctxOpts("390", { scheme }));
                try {
                    const page = await open(ctx, scheme);
                    const cdp = await ctx.newCDPSession(page);
                    const t = await rectOf(page, '[data-name="p"] .slider-track');
                    const x = t.x + t.w * 0.7;
                    const y = t.y + t.h / 2;
                    const rest = await stateOf(page, "p");
                    const sy0 = await page.evaluate(() => scrollY);
                    await startFilm(page, "p");
                    await touchAt(cdp, "touchStart", x, y);
                    for (let i = 1; i <= 12; i++) {
                        await sleep(16);
                        await touchAt(cdp, "touchMove", x + i * 0.25, y - i * 13);
                    }
                    await sleep(16);
                    await touchAt(cdp, "touchEnd");
                    await sleep(700);
                    const frames = await stopFilm(page);
                    const after = await stateOf(page, "p");
                    r.swipe = {
                        scrolled: r2((await page.evaluate(() => scrollY)) - sy0),
                        heldFrames: frames.filter((f) => f.held).length,
                        inksSeen: [...new Set(frames.map((f) => f.ink))],
                        transforms: [...new Set(frames.map((f) => f.transform))],
                        rest,
                        after,
                        afterIsRest: after.ink === rest.ink && !after.held,
                        model: await modelOf(page, "p"),
                        log: await logOf(page, "p"),
                    };
                } finally {
                    await ctx.close();
                }
            }
            // A tap on p's track: the value is set once and nothing stays.
            {
                const ctx = await browser.newContext(ctxOpts("390", { scheme }));
                try {
                    const page = await open(ctx, scheme);
                    const t = await rectOf(page, '[data-name="p"] .slider-track');
                    const rest = await stateOf(page, "p");
                    const restPaint = await painted(page, "p", 0.2);
                    await startFilm(page, "p");
                    const t0 = Date.now();
                    await page.touchscreen.tap(t.x + t.w * 0.7, t.y + t.h / 2);
                    const reads = {};
                    for (const ms of [60, 660, 2160]) {
                        await sleep(Math.max(0, ms - (Date.now() - t0)));
                        reads[ms] = await stateOf(page, "p");
                    }
                    const frames = await stopFilm(page);
                    const afterPaint = await painted(page, "p", 0.2);
                    r.tap = {
                        rest,
                        reads,
                        heldFrames: frames.filter((f) => f.held).length,
                        inksSeen: [...new Set(frames.map((f) => f.ink))],
                        afterIsRest: Object.values(reads).every((s) => s.ink === rest.ink && !s.held),
                        painted: { rest: restPaint, after: afterPaint, afterFromRest: dist(restPaint, afterPaint) },
                        model: await modelOf(page, "p"),
                        log: await logOf(page, "p"),
                    };
                } finally {
                    await ctx.close();
                }
            }
            res[scheme] = r;
        }
        return res;
    },
    async wtap(browser) {
        const ctx = await browser.newContext(ctxOpts("390"));
        try {
            const page = await open(ctx, "light");
            const t = await rectOf(page, '[data-name="p"] .slider-track');
            const rest = await stateOf(page, "p");
            await startFilm(page, "p");
            await page.touchscreen.tap(t.x + t.w * 0.7, t.y + t.h / 2);
            await sleep(660);
            const frames = await stopFilm(page);
            const after = await stateOf(page, "p");
            return {
                rest,
                after,
                heldFrames: frames.filter((f) => f.held).length,
                inksSeen: [...new Set(frames.map((f) => f.ink))],
                afterIsRest: after.ink === rest.ink && !after.held,
                model: await modelOf(page, "p"),
            };
        } finally {
            await ctx.close();
        }
    },
    // PNG crops of slider p at rest, held (after the step has settled) and after the
    // release, light and dark, with motion, saved beside the JSON as <out>-<label>-<scheme>-<state>.png.
    async shots(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(ctxOpts("1440", { scheme }));
            try {
                const page = await open(ctx, scheme);
                const root = await rectOf(page, '[data-name="p"] .glass-slider');
                const t = await rectOf(page, '[data-name="p"] .slider-track');
                const clip = { x: root.x - 12, y: root.y - 12, width: root.w + 24, height: root.h + 24 };
                const y = t.y + t.h / 2;
                const save = async (state) => {
                    const file = out.replace(/\.json$/, `-${LABEL}-${scheme}-${state}.png`);
                    writeFileSync(file, await page.screenshot({ clip }));
                    return file.split("/").pop();
                };
                await page.mouse.move(t.x + t.w * 0.65, y);
                await sleep(400);
                const rest = await save("rest");
                await page.mouse.down();
                await sleep(500);
                const held = await save("held");
                await page.mouse.up();
                await sleep(600);
                const after = await save("after");
                res[scheme] = { rest, held, after };
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    async forced(browser) {
        if (engine !== "chromium") return { skipped: "forced colours emulation is Chromium's" };
        const ctx = await browser.newContext(ctxOpts("1440", { forced: "active" }));
        try {
            const page = await open(ctx, "light");
            const t = await rectOf(page, '[data-name="p"] .slider-track');
            const y = t.y + t.h / 2;
            await page.mouse.move(t.x + t.w * 0.65, y);
            await sleep(300);
            const rest = { state: await stateOf(page, "p"), paint: await painted(page, "p", 0.2) };
            await page.mouse.down();
            await sleep(500);
            const held = { state: await stateOf(page, "p"), paint: await painted(page, "p", 0.2) };
            await page.mouse.up();
            await sleep(500);
            const after = { state: await stateOf(page, "p"), paint: await painted(page, "p", 0.2) };
            const system = await page.evaluate(() => {
                const el = document.createElement("span");
                el.style.cssText = "background-color: Highlight";
                document.body.append(el);
                const c = getComputedStyle(el).backgroundColor;
                el.remove();
                return c;
            });
            return { highlight: system, rest, held, after, heldFromRest: dist(rest.paint, held.paint) };
        } finally {
            await ctx.close();
        }
    },
};

const launcher = engine === "webkit" ? webkit : chromium;
const browser = await launcher.launch({ headless: true });
const result = { engine, version: browser.version(), at: new Date().toISOString(), labels: {} };
try {
    for (const label of LABELS) {
        LABEL = label;
        result.labels[label] = {};
        for (const cell of CELLS) {
            const t0 = Date.now();
            try {
                result.labels[label][cell] = await CELL[cell](browser);
            } catch (e) {
                result.labels[label][cell] = { error: String(e?.stack ?? e) };
            }
            console.log(`${engine} ${label} ${cell} ${Date.now() - t0} ms`);
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
