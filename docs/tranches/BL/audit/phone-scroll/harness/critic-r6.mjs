// critic-r6.mjs — the round-6 critic's lanes on the sixth round's cure.
//
//   node critic-r6.mjs <chromium|webkit> <port> <out.json> <lane>
//
// lane "hist": a host that closes a sheet on a later task. The critic's page (?k6=1&c=hist):
//   atlas's data viewer and glossary shape on a phone, a modal bottom sheet with detents [1]
//   whose open state follows the URL and whose host answers a close by going Back (the
//   dialog closes at the popstate). Also the same host answering by a timer (0, 16, 30 and
//   50 ms) and on the next frame. 390x844; a finger in Chromium (CDP touch events) and a mouse in
//   both engines; in Chromium also with the CPU slowed 4x (atlas's films' rate). The header
//   is dragged down 420 px in 6 steps 16 ms apart and let go. Every animation frame from
//   the press reads the plate's px on screen. Read: px at the release, then each frame's;
//   the frames on which the plate rises by more than a pixel before it goes, and the most it
//   rises above where it was let go; when it is gone; the host's answer's delay.
//
// lane "histcpu": the "hist" lane's Back-routed cell at 4x CPU in Chromium, eight runs by a
//   finger and eight by a mouse.
//
// lane "fling": a hard fling on a sheet whose host keeps it open (the build's hosts page,
//   ?r8=1): keyframes.js's landscape rail at 844x390 (300 px toward the edge in 2 steps; a
//   mouse in both engines, a finger in Chromium) and Home Assistant's held sheet at 390x844
//   (380 px down in 2 steps, a mouse). Read: the fewest px after the release, the frames at
//   0 px while the dialog is open, the least `--detent-t` written, and where it ends.
//
// lane "settle": a close that starts while the box grows toward a higher rung (the build's
//   hosts page, ?r8=1&c=reaim with no write): at 390x844 (a finger in Chromium, a mouse in
//   WebKit) the sheet rests at 0.5 of [0.5, 1]; the grip's ArrowUp or a flick up on the
//   header sends it toward 1, and Escape follows 40 to 120 ms later. Read: px on screen on
//   the frames around the Escape, and the frames the box stands still before it first falls.
//
// lane "idle": a close from rest on a page that has stood still (?k6=1&c=idle, 390x844, a
//   mouse): open by the trigger, let it rest 4.5 s with no frame loop of the lane's, then
//   Escape. Read in the task that starts the close: the plate's animations (start time,
//   current time, pending), the timeline's time and the page's clock; then, from a frame
//   loop started by the Escape, the plate's px on each frame. Three runs.
//
// One browser per run, a new context per cell, each closed in finally.
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, lane] = process.argv.slice(2);
const chrome = engine === "chromium";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = devices["iPhone 13"].userAgent;
const DEV = {
    phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: chrome, hasTouch: true, userAgent: UA },
    "phone-mouse": { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 },
    land: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: chrome, hasTouch: true, userAgent: UA },
    "land-mouse": { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 },
};
const TOUCH = new Set(["phone", "land"]);

async function load(page, query) {
    await page.goto(`http://127.0.0.1:${port}/?${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
    await sleep(300);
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
    const tick = (t) => {
        const plate = document.querySelector('[data-slot="sheet-content"]');
        const r = plate?.getBoundingClientRect();
        window.__f.push({
            t,
            p: r ? [r.left, r.top, r.right, r.bottom].map((v) => Math.round(v * 10) / 10) : null,
            op: plate ? eff(plate) : undefined,
            dt: plate ? plate.style.getPropertyValue("--detent-t") : null,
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

async function withCell(browser, dev, fn, cpu) {
    const t0 = Date.now();
    const context = await browser.newContext(DEV[dev]);
    try {
        const page = await context.newPage();
        if (cpu && chrome) {
            const cdp = await context.newCDPSession(page);
            await cdp.send("Emulation.setCPUThrottlingRate", { rate: cpu });
        }
        const res = await fn(page, context);
        return { ...res, cellMs: Date.now() - t0 };
    } catch (e) {
        return { error: String(e).slice(0, 300), cellMs: Date.now() - t0 };
    } finally {
        await context.close();
    }
}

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

const headAt = (page) =>
    page.evaluate(() => {
        const h = document.querySelector('[data-slot="sheet-content"] [data-slot="dialog-header"]');
        const r = h.getBoundingClientRect();
        return [Math.round(r.left + Math.min(24, r.width / 2)), Math.round(r.top + r.height / 2)];
    });

/** The frames after the release: px on screen each frame, and what they show. */
function afterRelease(fs, axis) {
    const iRel = at(fs, "release");
    const tRel = fs[iRel].t;
    const before = fs.slice(0, iRel).filter((f) => f.mark === undefined);
    const sq = fs.slice(iRel).filter((f) => f.mark === undefined).map((f) => ({ t: f.t, on: onScreen(f, axis), op: f.op, dt: f.dt }));
    const relPx = onScreen(before.at(-1), axis);
    let rises = 0;
    let risesShown = 0;
    let peak = relPx ?? 0;
    let low = relPx ?? 0;
    let lowSeen = false;
    let peakAfterLow = 0;
    for (let i = 0; i < sq.length; i += 1) {
        const prev = i === 0 ? relPx : sq[i - 1].on;
        const on = sq[i].on;
        if (on === null || prev === null) continue;
        if (on > prev + 1) {
            rises += 1;
            if ((sq[i].op ?? 0) > 0.1) risesShown += 1;
        }
        peak = Math.max(peak, on);
        if (on < low) low = on;
    }
    // The most the plate climbs back above its lowest point before it goes.
    let lowest = Infinity;
    for (const s of sq) {
        if (s.on === null) break;
        if (s.on < lowest) lowest = s.on;
        else peakAfterLow = Math.max(peakAfterLow, s.on - lowest);
        lowSeen = true;
    }
    const iGone = sq.findIndex((s) => s.on === null);
    const zeroOpen = sq.filter((s) => s.on === 0).length;
    const dts = sq.map((s) => Number.parseFloat(s.dt)).filter((v) => Number.isFinite(v));
    return {
        atRelease: relPx,
        onScreen: sq.slice(0, 40).map((s) => s.on),
        opacity: sq.slice(0, 40).map((s) => (s.op === undefined ? null : Math.round(s.op * 100) / 100)),
        rises,
        risesShown,
        climbAboveRelease: Math.max(0, peak - (relPx ?? 0)),
        climbAfterLowest: lowSeen ? peakAfterLow : null,
        fewest: Math.min(...sq.map((s) => s.on).filter((v) => v !== null)),
        framesAtZero: zeroOpen,
        leastDetentT: dts.length ? Math.min(...dts) : null,
        goneAfterMs: iGone >= 0 ? Math.round(sq[iGone].t - tRel) : null,
        framesToGone: iGone >= 0 ? iGone : null,
    };
}

// ── hist ─────────────────────────────────────────────────────────────────────
async function histCell(browser, dev, extra, cpu) {
    return withCell(
        browser,
        dev,
        async (page, context) => {
            await load(page, `k6=1&c=hist${extra}`);
            await sleep(1500);
            await page.evaluate(sampler);
            await sleep(150);
            const head = await headAt(page);
            await page.evaluate(() => window.__mark("press"));
            await drag(page, context, TOUCH.has(dev), head, 0, 420, 6);
            await sleep(1800);
            const fs = await frames(page);
            const res = afterRelease(fs, "y");
            const w = await page.evaluate(() => ({
                asks: window.__k6Asks,
                hostDelayMs: window.__k6ClosedAt && window.__k6AskedAt ? Math.round((window.__k6ClosedAt - window.__k6AskedAt) * 10) / 10 : null,
                mounted: !!document.querySelector('[data-slot="sheet-content"]'),
                url: location.search,
            }));
            return { ...res, ...w };
        },
        cpu,
    );
}

// ── fling ────────────────────────────────────────────────────────────────────
async function flingCell(browser, dev, query, axis, dx, dy, steps) {
    return withCell(browser, dev, async (page, context) => {
        await load(page, query);
        await sleep(1200);
        await page.evaluate(sampler);
        await sleep(100);
        const head = await headAt(page);
        await page.evaluate(() => window.__mark("press"));
        await drag(page, context, TOUCH.has(dev), head, dx, dy, steps);
        await sleep(1500);
        const fs = await frames(page);
        const res = afterRelease(fs, axis);
        const end = await page.evaluate(() => {
            const p = document.querySelector('[data-slot="sheet-content"]');
            return p ? { detentT: p.style.getPropertyValue("--detent-t"), asks: window.__r8Asks } : { mounted: false };
        });
        return { ...res, end, endPx: res.onScreen.at(-1) };
    });
}

// ── idle ─────────────────────────────────────────────────────────────────────
async function idleCell(browser, dev) {
    return withCell(browser, dev, async (page) => {
        await load(page, "k6=1&c=idle");
        const t = await page.evaluate(() => {
            const b = document.querySelector('[data-testid="trigger"]');
            const r = b.getBoundingClientRect();
            return [r.left + r.width / 2, r.top + r.height / 2];
        });
        await page.mouse.click(t[0], t[1]);
        await sleep(1500);
        await page.evaluate(() => window.__k6ReadAmbient());
        const ambient = await page.evaluate(() => ({ anims: window.__k6Ambient, names: document.getAnimations().slice(0, 6).map((a) => a.animationName ?? a.constructor.name) }));
        const rest = await page.evaluate(() => {
            const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect();
            return Math.round(Math.max(0, Math.min(r.bottom, document.documentElement.clientHeight) - Math.max(r.top, 0)));
        });
        await sleep(3000);
        await page.evaluate(() => {
            window.addEventListener(
                "keydown",
                (e) => {
                    if (e.key !== "Escape") return;
                    window.__escAt = performance.now();
                    window.__f = [];
                    const tick = (t) => {
                        const p = document.querySelector('[data-slot="sheet-content"]');
                        const r = p?.getBoundingClientRect();
                        window.__f.push({ t, on: r ? Math.round(Math.max(0, Math.min(r.bottom, document.documentElement.clientHeight) - Math.max(r.top, 0))) : null });
                        if (window.__f.length < 80) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                },
                { capture: true, once: true },
            );
        });
        await page.keyboard.press("Escape");
        await sleep(1200);
        return page.evaluate((rest) => {
            const fs = window.__f;
            const on = fs.map((f) => f.on);
            const iGone = on.findIndex((v) => v === null);
            return {
                rest,
                escAt: Math.round(window.__escAt * 10) / 10,
                close: window.__k6Close,
                firstFrames: fs.slice(0, 8).map((f) => [Math.round((f.t - window.__escAt) * 10) / 10, f.on]),
                firstStep: on.length > 1 ? rest - on[0] : null,
                framesToGone: iGone,
                goneAfterMs: iGone >= 0 ? Math.round(fs[iGone].t - window.__escAt) : null,
            };
        }, rest);
    }).then((r) => r);
}


// ── settle ───────────────────────────────────────────────────────────────────
// A close that starts while the box grows toward a higher rung: the build's hosts page's
// entity-sheet cell (?r8=1&c=reaim) with no write of its own, a non-modal bottom sheet at
// [0.5, 1] resting at 0.5. The grip's ArrowUp (or a flick up on the header) sends it toward
// 1, and Escape follows `wait` ms later.
async function settleCell(browser, dev, how, wait) {
    return withCell(browser, dev, async (page, context) => {
        await load(page, "r8=1&c=reaim&to=1&late=99999");
        await page.locator('[data-testid="trigger"]').scrollIntoViewIfNeeded();
        await sleep(200);
        const trig = await page.evaluate(() => {
            const r = document.querySelector('[data-testid="trigger"]').getBoundingClientRect();
            return [r.left + r.width / 2, r.top + r.height / 2];
        });
        if (TOUCH.has(dev)) await page.touchscreen.tap(trig[0], trig[1]);
        else await page.mouse.click(trig[0], trig[1]);
        await sleep(1400);
        await page.evaluate(sampler);
        await sleep(100);
        if (how === "key") {
            await page.evaluate(() => {
                const g = document.querySelector('[data-slot="sheet-detent-handle"]');
                g.focus();
                window.__mark("raise");
                g.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true }));
            });
        } else {
            const head = await headAt(page);
            await page.evaluate(() => window.__mark("raise"));
            await drag(page, context, TOUCH.has(dev), head, 0, -160, 3);
        }
        await sleep(wait);
        await page.evaluate(() => window.__mark("turn"));
        await page.keyboard.press("Escape");
        await sleep(1200);
        const fs = await frames(page);
        const iTurn = at(fs, "turn");
        const all = fs.filter((f) => f.mark === undefined);
        const tTurn = fs[iTurn].t;
        const before = all.filter((f) => f.t < tTurn).map((f) => onScreen(f, "y"));
        const after = all.filter((f) => f.t >= tTurn).map((f) => onScreen(f, "y"));
        const seq = [before.at(-1), ...after];
        // Frames after the Escape on which the box stands where it stood, before its first fall.
        let stands = 0;
        let rises = 0;
        for (let i = 1; i < seq.length; i += 1) {
            if (seq[i] === null) break;
            if (seq[i] < seq[i - 1]) break;
            if (seq[i] === seq[i - 1]) stands += 1;
            else rises += 1;
        }
        const iGone = after.findIndex((v) => v === null);
        return {
            aroundTurn: [...before.slice(-4), "|", ...after.slice(0, 10)],
            risingAtTurn: before.length > 1 ? before.at(-1) - before.at(-2) : null,
            standsBeforeFall: stands,
            risesBeforeFall: rises,
            goneAfterFrames: iGone,
        };
    });
}

async function main() {
    const browser = await (chrome ? chromium : webkit).launch({ headless: true });
    const res = { engine, port, lane, version: browser.version(), cells: {} };
    try {
        if (lane === "hist") {
            const devs = chrome ? ["phone", "phone-mouse"] : ["phone-mouse"];
            for (const dev of devs) {
                for (const [name, extra] of [["back", ""], ["lag0", "&lag=0"], ["raf", "&lag=raf"], ["lag16", "&lag=16"], ["lag30", "&lag=30"], ["lag50", "&lag=50"], ["back-free", "&modal=0"]]) {
                    for (const run of [1, 2]) res.cells[`${name}/${dev}/${run}`] = await histCell(browser, dev, extra, 0);
                }
            }
            if (chrome) for (const run of [1, 2]) res.cells[`back/phone/cpu4/${run}`] = await histCell(browser, "phone", "", 4);
        } else if (lane === "histcpu") {
            // atlas's Back-routed close at 4x CPU in Chromium, eight runs per input.
            for (const dev of ["phone", "phone-mouse"]) for (const run of [1, 2, 3, 4, 5, 6, 7, 8]) res.cells[`back/${dev}/cpu4/${run}`] = await histCell(browser, dev, "", 4);
        } else if (lane === "fling") {
            const rail = chrome ? ["land-mouse", "land"] : ["land-mouse"];
            for (const dev of rail) for (const run of [1, 2]) res.cells[`rail/${dev}/${run}`] = await flingCell(browser, dev, "r8=1&c=rail", "x", 300, 0, 2);
            for (const run of [1, 2]) res.cells[`held/phone-mouse/${run}`] = await flingCell(browser, "phone-mouse", "r8=1&c=held", "y", 0, 380, 2);
        } else if (lane === "settle") {
            const dev = chrome ? "phone" : "phone-mouse";
            for (const [how, wait] of [["key", 60], ["key", 120], ["fling", 40], ["fling", 100]])
                for (const run of [1, 2]) res.cells[`${how}-${wait}/${dev}/${run}`] = await settleCell(browser, dev, how, wait);
        } else if (lane === "idle") {
            for (const run of [1, 2, 3]) res.cells[`idle/${run}`] = await idleCell(browser, "phone-mouse");
        }
    } finally {
        await browser.close();
    }
    writeFileSync(out, JSON.stringify(res, null, 1));
    console.log(`wrote ${out}`);
}
main().catch((e) => {
    console.error(e);
    process.exit(1);
});
