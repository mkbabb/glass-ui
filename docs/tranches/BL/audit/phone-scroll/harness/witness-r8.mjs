// witness-r8.mjs — round 6 of the cure (the record's eighth pass): a close the host
// refuses, and a leg that takes over from one that is running.
//
//   node witness-r8.mjs <chromium|webkit> <port> <out.json> <lane> [gpu]
//
// lane "held": a release toward the edge on a sheet whose host keeps it open. The hosts
//   page (hosts-r8/, ?r8=1): keyframes.js's landscape rail at 844x390, from its peek
//   (`rail-peek`) and from its open rung, where the host's answer writes the peek
//   (`rail-open`), by a mouse in both engines and by a finger in Chromium
//   (`rail-peek-touch`, CDP touch events); Home Assistant's held phone sheet, a modal
//   bottom sheet at 390x844, by a mouse (`held`); and keyframes.js's upright phone sheet,
//   whose host keeps the dialog open while it fades the plate for 180 ms and then closes
//   it (`kf-upright`, 390x844, a mouse; the plate's opacity read on each frame too), and
//   the same sheet whose host closes it at once (`kf-upright-now`). The header is dragged toward the edge
//   (260 px on the rail, 300 px on the held sheet) in 16 ms steps and let go. Every
//   animation frame from the press reads the plate's box and the scrim. Read: the plate's
//   px on screen on the frame before the release and the fewest after it; 1.5 s later its
//   px, box, `--detent-t`, running animations, the grip's box, the scrim's effective
//   opacity and pointer events, how often the sheet asked to close, and the frames it took
//   to come to rest and those it stood still on the way; for the held
//   sheet, what a click on the page's button lands on and whether the button acts.
//
// lane "turn": a leg that replaces a running one. The non-modal right detented sheet at
//   1440x900 by mouse: Escape 160 ms into the open (`right-escape`), and the trigger
//   160 ms into the close (`right-reopen`); the non-modal tall bottom detented sheet at
//   390x844 (a finger in Chromium, a mouse in WebKit): Escape 160 ms into the open
//   (`tall-escape`). Three runs each. Read: the plate's px on screen on the three frames
//   before the turn and the eight after, how many frames after the turn stand where the
//   frame before stood, the frame on which it first moves the new way, the frames it
//   moves on the old way first, and the largest step.
//
// lane "reaim": atlas's entity sheet whose host writes its rung during the open (hosts
//   page, c=reaim): lowered to 0.42 and raised to 1, three frames and twelve frames after
//   the trigger, at 390x844 (a finger in Chromium, a mouse in WebKit). Two runs each.
//   Read: px on screen per frame around the write, the frames that stand still mid-travel
//   and any frame where the edge moves back.
//
// lane "halo": the frost sampler against the plate on every frame. The modal right
//   detented sheet at 1440 by mouse and the tall bottom one at 390 (a finger in Chromium, a
//   mouse in WebKit). Read: the gap between the two leading edges on each frame of the
//   open and the close and at rest, the largest on each leg and the frames over 1 px.
//
// Each cell records its wall time. With `gpu`, Chromium runs on ANGLE Metal
// (`--use-angle=metal --enable-gpu --ignore-gpu-blocklist`) and each cell records the
// renderer. One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane, gpuFlag] = process.argv.slice(2);
const chrome = engine === "chromium";
const gpu = gpuFlag === "gpu" && chrome;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;
const DEV = {
    desk: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
    phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: chrome, hasTouch: true, userAgent: UA },
    "phone-mouse": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
    land: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: chrome, hasTouch: true, userAgent: UA },
    "land-mouse": { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 },
};
const TOUCH = new Set(["phone", "land"]);

async function load(page, query, stage) {
    await page.goto(`http://127.0.0.1:${port}/?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
    if (stage)
        await page.evaluate(() => {
            const st = document.querySelector('[data-testid="stage"]');
            if (st) window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
        });
    await sleep(300);
}

async function renderer(page) {
    return page.evaluate(() => {
        const gl = document.createElement("canvas").getContext("webgl");
        if (!gl) return "no webgl";
        const ext = gl.getExtension("WEBGL_debug_renderer_info");
        return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    });
}

function sampler() {
    window.__f = [];
    window.__mark = (m) => window.__f.push({ mark: m, t: performance.now() });
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
            const c = getComputedStyle(n);
            if (c.display === "none" || c.visibility === "hidden") return 0;
            o *= Number(c.opacity);
        }
        return o;
    };
    const box = (el) => {
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * 10) / 10);
    };
    const tick = (t) => {
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const scrim = (document.querySelector('[data-slot="modal-scrim"]') ?? document.querySelector('.bg-overlay-scrim'));
        window.__f.push({
            t,
            p: box(plate),
            op: plate ? eff(plate) : undefined,
            h: box(document.querySelector('[data-slot="glass-graded-halo"]')),
            s: scrim ? Math.round(eff(scrim) * 1000) / 1000 : null,
            cw: document.documentElement.clientWidth,
            ch: document.documentElement.clientHeight,
        });
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

const frames = (page) => page.evaluate(() => window.__f);
const at = (fs, m) => fs.findIndex((f) => f.mark === m);
const span1 = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
function onScreen(f, axis) {
    if (!f.p) return null;
    const [l, t, r, b] = f.p;
    return Math.round(axis === "x" ? span1(l, r, 0, f.cw) : span1(t, b, 0, f.ch));
}
const series = (fs, from, axis) => fs.slice(Math.max(0, from)).filter((f) => f.mark === undefined).map((f) => ({ t: f.t, on: onScreen(f, axis), s: f.s, op: f.op }));

async function withCell(browser, dev, fn) {
    const t0 = Date.now();
    const context = await browser.newContext(DEV[dev]);
    try {
        const page = await context.newPage();
        const res = await fn(page, context);
        if (gpu) res.renderer = await renderer(page);
        return { ...res, cellMs: Date.now() - t0 };
    } catch (e) {
        return { error: String(e).slice(0, 300), cellMs: Date.now() - t0 };
    } finally {
        await context.close();
    }
}

async function centre(page, q) {
    return page.evaluate((q) => {
        const el = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().height > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

async function press(page, dev, xy) {
    if (TOUCH.has(dev)) await page.touchscreen.tap(xy[0], xy[1]);
    else await page.mouse.click(xy[0], xy[1]);
}

/** Drags from `from` by (dx, dy) in `steps` steps 16 ms apart, by mouse or by a finger
 *  (CDP touch events, Chromium only), marking the release. */
async function drag(page, context, touch, from, dx, dy, steps) {
    const [x, y] = from;
    if (touch) {
        const cdp = await context.newCDPSession(page);
        const pt = (k) => [{ x: x + (dx * k) / steps, y: y + (dy * k) / steps, id: 1 }];
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(0) });
        for (let k = 1; k <= steps; k += 1) {
            await sleep(16);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pt(k) });
        }
        await page.evaluate(() => window.__mark("release"));
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await cdp.detach();
        return;
    }
    await page.mouse.move(x, y);
    await page.mouse.down();
    for (let k = 1; k <= steps; k += 1) {
        await sleep(16);
        await page.mouse.move(x + (dx * k) / steps, y + (dy * k) / steps);
    }
    await page.evaluate(() => window.__mark("release"));
    await page.mouse.up();
}

// ── held ─────────────────────────────────────────────────────────────────────
function heldRead() {
    const p = document.querySelector('[data-slot="sheet-content"]');
    const s = (document.querySelector('[data-slot="modal-scrim"]') ?? document.querySelector('.bg-overlay-scrim'));
    const eff = (el) => {
        let o = 1;
        for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
            const c = getComputedStyle(n);
            if (c.display === "none" || c.visibility === "hidden") return 0;
            o *= Number(c.opacity);
        }
        return o;
    };
    if (!p) return { mounted: false, asks: window.__r8Asks };
    const r = p.getBoundingClientRect();
    const side = p.getAttribute("data-side");
    const cw = document.documentElement.clientWidth;
    const ch = document.documentElement.clientHeight;
    const grip = p.querySelector('[data-slot="sheet-detent-handle"]');
    const g = grip?.getBoundingClientRect();
    const btn = document.querySelector('[data-testid="press"]');
    let lands = null;
    if (btn) {
        const b = btn.getBoundingClientRect();
        const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
        lands = hit ? (hit === s || s?.contains(hit) ? "scrim" : (hit.getAttribute("data-slot") ?? hit.getAttribute("data-testid") ?? hit.tagName)) : null;
    }
    return {
        mounted: true,
        box: [r.left, r.top, r.right, r.bottom].map(Math.round),
        onScreenPx: Math.round(side === "right" || side === "left" ? Math.max(0, Math.min(r.right, cw) - Math.max(r.left, 0)) : Math.max(0, Math.min(r.bottom, ch) - Math.max(r.top, 0))),
        detentT: p.style.getPropertyValue("--detent-t"),
        size: p.style.getPropertyValue("--_detent-size"),
        animations: p.getAnimations().map((a) => a.playState),
        transform: getComputedStyle(p).transform,
        gripBox: g ? [g.left, g.top, g.right, g.bottom].map(Math.round) : null,
        gripInReach: g ? g.right > 0 && g.left < cw - 2 && g.bottom > 0 && g.top < ch - 2 : false,
        scrim: s ? { opacity: Math.round(eff(s) * 1000) / 1000, pointerEvents: getComputedStyle(s).pointerEvents } : null,
        pressLandsOn: lands,
        asks: window.__r8Asks,
    };
}

async function heldCell(browser, dev, query, axis, dx, dy, steps) {
    return withCell(browser, dev, async (page, context) => {
        await load(page, query, false);
        await sleep(1200);
        const rest = await page.evaluate(heldRead);
        await page.evaluate(sampler);
        await sleep(100);
        const head = await page.evaluate(() => {
            const h = document.querySelector('[data-slot="sheet-content"] [data-slot="dialog-header"]');
            const r = h.getBoundingClientRect();
            return [Math.round(r.left + Math.min(24, r.width / 2)), Math.round(r.top + r.height / 2)];
        });
        await page.evaluate(() => window.__mark("press"));
        await drag(page, context, TOUCH.has(dev), head, dx, dy, steps);
        await sleep(1500);
        const after = await page.evaluate(heldRead);
        const fs = await frames(page);
        const iRel = at(fs, "release");
        const before = series(fs, 0, axis).filter((s) => s.t < fs[iRel].t);
        const sq = series(fs, iRel, axis);
        const ons = sq.map((s) => s.on).filter((v) => v !== null);
        // Where the sheet comes to rest: its rung before the press, or the one the host's
        // answer wrote (the rail from its open rung goes back to its peek).
        const endPx = after.onScreenPx ?? 0;
        const back = ons.findIndex((v, i) => i > 0 && Math.abs(v - endPx) <= 1);
        let stands = 0;
        let big = 0;
        for (let i = 1; i < ons.length; i += 1) {
            big = Math.max(big, Math.abs(ons[i] - ons[i - 1]));
            if (ons[i] === ons[i - 1] && ons[i] > 2 && Math.abs(ons[i] - endPx) > 1) stands += 1;
        }
        // Frames after the release on which the plate rises back by more than a pixel
        // while more than a tenth of it shows, and the frame it is gone.
        const shown = sq.filter((s) => s.on !== null);
        let risesShown = 0;
        for (let i = 1; i < shown.length; i += 1) if (shown[i].on > shown[i - 1].on + 1 && (shown[i].op ?? 0) > 0.1) risesShown += 1;
        const iGone = sq.findIndex((s) => s.on === null);
        const res = {
            rest,
            atRelease: before.at(-1)?.on ?? null,
            risesWhileShown: risesShown,
            goneAfterMs: iGone >= 0 ? Math.round(sq[iGone].t - fs[iRel].t) : null,
            opacity: shown.slice(0, 30).map((s) => Math.round((s.op ?? 0) * 100) / 100),
            fewestAfter: ons.length ? Math.min(...ons) : null,
            framesBackToRest: back >= 0 ? back : null,
            standsOnTheWayBack: stands,
            largestStep: big,
            scrimFewestAfter: sq.some((s) => s.s !== null) ? Math.min(...sq.filter((s) => s.s !== null).map((s) => s.s)) : null,
            after,
            onScreen: ons.slice(0, 40),
        };
        if (after.pressLandsOn !== null && after.pressLandsOn !== undefined) {
            await page.mouse.click(40, 40);
            await sleep(300);
            res.pageButtonActed = (await page.evaluate(() => window.__r8Pressed)) > 0;
            res.asksAfterClick = await page.evaluate(() => window.__r8Asks);
        }
        return res;
    });
}

// ── turn ─────────────────────────────────────────────────────────────────────
function turnRead(fs, axis, newWay) {
    const iTurn = at(fs, "turn");
    const all = series(fs, at(fs, "open"), axis);
    const tTurn = fs[iTurn].t;
    const before = all.filter((s) => s.t < tTurn);
    const after = all.filter((s) => s.t >= tTurn);
    const ref = before.at(-1)?.on ?? null;
    const seq = [ref, ...after.map((s) => s.on)];
    let stands = 0;
    for (let i = 1; i < seq.length && seq[i] === seq[i - 1]; i += 1) stands += 1;
    let first = null;
    let oldWay = 0;
    for (let i = 1; i < seq.length; i += 1) {
        const d = Math.sign((seq[i] ?? 0) - (seq[i - 1] ?? 0));
        if (d === newWay) {
            first = i;
            break;
        }
        if (d === -newWay) oldWay += 1;
    }
    let big = 0;
    const ons = all.map((s) => s.on).filter((v) => v !== null);
    for (let i = 1; i < ons.length; i += 1) big = Math.max(big, Math.abs(ons[i] - ons[i - 1]));
    return {
        aroundTurn: [...before.slice(-3).map((s) => s.on), "|", ...after.slice(0, 8).map((s) => s.on)],
        standsAfterTurn: stands,
        firstFrameNewWay: first,
        oldWayFrames: oldWay,
        largestStep: big,
        end: ons.at(-1) ?? null,
        msTurnToFirstFrame: after[0] ? Math.round(after[0].t - tTurn) : null,
    };
}

async function turnCell(browser, dev, query, axis, mode) {
    return withCell(browser, dev, async (page) => {
        await load(page, query, true);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await press(page, dev, trig);
        if (mode === "escape") {
            await sleep(160);
            await page.evaluate(() => window.__mark("turn"));
            await page.keyboard.press("Escape");
            await sleep(1400);
            return turnRead(await frames(page), axis, -1);
        }
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(160);
        await page.evaluate(() => window.__mark("turn"));
        await page.click('[data-testid="trigger"]', { force: true, timeout: 5000 });
        await sleep(1400);
        return turnRead(await frames(page), axis, 1);
    });
}

// ── reaim ────────────────────────────────────────────────────────────────────
async function reaimCell(browser, to, late) {
    const dev = chrome ? "phone" : "phone-mouse";
    return withCell(browser, dev, async (page) => {
        await load(page, `r8=1&c=reaim&to=${to}&late=${late}`, false);
        // The trigger sits below the page's blocks: bring it into view before the press.
        await page.locator('[data-testid="trigger"]').scrollIntoViewIfNeeded();
        await sleep(200);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await press(page, dev, trig);
        await sleep(1300);
        const fs = await frames(page);
        const aimed = await page.evaluate(() => window.__r8Aimed);
        const iOpen = at(fs, "open");
        const sq = series(fs, iOpen, "y");
        const ons = sq.map((s) => s.on ?? 0);
        const restPx = ons.at(-1) ?? 0;
        if (typeof aimed !== "number") throw new Error("the host never wrote its rung (the sheet did not open)");
        const iAim = sq.findIndex((s) => s.t >= aimed);
        let stands = 0;
        let back = 0;
        let big = 0;
        const standAt = [];
        for (let i = 1; i < ons.length; i += 1) {
            big = Math.max(big, Math.abs(ons[i] - ons[i - 1]));
            const mid = ons[i - 1] > 2 && ons[i - 1] < restPx - 2;
            if (mid && ons[i] === ons[i - 1]) {
                stands += 1;
                standAt.push([i - iAim, ons[i]]);
            }
            if (ons[i] < ons[i - 1] - 0.5) back += 1;
        }
        return {
            restPx,
            aimedMs: Math.round(aimed - fs[iOpen].t),
            aroundAim: [...ons.slice(Math.max(0, iAim - 3), iAim), "|", ...ons.slice(iAim, iAim + 6)],
            standsMidTravel: stands,
            standAt,
            framesMovingBack: back,
            largestStep: big,
        };
    });
}

// ── halo ─────────────────────────────────────────────────────────────────────
async function haloCell(browser, dev, query, side) {
    return withCell(browser, dev, async (page) => {
        await load(page, query, true);
        const trig = await centre(page, '[data-testid="trigger"]');
        await page.evaluate(sampler);
        await sleep(100);
        await page.evaluate(() => window.__mark("open"));
        await press(page, dev, trig);
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        await page.keyboard.press("Escape");
        await sleep(1400);
        const fs = await frames(page);
        const iClose = at(fs, "close");
        const lead = (b) => (side === "right" ? b[0] : b[1]);
        const gaps = { open: [], close: [] };
        let atRest = null;
        fs.forEach((f, i) => {
            if (f.mark !== undefined || !f.p || !f.h) return;
            const g = Math.round(Math.abs(lead(f.h) - lead(f.p)) * 10) / 10;
            if (i < iClose) {
                gaps.open.push(g);
                atRest = g;
            } else gaps.close.push(g);
        });
        const sum = (a) => ({ frames: a.length, largest: a.length ? Math.max(...a) : null, over1px: a.filter((g) => g > 1).length });
        return { open: sum(gaps.open), close: sum(gaps.close), atRest, openGaps: gaps.open.slice(0, 40), closeGaps: gaps.close.slice(0, 40) };
    });
}

const GPU_ARGS = ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"];
const browser = await (engine === "webkit" ? webkit : chromium).launch(chrome ? { headless: true, args: gpu ? GPU_ARGS : [] } : { headless: true });
const result = { engine, port, lane, gpu, browser: browser.version(), at: new Date().toISOString(), cells: {} };
const put = (id, r) => {
    result.cells[id] = r;
    console.log(engine, id, JSON.stringify(r));
};
try {
    if (lane === "held") {
        put("rail-peek", await heldCell(browser, "land-mouse", "r8=1&c=rail", "x", 260, 0, 4));
        put("rail-open", await heldCell(browser, "land-mouse", "r8=1&c=rail&at=open", "x", 260, 0, 4));
        if (chrome) put("rail-peek-touch", await heldCell(browser, "land", "r8=1&c=rail", "x", 260, 0, 4));
        put("held", await heldCell(browser, "phone-mouse", "r8=1&c=held", "y", 0, 300, 5));
        put("kf-upright", await heldCell(browser, "phone-mouse", "r8=1&c=kf-upright", "y", 0, 220, 4));
        put("kf-upright-now", await heldCell(browser, "phone-mouse", "r8=1&c=kf-upright&close=now", "y", 0, 220, 4));
    } else if (lane === "turn") {
        const tall = chrome ? "phone" : "phone-mouse";
        for (let run = 1; run <= 3; run += 1) {
            put(`right-escape#${run}`, await turnCell(browser, "desk", "ps=1&s=xdet&side=right&modal=0&n=4", "x", "escape"));
            put(`right-reopen#${run}`, await turnCell(browser, "desk", "ps=1&s=xdet&side=right&modal=0&n=4", "x", "reopen"));
            put(`tall-escape#${run}`, await turnCell(browser, tall, "ps=1&s=xdet&side=bottom&modal=0&tall=1&n=4", "y", "escape"));
        }
    } else if (lane === "reaim") {
        for (let run = 1; run <= 2; run += 1)
            for (const [to, late] of [["0.42", 3], ["1", 3], ["0.42", 12], ["1", 12]]) put(`to-${to}-at-${late}#${run}`, await reaimCell(browser, to, late));
    } else if (lane === "halo") {
        put("right-det", await haloCell(browser, "desk", "ps=1&s=xdet&side=right&n=4", "right"));
        put("det-tall", await haloCell(browser, chrome ? "phone" : "phone-mouse", "ps=1&s=xdet&side=bottom&tall=1&n=4", "bottom"));
    } else throw new Error(`no lane ${lane}`);
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
