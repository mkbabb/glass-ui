// Critic r3 probe: the round-3 build seat's probe (tools/r3/probe.mjs) with its cells
// unchanged, and the critic's cells added:
//   holdtwo    (Chromium) `loupe` at 390: A slides, B lands and slides; the hold, the
//              veil and the value; then A at rest, B lands, both lift
//   tapfocus   a tap on the track and one on the thumb: the compatibility mouse events,
//              the focused element and its ring
//   stillglide (Chromium) a thumb press, 12 px along in two moves, then a still finger
//   rangeglide (Chromium) a thumb drag on a range's upper end, from its centre and from
//              12 px outward (M-15's target): its largest one-frame step, and which end moved
//   vglide     (Chromium) a thumb drag on a vertical range's lower end
// Slider lane, round 3 (the critic's round-2 probe, with its twofinger cell reading the hold,
// and the twoslide and glide cells added): node probe.mjs <chromium|webkit> <port> <out.json> <labels> <cells>
// One browser per run, a new context per cell, each context and the browser closed in a
// finally. Chromium's touches are CDP touch sequences; Playwright WebKit has taps only.
//   twofinger  (Chromium) finger A held on the track, finger B lands and slides along
//   catchup    (Chromium) a thumb drag at 2 px a frame: the thumb's largest one-frame step
//   twoslide   (Chromium) a slide under way on the track; a second finger lands, slides, lifts
//   glide      (Chromium) a thumb drag read every frame: slow, slow under Reduce Motion, a
//              flick, and a lift 12 px in, while the thumb is still gliding
//   swipe      (Chromium) a vertical swipe on the track: page scroll and value
//   tap        a tap at 25 %: updates and commits
//   vjs        value.js's lock on: taps on the slider and the range
//   ends2      M-15's ends in every direction, inversion and orientation, light and dark
//   veil       1440 mouse, `loupe`: the veil and the lens after a release, motion and reduced
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
const LABELS = labelArg.split(","), CELLS = cellArg.split(",");
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (n) => Math.round(n * 100) / 100;
const phone = (scheme = "light") => ({ colorScheme: scheme, viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: UA });
const desk = (reduced) => ({ colorScheme: "light", viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, reducedMotion: reduced ? "reduce" : "no-preference" });
let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sl=1&${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__slReady === true, null, { timeout: 20000 });
    await sleep(300);
}
const geo = (page, n) => page.evaluate((n) => {
    const root = document.querySelector(`[data-name="${n}"]`);
    const rr = root.getBoundingClientRect(), tr = root.querySelector(".slider-track").getBoundingClientRect();
    return { root: { x: rr.left, y: rr.top, w: rr.width, h: rr.height }, track: { x: tr.left, y: tr.top, w: tr.width, h: tr.height },
        thumbs: [...root.querySelectorAll(".slider-thumb")].map((t) => { const r = t.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width, h: r.height }; }) };
}, n);
const logOf = (page, n) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sl[n] ?? { update: [], commit: [], grab: 0, release: 0 })), n);
const heldOf = (page, n) => page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).hasAttribute("data-held"), n);
const now = (page, n) => page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), n);
const tp = (id, x, y) => ({ x, y, id });
async function cdpTap(cdp, x, y) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x, y)] });
    await sleep(40);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
async function tap(page, cdp, x, y) { if (cdp) await cdpTap(cdp, x, y); else await page.touchscreen.tap(x, y); await sleep(250); }

const CELL = {
    async twofinger(browser) {
        if (engine !== "chromium") return { skipped: "no multi-touch in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            const ax = g.track.x + g.track.w * 0.8, bx = g.track.x + g.track.w * 0.2;
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, ax, y)] });
            await sleep(60);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, ax, y), tp(2, bx, y)] });
            for (let i = 1; i <= 6; i++) { await sleep(20); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y), tp(2, bx + 8 * i, y)] }); }
            await sleep(120);
            const during = { log: await logOf(page, "o"), now: await now(page, "o"), scrollY: await page.evaluate(() => scrollY), held: await heldOf(page, "o") };
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(250);
            const afterBoth = { log: await logOf(page, "o"), now: await now(page, "o"), held: await heldOf(page, "o") };
            // a lone tap afterwards: the slider takes it, and its hold comes and goes
            await tap(page, cdp, g.track.x + g.track.w * 0.3, y);
            return { aAt: 0.8, bFrom: 0.2, bTravel: 48, duringBMoves: during, afterBoth, thenTap: { log: await logOf(page, "o"), now: await now(page, "o"), held: await heldOf(page, "o") } };
        } finally { await ctx.close(); }
    },
    async twoslide(browser) {
        if (engine !== "chromium") return { skipped: "no multi-touch in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            const bx = g.track.x + g.track.w * 0.2;
            let ax = g.track.x + g.track.w * 0.6;
            // every press and release on the page, by pointer, read before the root sees it
            await page.evaluate(() => { window.__pe = []; for (const t of ["pointerdown", "pointerup", "pointercancel"]) window.addEventListener(t, (e) => window.__pe.push(`${t.slice(7)}:${e.pointerId}`), true); });
            const read = async () => ({ now: await now(page, "o"), log: await logOf(page, "o"), held: await heldOf(page, "o"), pe: await page.evaluate(() => window.__pe.slice()) });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, ax, y)] });
            for (let i = 1; i <= 10; i++) { await sleep(17); ax += 2; await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y)] }); }
            await sleep(150);
            const aSliding = await read();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, ax, y), tp(2, bx, y)] });
            for (let i = 1; i <= 6; i++) { await sleep(20); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y), tp(2, bx + 8 * i, y)] }); }
            await sleep(120);
            const duringB = await read();
            // Meant to lift B alone. It does not: in Chromium 149 a touchMove that leaves B's point out
            // releases nothing (the pointer log shows B's up only with A's, at the final touchEnd), and
            // CDP's touchEnd releases every point. So this step is one more A move with B still down.
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y)] });
            await sleep(150);
            const afterBLifts = await read();
            for (let i = 1; i <= 8; i++) { await sleep(17); ax += 2; await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y)] }); }
            await sleep(120);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(250);
            return { aFrom: 0.6, bFrom: 0.2, aSliding, duringB, afterBLifts, afterALifts: await read() };
        } finally { await ctx.close(); }
    },
    async glide(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const runs = {
            slow: { reduced: false, moves: Array(20).fill(2), liftAfter: 80 },
            slowReduced: { reduced: true, moves: Array(20).fill(2), liftAfter: 80 },
            flick: { reduced: false, moves: [12, 12, 12, 12], liftAfter: 17 },
            liftMidGlide: { reduced: false, moves: Array(6).fill(2), liftAfter: 17 },
        };
        const res = {};
        for (const [name, run] of Object.entries(runs)) {
            const ctx = await browser.newContext({ ...phone(), reducedMotion: run.reduced ? "reduce" : "no-preference" });
            try {
                const page = await ctx.newPage(); await open(page, "s=one");
                const cdp = await ctx.newCDPSession(page);
                const g = await geo(page, "o");
                const x0 = g.thumbs[0].cx, y = g.track.y + g.track.h / 2;
                await page.evaluate(() => {
                    const t = document.querySelector('[data-name="o"] .slider-thumb');
                    window.__frames = []; window.__run = true; window.__lift = 0;
                    const tick = (now) => { if (!window.__run) return; const r = t.getBoundingClientRect(); window.__frames.push([now, r.left + r.width / 2]); requestAnimationFrame(tick); };
                    requestAnimationFrame(tick);
                });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x0, y)] });
                let x = x0;
                for (const d of run.moves) { await sleep(17); x += d; await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x, y)] }); }
                await sleep(run.liftAfter);
                await page.evaluate(() => { window.__lift = performance.now(); });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(400);
                const { frames, lift } = await page.evaluate(() => { window.__run = false; return { frames: window.__frames, lift: window.__lift }; });
                const steps = frames.slice(1).map((f, i) => r2(Math.abs(f[1] - frames[i][1])));
                const liftIdx = frames.findIndex((f) => f[0] >= lift);
                const after = liftIdx > 0 ? steps.slice(liftIdx - 1) : [];
                const moving = steps.map((d, i) => [d, i]).filter(([d]) => d > 0.01);
                res[name] = {
                    reduced: run.reduced, fingerTravel: x - x0,
                    maxStepPx: Math.max(0, ...steps), maxStepAfterLiftPx: Math.max(0, ...after),
                    stepsWhileMoving: moving.map(([d]) => d),
                    thumbTravelPx: r2(frames[frames.length - 1][1] - frames[0][1]),
                    meanFrameMs: r2((frames[frames.length - 1][0] - frames[0][0]) / (frames.length - 1)),
                    log: await logOf(page, "o"), now: await now(page, "o"),
                };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async catchup(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const res = {};
        for (const from of ["thumb", "track"]) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); await open(page, "s=one");
                const cdp = await ctx.newCDPSession(page);
                const g = await geo(page, "o");
                const x0 = from === "thumb" ? g.thumbs[0].cx : g.track.x + g.track.w * 0.3, y = g.track.y + g.track.h / 2;
                await page.evaluate(() => {
                    const t = document.querySelector('[data-name="o"] .slider-thumb');
                    window.__frames = []; window.__run = true;
                    const tick = () => { if (!window.__run) return; window.__frames.push(t.getBoundingClientRect().left); requestAnimationFrame(tick); };
                    requestAnimationFrame(tick);
                });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x0, y)] });
                for (let i = 1; i <= 20; i++) { await sleep(17); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x0 + 2 * i, y)] }); }
                await sleep(80);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(150);
                const frames = await page.evaluate(() => { window.__run = false; return window.__frames; });
                let maxStep = 0, at = -1, moved = 0;
                for (let i = 1; i < frames.length; i++) { const d = Math.abs(frames[i] - frames[i - 1]); if (d > 0.01) moved++; if (d > maxStep) { maxStep = d; at = i; } }
                res[from] = { maxStepPx: r2(maxStep), atFrame: at, framesMoved: moved, frames: frames.length, start: r2(frames[0]), end: r2(frames[frames.length - 1]), log: await logOf(page, "o") };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async swipe(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            const g = await geo(page, "o"); const x = g.track.x + g.track.w * 0.65, y = g.track.y + g.track.h / 2;
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x, y)] });
            for (let i = 1; i <= 15; i++) { await sleep(16); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x + (i % 2), y - 10 * i)] }); }
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(600);
            return { scrollY: await page.evaluate(() => scrollY), now: await now(page, "o"), log: await logOf(page, "o") };
        } finally { await ctx.close(); }
    },
    async tap(browser) {
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            await tap(page, cdp, g.track.x + g.track.w * 0.25, y);
            const first = { now: await now(page, "o"), log: await logOf(page, "o") };
            await tap(page, cdp, g.track.x + g.track.w * 0.75, y);
            return { first, second: { now: await now(page, "o"), log: await logOf(page, "o") } };
        } finally { await ctx.close(); }
    },
    async vjs(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(phone(scheme));
            try {
                const page = await ctx.newPage(); await open(page, `s=vjs&vjs=1${scheme === "dark" ? "&dark=1" : ""}`);
                const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
                const a = await geo(page, "v0"), b = await geo(page, "v1");
                const ya = a.track.y + a.track.h / 2, yb = b.track.y + b.track.h / 2;
                await tap(page, cdp, a.track.x + a.track.w * 0.25, ya); const t1 = await now(page, "v0");
                await tap(page, cdp, a.track.x + a.track.w * 0.75, ya); const t2 = await now(page, "v0");
                await tap(page, cdp, b.track.x + b.track.w * 0.5, yb); const r1 = await now(page, "v1");
                await tap(page, cdp, b.track.x + b.track.w * 0.9, yb); const rr = await now(page, "v1");
                // a third tap on the slider after the range: no press is left held anywhere
                await tap(page, cdp, a.track.x + a.track.w * 0.4, ya); const t3 = await now(page, "v0");
                res[scheme] = { taps: [t1, t2, t3], rangeTaps: [r1, rr], v0: await logOf(page, "v0"), v1: await logOf(page, "v1") };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async ends2(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(phone(scheme));
            try {
                const page = await ctx.newPage(); await open(page, `s=ends2${scheme === "dark" ? "&dark=1" : ""}`);
                const names = await page.evaluate(() => [...document.querySelectorAll("[data-name]")].map((e) => e.getAttribute("data-name")));
                const rows = {};
                for (const n of names) {
                    const g = await geo(page, n);
                    await page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), n);
                    await sleep(30);
                    const g2 = await geo(page, n);
                    const [lo, hi] = g2.thumbs;
                    const vertical = n.startsWith("v");
                    const ax = vertical ? "cy" : "cx";
                    const sign = Math.sign(lo[ax] - hi[ax]) || (n.includes("-0-") ? -1 : 1); // lower end's outward direction
                    const pt = (t, d) => vertical ? [t.cx, t.cy + d] : [t.cx + d, t.cy];
                    const hit = (x, y) => page.evaluate(([n, x, y]) => {
                        const root = document.querySelector(`[data-name="${n}"]`);
                        const all = [...root.querySelectorAll(".slider-thumb")];
                        const el = document.elementFromPoint(x, y); const t = el?.closest(".slider-thumb");
                        return t && root.contains(t) ? (all.indexOf(t) === 0 ? "lo" : "hi") : el && root.contains(el) ? "track" : "outside";
                    }, [n, x, y]);
                    rows[n] = {
                        rootH: r2(vertical ? g2.root.w : g2.root.h),
                        atLo: await hit(...pt(lo, 0)), atHi: await hit(...pt(hi, 0)),
                        loOut12: await hit(...pt(lo, 12 * sign)), hiOut12: await hit(...pt(hi, -12 * sign)),
                        loIn6: await hit(...pt(lo, -6 * sign)), hiIn6: await hit(...pt(hi, 6 * sign)),
                        gapPx: r2(Math.abs(lo[ax] - hi[ax])),
                    };
                }
                res[scheme] = { rows, scroll: await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth })) };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async engage(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            const g = await geo(page, "o"); const x = g.thumbs[0].cx, y = g.thumbs[0].cy;
            const paint = () => page.evaluate(() => {
                const root = document.querySelector('[data-name="o"]');
                const fill = root.querySelector(".slider-range"), thumb = root.querySelector(".slider-thumb");
                const f = getComputedStyle(fill), t = getComputedStyle(thumb);
                return { held: root.hasAttribute("data-held"), bg: f.backgroundColor, transform: f.transform, backdrop: f.backdropFilter, carriers: root.querySelectorAll(".glass-grasp-carrier").length, thumbShadow: t.boxShadow, thumbTransform: t.transform };
            });
            const rest = await paint();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x, y)] });
            await sleep(350);
            const still = await paint();
            for (let i = 1; i <= 12; i++) { await sleep(17); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x + 3 * i, y)] }); }
            await sleep(350);
            const sliding = await paint();
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(400);
            return { rest, stillPress: still, heldMidSlide: sliding, after: await paint() };
        } finally { await ctx.close(); }
    },
    async veil(browser) {
        const res = {};
        for (const reduced of [false, true]) {
            const ctx = await browser.newContext(desk(reduced));
            try {
                const page = await ctx.newPage(); await open(page, "s=loupe");
                const g = await geo(page, "l"); const x = g.thumbs[0].cx, y = g.thumbs[0].cy;
                const present = () => page.evaluate(() => ({ veil: !!document.querySelector(".glass-focus-veil"), lens: !!document.querySelector(".glass-loupe"), fv: document.querySelector('[data-name="l"]').hasAttribute("data-focus-veil") }));
                await page.mouse.move(x, y); await page.mouse.down();
                for (let i = 1; i <= 10; i++) { await page.mouse.move(x + 3 * i, y); await sleep(16); }
                await sleep(300);
                const held = await present();
                await page.mouse.up();
                const t = [];
                for (const ms of [30, 500, 1500]) { await sleep(ms - (t.length ? [30, 500, 1500][t.length - 1] : 0)); t.push({ ms, ...(await present()) }); }
                res[reduced ? "reduced" : "motion"] = { held, after: t, log: await logOf(page, "l") };
            } finally { await ctx.close(); }
        }
        return res;
    },

    async holdtwo(browser) {
        if (engine !== "chromium") return { skipped: "no multi-touch in Playwright WebKit" };
        const res = {};
        for (const part of ["slideThenSecond", "restThenSecond"]) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); await open(page, "s=loupe");
                const cdp = await ctx.newCDPSession(page);
                const g = await geo(page, "l"); const y = g.thumbs[0].cy; let ax = g.thumbs[0].cx;
                const bx = g.track.x + g.track.w * 0.15;
                const read = async () => ({ ...(await page.evaluate(() => { const r = document.querySelector('[data-name="l"]'); return { held: r.hasAttribute("data-held"), fv: r.hasAttribute("data-focus-veil"), veil: !!document.querySelector(".glass-focus-veil"), lens: !!document.querySelector(".glass-loupe") }; })), now: await now(page, "l"), log: await logOf(page, "l") });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, ax, y)] });
                const out = {};
                if (part === "slideThenSecond") {
                    for (let i = 1; i <= 12; i++) { await sleep(17); ax += 3; await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y)] }); }
                    await sleep(300);
                    out.aSliding = await read();
                } else { await sleep(300); out.aResting = await read(); }
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, ax, y), tp(2, bx, y)] });
                for (let i = 1; i <= 6; i++) { await sleep(20); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y), tp(2, bx + 8 * i, y)] }); }
                await sleep(200);
                out.duringB = await read();
                for (let i = 1; i <= 4; i++) { await sleep(17); ax += 4; await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, ax, y), tp(2, bx + 48, y)] }); }
                await sleep(200);
                out.aMovesWithB = await read();
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(40); out.after40 = await read();
                await sleep(700); out.after740 = await read();
                res[part] = out;
            } finally { await ctx.close(); }
        }
        return res;
    },
    async tapfocus(browser) {
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
            await page.evaluate(() => {
                window.__ev = [];
                const tag = (t) => !t || t === window ? "win" : t === document.body ? "body" : (t.classList?.[0] ?? t.tagName ?? "?");
                for (const t of ["pointerdown", "pointerup", "mousedown", "mouseup", "click", "focusin", "focusout"]) window.addEventListener(t, (e) => window.__ev.push(`${t}:${e.isTrusted ? "T" : "S"}:${tag(e.target)}`), true);
            });
            const read = () => page.evaluate(() => { const a = document.activeElement; const out = { ev: window.__ev.slice(), active: a === document.body ? "body" : (a?.classList?.[0] ?? a?.tagName), ring: !!a?.matches?.(":focus-visible") }; window.__ev = []; return out; });
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            await tap(page, cdp, g.track.x + g.track.w * 0.25, y);
            const track = { ...(await read()), now: await now(page, "o") };
            const g2 = await geo(page, "o");
            await tap(page, cdp, g2.thumbs[0].cx, g2.thumbs[0].cy);
            const thumb = { ...(await read()), now: await now(page, "o") };
            return { track, thumb, log: await logOf(page, "o") };
        } finally { await ctx.close(); }
    },
    async stillglide(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            const g = await geo(page, "o"); const x0 = g.thumbs[0].cx, y = g.track.y + g.track.h / 2;
            await page.evaluate(() => { const t = document.querySelector('[data-name="o"] .slider-thumb'); window.__frames = []; window.__run = true; const tick = (now) => { if (!window.__run) return; const r = t.getBoundingClientRect(); window.__frames.push([now, r.left + r.width / 2]); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x0, y)] });
            await sleep(17); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x0 + 6, y)] });
            await sleep(17); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x0 + 12, y)] });
            const t0 = await page.evaluate(() => performance.now());
            await sleep(450);
            const mid = { thumbMinusFinger: r2((await geo(page, "o")).thumbs[0].cx - (x0 + 12)), now: await now(page, "o") };
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(300);
            const frames = await page.evaluate(() => { window.__run = false; return window.__frames; });
            const steps = frames.slice(1).map((f, i) => [f[0], r2(f[1] - frames[i][1])]).filter(([, d]) => Math.abs(d) > 0.01);
            const lastMove = steps.length ? steps[steps.length - 1][0] : t0;
            return { maxStepPx: Math.max(0, ...steps.map(([, d]) => Math.abs(d))), movingFrames: steps.length, settledMsAfterSecondMove: r2(lastMove - t0), steps: steps.map(([, d]) => d), afterStill: mid, log: await logOf(page, "o") };
        } finally { await ctx.close(); }
    },
    async rangeglide(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const res = {};
        for (const from of ["upperCentre", "upperOut12"]) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); await open(page, "s=vjs");
                const cdp = await ctx.newCDPSession(page);
                const g = await geo(page, "v1"); const hi = g.thumbs[1];
                const x0 = hi.cx + (from === "upperOut12" ? 12 : 0), y = hi.cy;
                const hit = await page.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); const t = el?.closest(".slider-thumb"); const all = [...document.querySelectorAll('[data-name="v1"] .slider-thumb')]; return t ? (all.indexOf(t) === 0 ? "lo" : "hi") : (el?.classList?.[0] ?? el?.tagName); }, [x0, y]);
                await page.evaluate(() => { const ts = [...document.querySelectorAll('[data-name="v1"] .slider-thumb')]; window.__frames = []; window.__run = true; const tick = () => { if (!window.__run) return; window.__frames.push(ts.map((t) => { const r = t.getBoundingClientRect(); return r.left + r.width / 2; })); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, x0, y)] });
                for (let i = 1; i <= 20; i++) { await sleep(17); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, x0 - 2 * i, y)] }); }
                await sleep(80);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(300);
                const frames = await page.evaluate(() => { window.__run = false; return window.__frames; });
                const stepOf = (k) => Math.max(0, ...frames.slice(1).map((f, i) => Math.abs(f[k] - frames[i][k])));
                res[from] = { hit, maxStepLoPx: r2(stepOf(0)), maxStepHiPx: r2(stepOf(1)), hiTravel: r2(frames.at(-1)[1] - frames[0][1]), loTravel: r2(frames.at(-1)[0] - frames[0][0]), now: await now(page, "v1"), log: await logOf(page, "v1") };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async vglide(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=ends2");
            const cdp = await ctx.newCDPSession(page);
            const n = "v-30-70";
            await page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), n);
            await sleep(200);
            const g = await geo(page, n); const lo = g.thumbs[0];
            await page.evaluate((n) => { const t = document.querySelector(`[data-name="${n}"] .slider-thumb`); window.__frames = []; window.__run = true; const tick = () => { if (!window.__run) return; const r = t.getBoundingClientRect(); window.__frames.push(r.top + r.height / 2); requestAnimationFrame(tick); }; requestAnimationFrame(tick); }, n);
            const sy = await page.evaluate(() => scrollY);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [tp(1, lo.cx, lo.cy)] });
            for (let i = 1; i <= 20; i++) { await sleep(17); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [tp(1, lo.cx, lo.cy - 2 * i)] }); }
            await sleep(80);
            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            await sleep(300);
            const frames = await page.evaluate(() => { window.__run = false; return window.__frames; });
            const steps = frames.slice(1).map((f, i) => Math.abs(f - frames[i]));
            return { maxStepPx: r2(Math.max(0, ...steps)), travel: r2(frames.at(-1) - frames[0]), scrolled: (await page.evaluate(() => scrollY)) - sy, now: await now(page, n), log: await logOf(page, n) };
        } finally { await ctx.close(); }
    },

    async taphover(browser) {
        const res = {};
        const ctxs = { phone: phone() };
        if (engine === "chromium") ctxs.touchLaptop = { colorScheme: "light", viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, hasTouch: true };
        for (const [name, opts] of Object.entries(ctxs)) {
            const ctx = await browser.newContext(opts);
            try {
                const page = await ctx.newPage(); await open(page, "s=one");
                const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
                const read = () => page.evaluate(() => { const r = document.querySelector('[data-name="o"]'); const f = r.querySelector(".slider-range"); return { hover: r.matches(":hover"), bg: getComputedStyle(f).backgroundColor, strength: getComputedStyle(f).getPropertyValue("--liquid-fill-strength").trim(), mq: matchMedia("(hover: hover)").matches }; });
                const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
                const rest = await read();
                if (cdp) await cdpTap(cdp, g.track.x + g.track.w * 0.3, y); else await page.touchscreen.tap(g.track.x + g.track.w * 0.3, y);
                await sleep(60); const t60 = await read();
                await sleep(600); const t660 = await read();
                await sleep(1500); const t2160 = await read();
                res[name] = { rest, t60, t660, t2160, now: await now(page, "o") };
            } finally { await ctx.close(); }
        }
        return res;
    },

    async thirdtap(browser) {
        if (engine !== "chromium") return { skipped: "no multi-touch in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); await open(page, "s=one");
            const cdp = await ctx.newCDPSession(page);
            const g = await geo(page, "o"); const y = g.track.y + g.track.h / 2;
            const ax = g.track.x + g.track.w * 0.8, bx = g.track.x + g.track.w * 0.2, cx = g.track.x + g.track.w * 0.3;
            await page.evaluate(() => { window.__pe = []; for (const t of ["pointerdown", "pointerup", "pointercancel"]) window.addEventListener(t, (e) => window.__pe.push(`${t.slice(7)}:${e.pointerId}`), true); });
            const read = async () => ({ now: await now(page, "o"), log: await logOf(page, "o"), held: await heldOf(page, "o"), pe: await page.evaluate(() => window.__pe.slice()) });
            const T = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts });
            await T("touchStart", [tp(1, ax, y)]); await sleep(60);
            await T("touchStart", [tp(1, ax, y), tp(2, bx, y)]); await sleep(60);
            // CDP's touchEnd releases the points it lists (read in this cell's pointer log)
            await T("touchEnd", [tp(1, ax, y)]); await sleep(120);
            const aLifted = await read();
            await T("touchStart", [tp(2, bx, y), tp(3, cx, y)]); await sleep(60);
            await T("touchEnd", [tp(3, cx, y)]); await sleep(250);
            const cTapped = await read();
            await T("touchEnd", []); await sleep(250);
            const bLifted = await read();
            await tap(page, cdp, g.track.x + g.track.w * 0.6, y);
            const lone = await read();
            return { aLifted, cTapped, bLifted, lone };
        } finally { await ctx.close(); }
    },
};

const result = { engine, at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of LABELS) {
        LABEL = label; result.cells[label] = {};
        for (const c of CELLS) {
            try { result.cells[label][c] = await CELL[c](browser); }
            catch (e) { result.cells[label][c] = { error: String(e).slice(0, 400) }; }
        }
    }
} finally { await browser.close(); }
writeFileSync(out, JSON.stringify(result, null, 1));
console.log(`wrote ${out}`);
