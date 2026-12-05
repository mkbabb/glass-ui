// probe.mjs <engine> <port> <out.json> <labels> <cells>: the press row's round 3 readings off
// the built page (/<label>/?cr=1[&dark=1]), at 1440 with a mouse unless named. "The plate" is
// a part's `::before` background colour, where the cure lays the press; "the ink" of the fill
// is its painted colour. One browser per run, a new context per reading, each closed in
// finally; every step that can hang races a timeout. Cells, light and dark, motion and
// reduced:
//   ink       p: the fill's plate and transform on every frame of a press, a short drag and the
//             release; its far end against the thumb; painted fill at rest, held and after;
//             the step's clocks
//   vert      x: the same on the vertical scrubber
//   range     r: each end pressed and released
//   disabled  d pressed; m disabled under the hand, then released
//   thumbs    p (glass's thumb), v (the fill's colour), g (a colour of its own), t (fourier's
//             row with no hue), i (an image by a site rule): the thumb's own computed
//             background, its plate, painted thumb and fill at rest, held 500 ms and after
//   seamfilm  v: on every frame, the fill's plate against the thumb's plate, and the painted
//             seam drawn on a canvas from each part's colour with its plate laid over
//   right     p: a right-button press
//   ctrl      p: a Control-click; ctrlCancel: the same on a page that cancels the menu
//   tint      k: a host's range colour changed at rest (with motion only)
//   mixink    p, v, t and a range end held with html's --foreground set to a color-mix
//   touch     (Chromium) p at 390 by CDP touch: a swipe, a tap, a still finger then a slide
//   forced    (Chromium) p and v under forced colours, light and dark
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
const race = (p, ms, what) => Promise.race([p, sleep(ms).then(() => { throw new Error(`${what}: no answer in ${ms} ms`); })]);

function painted(buf) {
    const png = PNG.sync.read(buf);
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < png.data.length; i += 4) { r += png.data[i]; g += png.data[i + 1]; b += png.data[i + 2]; n++; }
    return [+(r / n).toFixed(1), +(g / n).toFixed(1), +(b / n).toFixed(1)];
}
const dist = (a, b) => +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(1);

async function open(browser, label, scheme, motion, extra = {}) {
    const ctx = await race(browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: motion, colorScheme: scheme, ...extra }), 20000, "newContext");
    const page = await race(ctx.newPage(), 20000, "newPage");
    const errors = [];
    let crashed = false;
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    page.on("crash", () => { crashed = true; });
    await race(page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`), 30000, "goto");
    await race(page.waitForFunction(() => window.__crReady === true || window.__crError, null, { timeout: 60000 }), 65000, "ready");
    const err = await page.evaluate(() => window.__crError);
    if (err) throw new Error(err);
    return { ctx, page, errors, crashed: () => crashed };
}
async function scrollTo(page, name) {
    await race(page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), name), 10000, "scroll");
    await sleep(150);
}

// The film: on every frame, the fill's plate and transform, data-held, the far end against the
// last thumb, the cross-axis size against the thumb's, and the last thumb's plate.
async function startFilm(page, name, vertical = false) {
    await page.evaluate(({ n, vertical }) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const fill = root.querySelector(".slider-range");
        const thumbs = [...root.querySelectorAll(".slider-thumb")];
        const film = { t0: performance.now(), frames: [], stop: false };
        window.__film = film;
        const tick = (now) => {
            const f = fill.getBoundingClientRect();
            const last = thumbs[thumbs.length - 1];
            const th = last.getBoundingClientRect();
            const end = vertical ? f.top - (th.top + 0.25) : f.right - (th.right - 0.25);
            film.frames.push({
                t: now - film.t0,
                ink: getComputedStyle(fill, "::before").backgroundColor,
                fillBg: getComputedStyle(fill).backgroundColor,
                tf: getComputedStyle(fill).transform,
                held: root.hasAttribute("data-held"),
                end,
                h: vertical ? f.width - th.width : f.height - th.height,
                thumbPlate: getComputedStyle(last, "::before").backgroundColor,
            });
            if (!film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, { n: name, vertical });
}
const stopFilm = (page) => page.evaluate(() => { window.__film.stop = true; return window.__film.frames; });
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
    const counts = {};
    for (const f of held) counts[f.ink] = (counts[f.ink] ?? 0) + 1;
    const heldInk = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
    const i0 = frames.findIndex((f) => f.held);
    const i1 = frames.findIndex((f, i) => i >= i0 && f.ink === heldInk);
    const j0 = frames.findIndex((f, i) => i > i0 && !f.held);
    const j1 = frames.findIndex((f, i) => i >= j0 && f.ink === rest);
    return {
        frames: frames.length,
        heldFrames: held.length,
        runs: runs.length <= 6 ? runs : `${runs.length} runs`,
        rest, heldInk, after: last, afterEqualsRest: last === rest,
        between: frames.filter((f) => f.ink !== rest && f.ink !== heldInk).length,
        stepIn: i0 >= 0 && i1 >= 0 ? Math.round(frames[i1].t - frames[i0].t) : null,
        stepOut: j0 >= 0 && j1 >= 0 ? Math.round(frames[j1].t - frames[j0].t) : null,
        transforms: [...new Set(frames.map((f) => f.tf))],
        fillBgs: [...new Set(frames.map((f) => f.fillBg))].length,
        maxEndOffHeld: held.length ? +Math.max(...held.map((f) => Math.abs(f.end))).toFixed(4) : null,
        maxEndOffAll: +Math.max(...frames.map((f) => Math.abs(f.end))).toFixed(4),
        maxCrossOff: +Math.max(...frames.map((f) => Math.abs(f.h))).toFixed(4),
    };
}
async function crop(page, name, which) {
    const box = await page.evaluate(({ n, which }) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const el = root.querySelector(which === "thumb" ? ".slider-thumb" : ".slider-range");
        const r = el.getBoundingClientRect();
        const th = root.querySelector(".slider-thumb").getBoundingClientRect();
        if (which === "thumb") return { x: r.x + r.width / 2 - 3, y: r.y + r.height / 2 - 3, width: 6, height: 6 };
        return { x: Math.max(r.x + r.height, th.x - 40), y: r.y + r.height / 2 - 3, width: 16, height: 6 };
    }, { n: name, which });
    return painted(await race(page.screenshot({ clip: box }), 15000, "shot"));
}
const heldOf = (page, n) => page.evaluate((n) => document.querySelector(`[data-name="${n}"] .glass-slider`).hasAttribute("data-held"), n);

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
        return { cell: "ink", label, scheme, motion, ...summarize(frames), painted: { rest: pRest, held: pHeld, after: pAfter, dHeld: dist(pRest, pHeld), dAfter: dist(pRest, pAfter) }, errors };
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
            ends.push({ end: i, heldFrames: s.heldFrames, rest: s.rest, heldInk: s.heldInk, afterEqualsRest: s.afterEqualsRest, transforms: s.transforms, runs: s.runs, maxEndOffHeld: s.maxEndOffHeld });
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
        const dRest = await crop(page, "d", "fill");
        await startFilm(page, "d");
        await sleep(60);
        await page.mouse.down();
        await sleep(400);
        const active = await page.evaluate(() => document.querySelector('[data-name="d"] .glass-slider').matches(":active"));
        const dHeld = await crop(page, "d", "fill");
        await page.mouse.up();
        await sleep(400);
        const d = summarize(await stopFilm(page));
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
        return { cell: "disabled", label, scheme, motion, d: { active, heldFrames: d.heldFrames, runs: d.runs, transforms: d.transforms, painted: dist(dRest, dHeld), log: log.d ?? null }, m: { heldFrames: m.heldFrames, runs: m.runs, afterEqualsRest: m.afterEqualsRest, state: mState }, errors };
    } finally { await ctx.close(); }
}

async function cellThumbs(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        const out = {};
        for (const name of ["p", "v", "g", "t", "i"]) {
            await scrollTo(page, name);
            const tb = await page.locator(`[data-name="${name}"] .slider-thumb`).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
            await sleep(450);
            const read = async () => ({
                ...(await page.evaluate((n) => {
                    const r = document.querySelector(`[data-name="${n}"] .glass-slider`);
                    const th = r.querySelector(".slider-thumb");
                    const cs = getComputedStyle(th);
                    return { held: r.hasAttribute("data-held"), thumbBg: cs.backgroundColor, thumbImage: cs.backgroundImage.slice(0, 90), thumbPlate: getComputedStyle(th, "::before").backgroundColor, fillPlate: getComputedStyle(r.querySelector(".slider-range"), "::before").backgroundColor };
                }, name)),
                thumbPaint: await crop(page, name, "thumb"),
                fillPaint: await crop(page, name, "fill"),
            });
            const rest = await read();
            await page.mouse.down();
            await sleep(500);
            const held = await read();
            await page.mouse.up();
            await sleep(600);
            const after = await read();
            for (const s of [rest, held, after]) s.seam = dist(s.fillPaint, s.thumbPaint);
            out[name] = {
                rest, held, after,
                thumbStep: dist(rest.thumbPaint, held.thumbPaint), fillStep: dist(rest.fillPaint, held.fillPaint),
                thumbAfter: dist(rest.thumbPaint, after.thumbPaint), fillAfter: dist(rest.fillPaint, after.fillPaint),
                ownBackgroundKept: rest.thumbBg === held.thumbBg && rest.thumbImage === held.thumbImage,
            };
            await page.mouse.move(5, 5);
            await sleep(300);
        }
        return { cell: "thumbs", label, scheme, motion, ...out, errors };
    } finally { await ctx.close(); }
}

// The colour a computed value paints, laid over another, drawn on a 1 px canvas and read back.
const OVER_IN_PAGE = `(() => {
    const cv = document.createElement("canvas"); cv.width = cv.height = 1;
    const cx = cv.getContext("2d", { willReadFrequently: true });
    window.__over = (base, ...tops) => { cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = base; cx.fillRect(0, 0, 1, 1); for (const top of tops) { if (!top) continue; cx.fillStyle = "rgba(0,0,0,0)"; cx.fillStyle = top; cx.fillRect(0, 0, 1, 1); } return [...cx.getImageData(0, 0, 1, 1).data]; };
    return window.__over("oklab(0.6 0.1 0.05)", "oklab(0.2 0 0 / 0.12)");
})()`;

async function cellSeamFilm(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        const parses = await page.evaluate(OVER_IN_PAGE);
        await scrollTo(page, "v");
        const tb = await page.locator('[data-name="v"] .slider-thumb').boundingBox();
        await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
        await sleep(450);
        await page.evaluate(() => {
            const root = document.querySelector('[data-name="v"] .glass-slider');
            const fill = root.querySelector(".slider-range"), thumb = root.querySelector(".slider-thumb");
            const film = { t0: performance.now(), frames: [], stop: false };
            window.__film = film;
            const tick = (now) => {
                const fb = getComputedStyle(fill).backgroundColor, fp = getComputedStyle(fill, "::before").backgroundColor;
                const tbg = getComputedStyle(thumb).backgroundColor, tp = getComputedStyle(thumb, "::before").backgroundColor;
                // The round 2 layer rode the thumb's paint channel; read it too, so the base and
                // round 2 film on the same terms.
                const ch = getComputedStyle(thumb).getPropertyValue("--liquid-fill-paint").trim();
                film.frames.push({ t: now - film.t0, held: root.hasAttribute("data-held"), fp, tp, same: fp === tp, fr: window.__over(fb, fp), tr: window.__over(tbg, ch, tp), ch });
                if (!film.stop) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        await sleep(80);
        await page.mouse.down();
        await sleep(500);
        await page.mouse.up();
        await sleep(600);
        const frames = await stopFilm(page);
        const d = (f) => dist(f.fr, f.tr);
        const held = frames.filter((f) => f.held);
        return {
            cell: "seamfilm", label, scheme, motion, canvasCheck: parses,
            frames: frames.length, heldFrames: held.length,
            platesEqualEveryFrame: frames.every((f) => f.same),
            platesUnequalFrames: frames.filter((f) => !f.same).length,
            plateValues: [...new Set(frames.map((f) => f.fp))].length,
            seamMaxAll: Math.max(...frames.map(d)), seamMaxHeld: held.length ? Math.max(...held.map(d)) : null,
            seamRest: d(frames[0]), seamAfter: d(frames.at(-1)),
            errors,
        };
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
        const at2000 = await (async () => { await sleep(1500); return heldOf(page, "p"); })();
        await page.mouse.click(5, 5);
        await sleep(200);
        const afterClick = await heldOf(page, "p");
        return { cell: "right", label, scheme, motion, heldFrames: s.heldFrames, runs: s.runs, afterEqualsRest: s.afterEqualsRest, heldAt2000: at2000, heldAfterLeftClick: afterClick, errors };
    } finally { await ctx.close(); }
}

async function ctrlClick(browser, label, scheme, motion, cancel) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "p");
        await page.evaluate((cancel) => {
            window.__ev = [];
            for (const t of ["pointerdown", "pointerup", "pointercancel", "contextmenu"])
                window.addEventListener(t, (e) => window.__ev.push(`${t}:${e.button}${e.ctrlKey ? "+ctrl" : ""}`), true);
            if (cancel) document.addEventListener("contextmenu", (e) => e.preventDefault());
        }, cancel);
        const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
        const read = () => page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), ink: getComputedStyle(r.querySelector(".slider-range"), "::before").backgroundColor }; });
        await page.mouse.move(box.x + box.width * 0.6, box.y + box.height / 2);
        await sleep(300);
        const rest = await read();
        await page.keyboard.down("Control");
        await page.mouse.down();
        await sleep(400);
        const down = await read();
        await page.mouse.up();
        await page.keyboard.up("Control");
        await sleep(500);
        const at500 = await read();
        return { cell: cancel ? "ctrlCancel" : "ctrl", label, scheme, motion, rest, down, at500, inkBack: at500.ink === rest.ink, events: await page.evaluate(() => window.__ev), errors };
    } finally { await ctx.close(); }
}

async function cellTint(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "k");
        await page.mouse.move(5, 5);
        await sleep(300);
        await page.evaluate(() => {
            const fill = document.querySelector('[data-name="k"] .slider-range');
            const film = { t0: performance.now(), frames: [], stop: false };
            window.__film = film;
            const tick = (now) => { film.frames.push({ t: now - film.t0, ink: getComputedStyle(fill).backgroundColor }); if (!film.stop) requestAnimationFrame(tick); };
            requestAnimationFrame(tick);
        });
        await sleep(80);
        await page.evaluate(() => window.__crSetTint("oklch(0.6 0.2 260)"));
        await sleep(600);
        const frames = await stopFilm(page);
        const first = frames[0].ink, last = frames[frames.length - 1].ink;
        const i0 = frames.findIndex((f) => f.ink !== first);
        const i1 = frames.findIndex((f, i) => i > i0 && f.ink === last);
        return { cell: "tint", label, scheme, motion, first, last, between: frames.filter((f) => f.ink !== first && f.ink !== last).length, clock: i0 >= 0 && i1 >= 0 ? Math.round(frames[i1].t - frames[Math.max(i0 - 1, 0)].t) : null, errors };
    } finally { await ctx.close(); }
}

async function cellMixink(browser, label, scheme, motion) {
    const o = await open(browser, label, scheme, motion);
    const { ctx, page, errors } = o;
    try {
        const ink = scheme === "dark" ? "color-mix(in oklab, hsl(30 14% 90%), hsl(30 14% 86%))" : "color-mix(in oklab, hsl(24 10% 10%), hsl(24 10% 14%))";
        await race(page.evaluate((v) => { const st = document.createElement("style"); st.textContent = `html, html.dark { --foreground: ${v} !important; }`; document.head.append(st); }, ink), 10000, "inject");
        await sleep(200);
        const res = {};
        for (const [name, nth] of [["p", 0], ["v", 0], ["t", 0], ["r", 1]]) {
            if (o.crashed()) { res[name] = "page already gone"; continue; }
            try {
                await scrollTo(page, name);
                const tb = await race(page.locator(`[data-name="${name}"] .slider-thumb`).nth(nth).boundingBox(), 10000, "box");
                await race(page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2), 10000, "move");
                await sleep(300);
                await race(page.mouse.down(), 10000, "down");
                await sleep(450);
                const held = await race(page.evaluate((n) => { const r = document.querySelector(`[data-name="${n}"] .glass-slider`); return { held: r.hasAttribute("data-held"), fillPlate: getComputedStyle(r.querySelector(".slider-range"), "::before").backgroundColor, fill: getComputedStyle(r.querySelector(".slider-range")).backgroundColor }; }, name), 6000, "read");
                await race(page.mouse.up(), 10000, "up");
                await sleep(300);
                res[name] = { held, alive: !o.crashed() };
            } catch (e) { res[name] = { error: String(e).slice(0, 120), crashed: o.crashed() }; }
        }
        return { cell: "mixink", label, scheme, motion, ink, crashed: o.crashed(), ...res, errors };
    } finally { await race(ctx.close(), 10000, "close").catch(() => {}); }
}

async function touchCtx(browser, label, scheme, motion) {
    return open(browser, label, scheme, motion, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
}
async function cellTouch(browser, label, scheme, motion) {
    const res = { cell: "touch", label, scheme, motion };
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
    {
        const { ctx, page } = await touchCtx(browser, label, scheme, motion);
        try {
            await scrollTo(page, "p");
            const cdp = await ctx.newCDPSession(page);
            const box = await page.locator('[data-name="p"] .glass-slider').boundingBox();
            const x = box.x + box.width * 0.3, y = box.y + box.height / 2;
            const read = () => page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), ink: getComputedStyle(r.querySelector(".slider-range"), "::before").backgroundColor }; });
            await startFilm(page, "p");
            await sleep(60);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
            await sleep(400);
            const still = await read();
            for (let i = 1; i <= 10; i++) { await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + i * 5, y }] }); await sleep(16); }
            await sleep(400);
            const sliding = await read();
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
        const out = {};
        for (const name of ["p", "v"]) {
            await scrollTo(page, name);
            const tb = await page.locator(`[data-name="${name}"] .slider-thumb`).boundingBox();
            await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
            await sleep(300);
            const read = async () => ({
                ...(await page.evaluate((n) => { const r = document.querySelector(`[data-name="${n}"] .glass-slider`); const f = r.querySelector(".slider-range"), t = r.querySelector(".slider-thumb"); return { held: r.hasAttribute("data-held"), fill: getComputedStyle(f).backgroundColor, fillPlate: getComputedStyle(f, "::before").backgroundColor, fillBefore: getComputedStyle(f, "::before").content, thumb: getComputedStyle(t).backgroundColor, thumbPlate: getComputedStyle(t, "::before").backgroundColor }; }, name)),
                fillPaint: await crop(page, name, "fill"), thumbPaint: await crop(page, name, "thumb"),
            });
            const rest = await read();
            await page.mouse.down();
            await sleep(450);
            const held = await read();
            await page.mouse.up();
            await sleep(450);
            out[name] = { rest, held, after: await read(), fillStep: dist(rest.fillPaint, held.fillPaint), thumbStep: dist(rest.thumbPaint, held.thumbPaint) };
        }
        return { cell: "forced", label, scheme, ...out, errors };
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
                await run("seamfilm", cellSeamFilm);
                await run("thumbs", cellThumbs);
                await run("vert", cellVert);
                await run("range", cellRange);
                await run("disabled", cellDisabled);
                await run("right", cellRight);
                await run("ctrl", (b, l, s, m) => ctrlClick(b, l, s, m, false));
                await run("ctrlCancel", (b, l, s, m) => ctrlClick(b, l, s, m, true));
                await run("mixink", cellMixink);
                if (motion === "no-preference") await run("tint", cellTint);
                if (engineName === "chromium") await run("touch", cellTouch);
            }
            if (engineName === "chromium" && cells.has("forced")) {
                try { results.push(await cellForced(browser, label, scheme)); }
                catch (e) { results.push({ cell: "forced", label, scheme, error: String(e).slice(0, 400) }); }
            }
            writeFileSync(out, JSON.stringify(results, null, 1));
            console.log(`${label} ${scheme}: ${results.length} readings`);
        }
    }
} finally {
    await race(browser.close(), 15000, "browser.close").catch(() => {});
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log(`wrote ${results.length} readings to ${out}`);
process.exit(0);
