// probe.mjs <engine> <port> <out.json> <labels> <cells>: the round 3 critic's readings off the
// built page (/<label>/?cr=1[&dark=1]), at 1440 with a mouse unless named. "The plate" is a
// part's `::before` background colour. One browser per run, a new context per cell, scheme and
// motion, each closed in finally; every step that can hang races a timeout. Cells:
//   core     p (scrubber), x (vertical), w (a range whose thumbs paint the fill's colour, its
//            upper end pressed): on every frame of a hover, a press, a 30 px drag, a hold and
//            the release, the fill's plate, the fill's transform, data-held and the fill's far
//            end against the pressed thumb; the painted fill at rest (hovered), held and after
//   ring     v (one thumb in the fill's colour) and w (both ends): the deepest painted
//            departure from the fill along three rows through each thumb, over the thumb's disc
//            and 10 px of fill before it, at rest (hovered), held 500 ms and 600 ms after
//   disabled d pressed and held: data-held frames, plate values, transform
//   spectrum s: whether either part draws a ::before, at rest and held
//   touch    (Chromium, CDP touch, 390) p: a still finger held 900 ms, then a 60 px slide and the
//            lift: the window's contextmenu events, data-held and the plate on every frame
//   swipetap (Chromium, CDP touch, 390) p: a vertical swipe across the thumb, then a tap on the
//            track: the page's scroll, data-held and the plate on every frame, and after
//   forced   (Chromium, forced colours) p and v: the fill's and thumb's colours and their
//            ::before at rest and held
//   ringlo   w: the lower end's ring, mirrored (the fill runs after the lower thumb)
//   menu     p: a right-button press; Control with the main button; the same on a page whose
//            document cancels the menu: data-held and the plate 400 ms into the press and
//            500 ms after its release, and the events the window heard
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

async function open(browser, label, scheme, motion, extra = {}) {
    const ctx = await race(browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: motion, colorScheme: scheme, ...extra }), 20000, "newContext");
    const page = await race(ctx.newPage(), 20000, "newPage");
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await race(page.goto(`http://127.0.0.1:${port}/${label}/?cr=1${scheme === "dark" ? "&dark=1" : ""}`), 30000, "goto");
    await race(page.waitForFunction(() => window.__crReady === true || window.__crError, null, { timeout: 60000 }), 65000, "ready");
    const err = await page.evaluate(() => window.__crError);
    if (err) throw new Error(err);
    return { ctx, page, errors };
}
async function scrollTo(page, name) {
    await race(page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), name), 10000, "scroll");
    await sleep(150);
}
const geo = (page, n) => page.evaluate((n) => {
    const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
    const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; };
    return { root: box(root), fill: box(root.querySelector(".slider-range")), thumbs: [...root.querySelectorAll(".slider-thumb")].map(box) };
}, n);

function pixels(buf) {
    const png = PNG.sync.read(buf);
    return { w: png.width, h: png.height, at: (x, y) => { const i = (y * png.width + x) * 4; return [png.data[i], png.data[i + 1], png.data[i + 2]]; } };
}
const dist = (a, b) => +Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]).toFixed(1);
async function fillCrop(page, n, thumbIndex) {
    const g = await geo(page, n);
    const th = g.thumbs[thumbIndex];
    const clip = { x: Math.round(th.x - 28), y: Math.round(g.fill.y + g.fill.h / 2 - 3), width: 16, height: 6 };
    const px = pixels(await race(page.screenshot({ clip }), 15000, "shot"));
    let s = [0, 0, 0], k = 0;
    for (let y = 0; y < px.h; y++) for (let x = 0; x < px.w; x++) { const p = px.at(x, y); s = s.map((v, i) => v + p[i]); k++; }
    return s.map((v) => +(v / k).toFixed(1));
}
// The deepest departure from the fill's own colour across a thumb: three rows through the
// thumb's centre, from 10 px before the thumb to 2 px short of its far edge (inside the fill's
// end cap), each pixel against the fill's median pixel 10 to 4 px before the thumb.
async function ring(page, n, thumbIndex) {
    const g = await geo(page, n);
    const th = g.thumbs[thumbIndex];
    const cy = Math.round(th.y + th.h / 2);
    const x0 = Math.round(th.x - 10), x1 = Math.round(th.x + th.w - 2);
    const clip = { x: x0, y: cy - 1, width: x1 - x0, height: 3 };
    const px = pixels(await race(page.screenshot({ clip }), 15000, "shot"));
    const refs = [];
    for (let x = 0; x < 6; x++) refs.push(px.at(x, 1));
    const ref = [0, 1, 2].map((i) => refs.map((p) => p[i]).sort((a, b) => a - b)[3]);
    let worst = 0, where = null;
    for (let y = 0; y < px.h; y++) for (let x = 0; x < px.w; x++) { const d = dist(px.at(x, y), ref); if (d > worst) { worst = d; where = { x: x0 + x, y: cy - 1 + y, px: px.at(x, y) }; } }
    return { ref, worst, where };
}
async function startFilm(page, n, thumbIndex, vertical) {
    await page.evaluate(({ n, thumbIndex, vertical }) => {
        const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
        const fill = root.querySelector(".slider-range");
        const thumb = root.querySelectorAll(".slider-thumb")[thumbIndex];
        const film = { t0: performance.now(), frames: [], stop: false };
        window.__film = film;
        const tick = (now) => {
            const f = fill.getBoundingClientRect();
            const th = thumb.getBoundingClientRect();
            const end = vertical ? f.top - (th.top + 0.25) : f.right - (th.right - 0.25);
            film.frames.push({
                t: now - film.t0,
                plate: getComputedStyle(fill, "::before").backgroundColor,
                thumbPlate: getComputedStyle(thumb, "::before").backgroundColor,
                tf: getComputedStyle(fill).transform,
                held: root.hasAttribute("data-held"),
                end,
            });
            if (!film.stop) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, { n, thumbIndex, vertical });
}
const stopFilm = (page) => page.evaluate(() => { window.__film.stop = true; return window.__film.frames; });
function runsOf(frames, key) {
    const runs = [];
    for (const f of frames) { const last = runs[runs.length - 1]; if (last && last.v === f[key]) last.n++; else runs.push({ v: f[key], n: 1 }); }
    return runs;
}
function summarize(frames) {
    const held = frames.filter((f) => f.held);
    const runs = runsOf(frames, "plate");
    const rest = frames[0]?.plate;
    const heldPlate = held.length ? held[held.length - 1].plate : null;
    const i0 = frames.findIndex((f) => f.held);
    const i1 = frames.findIndex((f, i) => i >= i0 && f.plate === heldPlate);
    const j0 = frames.findIndex((f, i) => i > i0 && !f.held);
    const j1 = frames.findIndex((f, i) => i >= j0 && f.plate === rest);
    // A fill end that moved with a drag frame is not a shape change: the drag moves the thumb
    // and reka the fill in the same frame, and the end is read once both are laid out.
    const ends = held.map((f) => Math.abs(f.end));
    return {
        frames: frames.length, heldFrames: held.length,
        runs: runs.length <= 6 ? runs : `${runs.length} runs`,
        rest, heldPlate, after: frames[frames.length - 1]?.plate,
        between: frames.filter((f) => f.plate !== rest && f.plate !== heldPlate).length,
        stepIn: i0 >= 0 && i1 >= 0 ? Math.round(frames[i1].t - frames[i0].t) : null,
        stepOut: j0 >= 0 && j1 >= 0 ? Math.round(frames[j1].t - frames[j0].t) : null,
        transforms: [...new Set(frames.map((f) => f.tf))],
        platesEqual: frames.every((f) => f.plate === f.thumbPlate || f.thumbPlate === "rgba(0, 0, 0, 0)"),
        thumbPlates: [...new Set(frames.map((f) => f.thumbPlate))].length,
        maxEndOffHeld: ends.length ? +Math.max(...ends).toFixed(4) : null,
        endsOver002: ends.filter((e) => e > 0.02).length,
    };
}

async function cellCore(browser, label, scheme, motion, n) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, n);
        const vertical = n === "x";
        const thumbIndex = n === "w" ? 1 : 0;
        const g = await geo(page, n);
        const th = g.thumbs[thumbIndex];
        const cx = th.x + th.w / 2, cy = th.y + th.h / 2;
        await page.mouse.move(cx, cy);
        await sleep(400);
        const restPx = vertical ? null : await fillCrop(page, n, thumbIndex);
        await startFilm(page, n, thumbIndex, vertical);
        await sleep(100);
        await page.mouse.down();
        await sleep(450);
        for (let i = 1; i <= 6; i++) { await page.mouse.move(vertical ? cx : cx + i * 5, vertical ? cy - i * 5 : cy); await sleep(16); }
        await sleep(300);
        const heldPx = vertical ? null : await fillCrop(page, n, thumbIndex);
        await page.mouse.up();
        await sleep(700);
        const frames = await stopFilm(page);
        const afterPx = vertical ? null : await fillCrop(page, n, thumbIndex);
        return { cell: "core", n, label, scheme, motion, ...summarize(frames), painted: restPx && { rest: restPx, held: heldPx, after: afterPx, step: dist(restPx, heldPx), back: dist(restPx, afterPx) }, errors };
    } finally { await ctx.close(); }
}
async function cellRing(browser, label, scheme, motion, n) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, n);
        const g = await geo(page, n);
        const idx = g.thumbs.map((_, i) => i);
        const pressAt = g.thumbs[idx.length - 1];
        await page.mouse.move(pressAt.x + pressAt.w / 2, pressAt.y + pressAt.h / 2);
        await sleep(400);
        const rest = []; for (const i of idx) rest.push(await ring(page, n, i));
        await page.mouse.down();
        await sleep(500);
        const held = []; for (const i of idx) held.push(await ring(page, n, i));
        const heldAttr = await page.evaluate((n) => document.querySelector(`[data-name="${n}"] .glass-slider`).hasAttribute("data-held"), n);
        await page.mouse.up();
        await sleep(600);
        const after = []; for (const i of idx) after.push(await ring(page, n, i));
        return { cell: "ring", n, label, scheme, motion, heldAttr, rest, held, after, errors };
    } finally { await ctx.close(); }
}
async function cellDisabled(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "d");
        const g = await geo(page, "d");
        const th = g.thumbs[0];
        await page.mouse.move(th.x + th.w / 2, th.y + th.h / 2);
        await sleep(300);
        await startFilm(page, "d", 0, false);
        await sleep(80);
        await page.mouse.down();
        await sleep(500);
        const active = await page.evaluate(() => document.querySelector('[data-name="d"] .glass-slider').matches(":active"));
        await page.mouse.up();
        await sleep(400);
        const frames = await stopFilm(page);
        return { cell: "disabled", label, scheme, motion, active, heldFrames: frames.filter((f) => f.held).length, plates: [...new Set(frames.map((f) => f.plate))], transforms: [...new Set(frames.map((f) => f.tf))], errors };
    } finally { await ctx.close(); }
}
async function cellSpectrum(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "s");
        const read = () => page.evaluate(() => {
            const root = document.querySelector('[data-name="s"] .glass-slider');
            const b = (el) => { const s = getComputedStyle(el, "::before"); return { content: s.content, bg: s.backgroundColor }; };
            return { held: root.hasAttribute("data-held"), range: b(root.querySelector(".slider-range")), thumb: b(root.querySelector(".slider-thumb")) };
        });
        const g = await geo(page, "s");
        const th = g.thumbs[0];
        await page.mouse.move(th.x + th.w / 2, th.y + th.h / 2);
        const rest = await read();
        await page.mouse.down();
        await sleep(400);
        const held = await read();
        await page.mouse.up();
        return { cell: "spectrum", label, scheme, motion, rest, held, errors };
    } finally { await ctx.close(); }
}
async function cellTouch(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
        await scrollTo(page, "p");
        const cdp = await ctx.newCDPSession(page);
        const g = await geo(page, "p");
        const th = g.thumbs[0];
        const x = th.x + th.w / 2, y = th.y + th.h / 2;
        await page.evaluate(() => {
            window.__menus = [];
            window.addEventListener("contextmenu", (e) => window.__menus.push({ t: performance.now(), type: e.constructor.name, pointerType: e.pointerType ?? null, defaultPrevented: e.defaultPrevented }), true);
        });
        await startFilm(page, "p", 0, false);
        await sleep(80);
        const touch = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts });
        await touch("touchStart", [{ x, y, id: 1 }]);
        await sleep(900);
        const stillHeld = await page.evaluate(() => document.querySelector('[data-name="p"] .glass-slider').hasAttribute("data-held"));
        for (let i = 1; i <= 12; i++) { await touch("touchMove", [{ x: x + i * 5, y, id: 1 }]); await sleep(16); }
        await sleep(300);
        const slideHeld = await page.evaluate(() => document.querySelector('[data-name="p"] .glass-slider').hasAttribute("data-held"));
        await touch("touchEnd", []);
        await sleep(600);
        const frames = await stopFilm(page);
        const menus = await page.evaluate(() => window.__menus);
        const log = await page.evaluate(() => window.__cr.p ?? null);
        const s = summarize(frames);
        return { cell: "touch", label, scheme, motion, menus, stillHeld, slideHeld, log, heldFrames: s.heldFrames, runs: s.runs, rest: s.rest, heldPlate: s.heldPlate, after: s.after, transforms: s.transforms, maxEndOffHeld: s.maxEndOffHeld, errors };
    } finally { await ctx.close(); }
}

async function cellSwipeTap(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
        await scrollTo(page, "p");
        const cdp = await ctx.newCDPSession(page);
        const touch = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts });
        const g = await geo(page, "p");
        const th = g.thumbs[0];
        const x = th.x + th.w / 2, y = th.y + th.h / 2;
        await startFilm(page, "p", 0, false);
        await sleep(80);
        const y0 = await page.evaluate(() => window.scrollY);
        await touch("touchStart", [{ x, y, id: 1 }]);
        for (let i = 1; i <= 15; i++) { await touch("touchMove", [{ x, y: y - i * 12, id: 1 }]); await sleep(16); }
        await touch("touchEnd", []);
        await sleep(700);
        const scrolled = Math.round((await page.evaluate(() => window.scrollY)) - y0);
        const swipe = summarize(await stopFilm(page));
        await scrollTo(page, "p");
        const g2 = await geo(page, "p");
        const before = await page.evaluate(() => JSON.stringify(window.__cr.p ?? null));
        await startFilm(page, "p", 0, false);
        await sleep(80);
        const tx = g2.fill.x + g2.root.w * 0.7, ty = g2.fill.y + g2.fill.h / 2;
        await touch("touchStart", [{ x: tx, y: ty, id: 2 }]);
        await sleep(60);
        await touch("touchEnd", []);
        await sleep(700);
        const tap = summarize(await stopFilm(page));
        const after = await page.evaluate(() => window.__cr.p ?? null);
        return { cell: "swipetap", label, scheme, motion, scrolled, swipe: { held: swipe.heldFrames, runs: swipe.runs, after: swipe.after }, tap: { held: tap.heldFrames, runs: tap.runs, after: tap.after }, logBefore: before, logAfter: after, errors };
    } finally { await ctx.close(); }
}
async function cellForced(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion, { forcedColors: "active" });
    try {
        const out = {};
        for (const n of ["p", "v"]) {
            await scrollTo(page, n);
            const read = () => page.evaluate((n) => {
                const root = document.querySelector(`[data-name="${n}"] .glass-slider`);
                const fill = root.querySelector(".slider-range"), thumb = root.querySelector(".slider-thumb");
                return { held: root.hasAttribute("data-held"), fill: getComputedStyle(fill).backgroundColor, fillBefore: getComputedStyle(fill, "::before").content, thumb: getComputedStyle(thumb).backgroundColor, thumbBefore: getComputedStyle(thumb, "::before").content };
            }, n);
            const g = await geo(page, n);
            const th = g.thumbs[0];
            await page.mouse.move(th.x + th.w / 2, th.y + th.h / 2);
            await sleep(200);
            const rest = await read();
            await page.mouse.down();
            await sleep(400);
            const held = await read();
            await page.mouse.up();
            await sleep(300);
            out[n] = { rest, held };
        }
        return { cell: "forced", label, scheme, motion, ...out, errors };
    } finally { await ctx.close(); }
}
async function ringLow(page, n) {
    const g = await geo(page, n);
    const th = g.thumbs[0];
    const cy = Math.round(th.y + th.h / 2);
    const x0 = Math.round(th.x + 2), x1 = Math.round(th.x + th.w + 10);
    const clip = { x: x0, y: cy - 1, width: x1 - x0, height: 3 };
    const px = pixels(await race(page.screenshot({ clip }), 15000, "shot"));
    const refs = [];
    for (let x = px.w - 6; x < px.w; x++) refs.push(px.at(x, 1));
    const ref = [0, 1, 2].map((i) => refs.map((p) => p[i]).sort((a, b) => a - b)[3]);
    let worst = 0, where = null;
    for (let y = 0; y < px.h; y++) for (let x = 0; x < px.w; x++) { const d = dist(px.at(x, y), ref); if (d > worst) { worst = d; where = { x: x0 + x, y: cy - 1 + y, px: px.at(x, y) }; } }
    return { ref, worst, where };
}
async function cellRingLow(browser, label, scheme, motion) {
    const { ctx, page, errors } = await open(browser, label, scheme, motion);
    try {
        await scrollTo(page, "w");
        const g = await geo(page, "w");
        const th = g.thumbs[0];
        await page.mouse.move(th.x + th.w / 2, th.y + th.h / 2);
        await sleep(400);
        const rest = await ringLow(page, "w");
        await page.mouse.down();
        await sleep(500);
        const held = await ringLow(page, "w");
        await page.mouse.up();
        await sleep(600);
        const after = await ringLow(page, "w");
        return { cell: "ring", n: "wlo", label, scheme, motion, heldAttr: true, rest: [rest], held: [held], after: [after], errors };
    } finally { await ctx.close(); }
}

async function cellMenu(browser, label, scheme, motion) {
    // A new context for each trial: in WebKit a menu that took a release keeps the page's
    // later input, so one trial must not follow another on the same page.
    const out = {};
    const trial = async (name, opts) => {
        const { ctx, page } = await open(browser, label, scheme, motion);
        try {
            await scrollTo(page, "p");
            await page.evaluate((cancel) => {
                window.__ev = [];
                for (const t of ["pointerdown", "pointerup", "contextmenu"]) window.addEventListener(t, (e) => window.__ev.push(`${t}:${e.button}${e.ctrlKey ? "+ctrl" : ""}`), true);
                if (cancel) document.addEventListener("contextmenu", (e) => e.preventDefault());
            }, !!opts.cancel);
            const g = await geo(page, "p");
            const th = g.thumbs[0];
            const read = () => page.evaluate(() => { const r = document.querySelector('[data-name="p"] .glass-slider'); return { held: r.hasAttribute("data-held"), plate: getComputedStyle(r.querySelector(".slider-range"), "::before").backgroundColor }; });
            await page.mouse.move(th.x + th.w / 2, th.y + th.h / 2);
            if (opts.ctrl) await page.keyboard.down("Control");
            await page.mouse.down({ button: opts.button });
            await sleep(400);
            const during = await read();
            await page.mouse.up({ button: opts.button });
            if (opts.ctrl) await page.keyboard.up("Control");
            await sleep(500);
            const after = await read();
            out[name] = { during, after, ev: await page.evaluate(() => window.__ev) };
        } finally { await ctx.close(); }
    };
    await trial("right", { button: "right" });
    await trial("ctrl", { button: "left", ctrl: true });
    await trial("ctrlCancel", { button: "left", ctrl: true, cancel: true });
    return { cell: "menu", label, scheme, motion, ...out, errors: [] };
}

const browser = await race(engine.launch({ headless: true }), 60000, "launch");
try {
    for (const label of labels) {
        for (const scheme of ["light", "dark"]) {
            for (const motion of ["no-preference", "reduce"]) {
                const jobs = [];
                if (cells.has("core")) for (const n of ["p", "x", "w"]) jobs.push(() => cellCore(browser, label, scheme, motion, n));
                if (cells.has("ring")) for (const n of ["v", "w"]) jobs.push(() => cellRing(browser, label, scheme, motion, n));
                if (cells.has("disabled")) jobs.push(() => cellDisabled(browser, label, scheme, motion));
                if (cells.has("spectrum")) jobs.push(() => cellSpectrum(browser, label, scheme, motion));
                if (cells.has("touch") && engineName === "chromium") jobs.push(() => cellTouch(browser, label, scheme, motion));
                if (cells.has("swipetap") && engineName === "chromium") jobs.push(() => cellSwipeTap(browser, label, scheme, motion));
                if (cells.has("forced") && engineName === "chromium" && motion === "no-preference") jobs.push(() => cellForced(browser, label, scheme, motion));
                if (cells.has("ringlo")) jobs.push(() => cellRingLow(browser, label, scheme, motion));
                if (cells.has("menu")) jobs.push(() => cellMenu(browser, label, scheme, motion));
                for (const job of jobs) {
                    try { const r = await job(); results.push(r); console.log(JSON.stringify(r).slice(0, 400)); }
                    catch (e) { const r = { label, scheme, motion, error: String(e).slice(0, 300) }; results.push(r); console.log(JSON.stringify(r)); }
                    writeFileSync(out, JSON.stringify(results, null, 1));
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
