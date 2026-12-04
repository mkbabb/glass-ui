// probe.mjs <engine> <port> <out.json> <labels> <cells>: the critic's readings off the
// built page (/<label>/?cr=1[&dark=1]). One browser per run, a new context per reading, each
// context and the browser closed in finally. Cells:
//   ink      p, 1440, a mouse: hover, press on the track, hold, drag out and back, release;
//            every frame the fill's ink, transform and end against the thumb, and painted crops
//   seam     v (the thumb paints the fill's colour): the painted thumb against the painted fill,
//            hovered at rest and held
//   vert     x (vertical): the ink and the fill's end against the thumb while held
//   range    r: each end pressed in turn
//   disabled d: a press; m: held, then disabled under the hand, then released
//   right    p: a right-button press and release
//   tint     k (motion only): a script changes the range colour at rest; the ink's clock
//   touch    Chromium only, 390, CDP touch: a vertical swipe from the track, a tap, a still
//            finger then a slide
//   forced   Chromium only, forced colours: p pressed
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const [engineName, port, out, labelsArg, cellsArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const cells = new Set(cellsArg.split(","));
const engine = engineName === "webkit" ? pw.webkit : pw.chromium;
const results = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function painted(buf) {
    const png = PNG.sync.read(buf);
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < png.data.length; i += 4) { r += png.data[i]; g += png.data[i + 1]; b += png.data[i + 2]; n++; }
    return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

async function open(browser, label, scheme, motion, extra = {}) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: motion, colorScheme: scheme, ...extra });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`);
    await page.waitForFunction(() => window.__crReady === true || window.__crError, null, { timeout: 60000 });
    const err = await page.evaluate(() => window.__crError);
    if (err) throw new Error(err);
    return { ctx, page, errors };
}

async function scrollTo(page, name) {
    await page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), name);
    await sleep(150);
}

async function startFilm(page, name, vertical = false) {
    await page.evaluate(({ n, vertical }) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const fill = root.querySelector(".slider-range");
        const thumbs = [...root.querySelectorAll(".slider-thumb")];
        const film = { t0: performance.now(), frames: [], stop: false };
        window.__film = film;
        const tick = (now) => {
            const cs = getComputedStyle(fill);
            const f = fill.getBoundingClientRect();
            // The far end: the end the fill grows to. For a horizontal LTR scrubber, its right
            // edge against the last thumb's right edge less the tuck; vertical, its top against
            // the thumb's top plus the tuck.
            const th = thumbs[thumbs.length - 1].getBoundingClientRect();
            const end = vertical ? f.top - (th.top + 0.25) : f.right - (th.right - 0.25);
            film.frames.push({
                t: now - film.t0,
                ink: cs.backgroundColor,
                tf: cs.transform,
                held: root.hasAttribute("data-held"),
                end,
                h: vertical ? f.width - th.width : f.height - th.height,
                thumb: getComputedStyle(thumbs[thumbs.length - 1]).backgroundColor,
            });
            if (!film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, { n: name, vertical });
}
async function stopFilm(page) {
    return page.evaluate(() => { window.__film.stop = true; return window.__film.frames; });
}
function runsOf(frames, key = "ink") {
    const runs = [];
    for (const f of frames) {
        const last = runs[runs.length - 1];
        if (last && last.v === f[key]) last.n++;
        else runs.push({ v: f[key], n: 1 });
    }
    return runs;
}
function summarize(frames) {
    const held = frames.filter((f) => f.held);
    const runs = runsOf(frames);
    const rest = frames[0]?.ink, last = frames[frames.length - 1]?.ink;
    const heldInks = [...new Set(held.map((f) => f.ink))];
    // The settled held ink is the most common ink on held frames.
    const counts = {};
    for (const f of held) counts[f.ink] = (counts[f.ink] ?? 0) + 1;
    const heldInk = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
    // Between: frames whose ink is neither rest nor the settled held ink.
    const between = frames.filter((f) => f.ink !== rest && f.ink !== heldInk).length;
    // Clocks: from the first held frame to the first frame at the settled held ink; and from the
    // first frame after the hold to the first frame back at rest.
    const i0 = frames.findIndex((f) => f.held);
    const i1 = frames.findIndex((f, i) => i >= i0 && f.ink === heldInk);
    const j0 = frames.findIndex((f, i) => i > i0 && !f.held);
    const j1 = frames.findIndex((f, i) => i >= j0 && f.ink === rest);
    return {
        frames: frames.length,
        heldFrames: held.length,
        runs: runs.length <= 6 ? runs : `${runs.length} runs`,
        rest, heldInk, after: last, afterEqualsRest: last === rest,
        between,
        stepIn: i0 >= 0 && i1 >= 0 ? Math.round(frames[i1].t - frames[i0].t) : null,
        stepOut: j0 >= 0 && j1 >= 0 ? Math.round(frames[j1].t - frames[j0].t) : null,
        transforms: [...new Set(frames.map((f) => f.tf))],
        maxEndOffHeld: held.length ? Math.max(...held.map((f) => Math.abs(f.end))) : null,
        maxEndOffAll: Math.max(...frames.map((f) => Math.abs(f.end))),
        maxCrossOff: Math.max(...frames.map((f) => Math.abs(f.h))),
        heldInks: heldInks.length,
    };
}
async function crop(page, name, which) {
    const box = await page.evaluate(({ n, which }) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const el = root.querySelector(which === "thumb" ? ".slider-thumb" : ".slider-range");
        const r = el.getBoundingClientRect();
        const th = root.querySelector(".slider-thumb").getBoundingClientRect();
        if (which === "thumb") return { x: r.x + r.width / 2 - 3, y: r.y + r.height / 2 - 3, width: 6, height: 6 };
        // inside the fill, well before the thumb
        return { x: Math.max(r.x + r.height, th.x - 40), y: r.y + r.height / 2 - 3, width: 16, height: 6 };
    }, { n: name, which });
    return painted(await page.screenshot({ clip: box }));
}

async function cellInk(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "p");
        const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
        const y = box.y + box.height / 2;
        await page.mouse.move(box.x + box.width * 0.7, y);
        await sleep(400);
        const pRest = await crop(page, "p", "fill");
        await startFilm(page, "p");
        await sleep(100);
        await page.mouse.move(box.x + box.width * 0.6, y);
        await page.mouse.down();
        await sleep(500);
        const pHeld = await crop(page, "p", "fill");
        for (let i = 1; i <= 10; i++) { await page.mouse.move(box.x + box.width * (0.6 + i * 0.02), y); await sleep(16); }
        for (let i = 9; i >= 0; i--) { await page.mouse.move(box.x + box.width * (0.6 + i * 0.02), y); await sleep(16); }
        await sleep(200);
        await page.mouse.up();
        await sleep(700);
        const frames = await stopFilm(page);
        const pAfter = await crop(page, "p", "fill");
        return { cell: "ink", label, scheme, motion, ...summarize(frames), painted: { rest: pRest, held: pHeld, after: pAfter, dHeld: +dist(pRest, pHeld).toFixed(1), dAfter: +dist(pRest, pAfter).toFixed(1) }, errors };
    } finally { await ctx.close(); }
}

async function cellSeam(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "v");
        const tb = await page.locator('[data-name="v"] .slider-thumb').boundingBox();
        await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await sleep(450);
        const read = async () => page.evaluate(() => {
            const root = document.querySelector('[data-name="v"] .glass-slider');
            return { held: root.hasAttribute("data-held"), fill: getComputedStyle(root.querySelector(".slider-range")).backgroundColor, thumb: getComputedStyle(root.querySelector(".slider-thumb")).backgroundColor };
        });
        const rest = { ...(await read()), fillPaint: await crop(page, "v", "fill"), thumbPaint: await crop(page, "v", "thumb") };
        await page.mouse.down();
        await sleep(500);
        const held = { ...(await read()), fillPaint: await crop(page, "v", "fill"), thumbPaint: await crop(page, "v", "thumb") };
        await page.mouse.up();
        await sleep(500);
        rest.seam = +dist(rest.fillPaint, rest.thumbPaint).toFixed(1);
        held.seam = +dist(held.fillPaint, held.thumbPaint).toFixed(1);
        return { cell: "seam", label, scheme, motion, rest, held, errors };
    } finally { await ctx.close(); }
}

async function cellVert(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "x");
        const tb = await page.locator('[data-name="x"] .slider-thumb').boundingBox();
        await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await sleep(300);
        await startFilm(page, "x", true);
        await sleep(80);
        await page.mouse.down();
        await sleep(300);
        for (let i = 1; i <= 8; i++) { await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2 - i * 4); await sleep(16); }
        await sleep(300);
        await page.mouse.up();
        await sleep(600);
        return { cell: "vert", label, scheme, motion, ...summarize(await stopFilm(page)), errors };
    } finally { await ctx.close(); }
}

async function cellRange(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "r");
        const ends = [];
        for (const i of [0, 1]) {
            const tb = await page.locator('[data-name="r"] .slider-thumb').nth(i).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
            await sleep(400);
            await startFilm(page, "r");
            await sleep(60);
            await page.mouse.down();
            await sleep(450);
            await page.mouse.up();
            await sleep(600);
            const s = summarize(await stopFilm(page));
            ends.push({ end: i, heldFrames: s.heldFrames, rest: s.rest, heldInk: s.heldInk, afterEqualsRest: s.afterEqualsRest, transforms: s.transforms, runs: s.runs });
        }
        return { cell: "range", label, scheme, motion, ends, errors };
    } finally { await ctx.close(); }
}

async function cellDisabled(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "d");
        const db = await page.locator('[data-name="d"] .glass-slider').boundingBox();
        await page.mouse.move(db.x + db.width * 0.6, db.y + db.height / 2);
        await sleep(300);
        await startFilm(page, "d");
        await sleep(60);
        await page.mouse.down();
        await sleep(400);
        const active = await page.evaluate(() => document.querySelector('[data-name="d"] .glass-slider').matches(":active"));
        await page.mouse.up();
        await sleep(400);
        const d = summarize(await stopFilm(page));
        // m: held, disabled under the hand, released
        await scrollTo(page, "m");
        const mb = await page.locator('[data-name="m"] .glass-slider').boundingBox();
        await page.mouse.move(mb.x + mb.width * 0.6, mb.y + mb.height / 2);
        await sleep(300);
        await startFilm(page, "m");
        await sleep(60);
        await page.mouse.down();
        await sleep(400);
        await page.evaluate(() => window.__crDisableM(true));
        await sleep(400);
        await page.mouse.up();
        await sleep(600);
        const m = summarize(await stopFilm(page));
        const mState = await page.evaluate(() => { const r = document.querySelector('[data-name="m"] .glass-slider'); return { held: r.hasAttribute("data-held"), disabled: r.hasAttribute("data-disabled") }; });
        await page.evaluate(() => window.__crDisableM(false));
        const log = await page.evaluate(() => window.__cr);
        return { cell: "disabled", label, scheme, motion, d: { active, heldFrames: d.heldFrames, runs: d.runs, transforms: d.transforms, log: log.d ?? null }, m: { heldFrames: m.heldFrames, runs: m.runs, afterEqualsRest: m.afterEqualsRest, state: mState }, errors };
    } finally { await ctx.close(); }
}

async function cellRight(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "p");
        const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
        await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2);
        await sleep(300);
        await startFilm(page, "p");
        await sleep(60);
        await page.mouse.down({ button: "right" });
        await sleep(400);
        await page.mouse.up({ button: "right" });
        await sleep(500);
        const s = summarize(await stopFilm(page));
        const log = await page.evaluate(() => window.__cr.p ?? null);
        return { cell: "right", label, scheme, motion, heldFrames: s.heldFrames, runs: s.runs, afterEqualsRest: s.afterEqualsRest, log, errors };
    } finally { await ctx.close(); }
}

async function cellTint(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "k");
        await page.mouse.move(5, 5);
        await sleep(300);
        await startFilm(page, "k");
        await sleep(80);
        await page.evaluate(() => window.__crSetTint("oklch(0.6 0.2 260)"));
        await sleep(600);
        const frames = await stopFilm(page);
        const first = frames[0].ink, last = frames[frames.length - 1].ink;
        const i0 = frames.findIndex((f) => f.ink !== first);
        const i1 = frames.findIndex((f, i) => i > i0 && f.ink === last);
        return { cell: "tint", label, scheme, motion, first, last, between: frames.filter((f) => f.ink !== first && f.ink !== last).length, clock: i0 >= 0 && i1 >= 0 ? Math.round(frames[i1].t - frames[i0 - 1 >= 0 ? i0 - 1 : 0].t) : null, sample: frames.slice(i0, i0 + 40).filter((_, i) => i % 3 === 0).map((f) => f.ink), errors };
    } finally { await ctx.close(); }
}

async function touchCtx(browser, label, scheme, motion) {
    return open(browser, label, scheme, motion, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
}
async function cellTouch(browser, label, scheme, motion) {
    const res = { cell: "touch", label, scheme, motion };
    // swipe
    {
        const { ctx, page } = await touchCtx(browser, label, scheme, motion);
        try {
            await scrollTo(page, "p");
            const cdp = await ctx.newCDPSession(page);
            const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
            const x = box.x + box.width * 0.5, y = box.y + box.height / 2;
            const sy0 = await page.evaluate(() => scrollY);
            await startFilm(page, "p");
            await sleep(60);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            for (let i = 1; i <= 12; i++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - i * 18 }] }); await sleep(16); }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(700);
            const s = summarize(await stopFilm(page));
            res.swipe = { scrolled: (await page.evaluate(() => scrollY)) - sy0, heldFrames: s.heldFrames, runs: s.runs, afterEqualsRest: s.afterEqualsRest, log: await page.evaluate(() => window.__cr.p ?? null) };
        } finally { await ctx.close(); }
    }
    // tap
    {
        const { ctx, page } = await touchCtx(browser, label, scheme, motion);
        try {
            await scrollTo(page, "p");
            const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
            await startFilm(page, "p");
            await sleep(60);
            await page.touchscreen.tap(box.x + box.width * 0.7, box.y + box.height / 2);
            await sleep(900);
            const s = summarize(await stopFilm(page));
            res.tap = { heldFrames: s.heldFrames, runs: s.runs, afterEqualsRest: s.afterEqualsRest, log: await page.evaluate(() => window.__cr.p ?? null) };
        } finally { await ctx.close(); }
    }
    // a still finger, then a slide, then the lift
    {
        const { ctx, page } = await touchCtx(browser, label, scheme, motion);
        try {
            await scrollTo(page, "p");
            const cdp = await ctx.newCDPSession(page);
            const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
            const x = box.x + box.width * 0.3, y = box.y + box.height / 2;
            await startFilm(page, "p");
            await sleep(60);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            await sleep(400);
            const still = await page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), ink: getComputedStyle(r.querySelector(".slider-range")).backgroundColor }; });
            for (let i = 1; i <= 10; i++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + i * 5, y }] }); await sleep(16); }
            await sleep(400);
            const sliding = await page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), ink: getComputedStyle(r.querySelector(".slider-range")).backgroundColor }; });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(700);
            const s = summarize(await stopFilm(page));
            res.slide = { still, sliding, rest: s.rest, after: s.after, afterEqualsRest: s.afterEqualsRest, transforms: s.transforms, maxEndOffHeld: s.maxEndOffHeld };
        } finally { await ctx.close(); }
    }
    return res;
}

async function cellForced(browser, label, scheme) {
    const { ctx, page, errors } = await open(browser, label, scheme, "no-preference", { forcedColors: "active" });
    try {
        await scrollTo(page, "p");
        const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
        await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2);
        await sleep(300);
        const ink = () => page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), ink: getComputedStyle(r.querySelector(".slider-range")).backgroundColor }; });
        const rest = await ink();
        const pr = await crop(page, "p", "fill");
        await page.mouse.down();
        await sleep(450);
        const held = await ink();
        const ph = await crop(page, "p", "fill");
        await page.mouse.up();
        await sleep(450);
        const thumbHeld = await (async () => { await page.mouse.down(); await sleep(300); const t = await page.evaluate(() => getComputedStyle(document.querySelector('[data-name="p"] .slider-thumb')).backgroundColor); await page.mouse.up(); return t; })();
        return { cell: "forced", label, scheme, rest, held, after: await ink(), thumbHeld, painted: { rest: pr, held: ph, d: +dist(pr, ph).toFixed(1) }, errors };
    } finally { await ctx.close(); }
}


async function cellDthumb(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "p");
        const tb = await page.locator('[data-name="p"] .slider-thumb').boundingBox();
        await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await sleep(400);
        const bg = () => page.evaluate(() => getComputedStyle(document.querySelector('[data-name="p"] .slider-thumb')).backgroundColor);
        const rest = { bg: await bg(), paint: await crop(page, "p", "thumb") };
        await page.mouse.down();
        await sleep(450);
        const held = { bg: await bg(), paint: await crop(page, "p", "thumb") };
        await page.mouse.up();
        await sleep(450);
        return { cell: "dthumb", label, scheme, motion, rest, held, d: +dist(rest.paint, held.paint).toFixed(1), errors };
    } finally { await ctx.close(); }
}

const browser = await engine.launch({ headless: true });
try {
    for (const label of labels) {
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["no-preference", "reduce"]) {
                const run = async (name, fn) => {
                    if (!cells.has(name)) return;
                    try { results.push(await fn(browser, label, scheme, motion)); }
                    catch (e) { results.push({ cell: name, label, scheme, motion, error: String(e).slice(0, 400) }); }
                };
                await run("ink", cellInk);
                await run("seam", cellSeam);
                await run("vert", cellVert);
                await run("range", cellRange);
                await run("disabled", cellDisabled);
                await run("right", cellRight);
                await run("dthumb", cellDthumb);
                if (motion === "no-preference") await run("tint", cellTint);
                if (engineName === "chromium") await run("touch", cellTouch);
            }
            if (engineName === "chromium" && cells.has("forced")) {
                try { results.push(await cellForced(browser, label, scheme)); }
                catch (e) { results.push({ cell: "forced", label, scheme, error: String(e).slice(0, 400) }); }
            }
            writeFileSync(out, JSON.stringify(results, null, 1));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(`wrote ${results.length} readings to ${out}`);
