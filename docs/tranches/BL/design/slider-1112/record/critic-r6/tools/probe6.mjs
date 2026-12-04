// Critic r6 probe (the round-5 critic's probe5.mjs with four cells added): node probe6.mjs <chromium|webkit> <port> <out.json> <labels> <cells>
// The round-4 critic's dock and grab page (app4). One browser per run, a new context per
// cell, each context and the browser closed in a finally. Chromium's touches are CDP touch
// sequences on a phone at 390; Playwright WebKit has taps only. Every cell records the
// page's uncaught errors and console errors.
//   errs   (Chromium) the grab page: a vertical swipe, a press that wanders, a tap, a slide,
//          and two fingers (A rests, B lands beside it, both lift): what the site hears,
//          what the slider emits, the page's scroll, and every error
//   dock2  (Chromium) the dock page: two fingers rest 7 s on its slider; the dock at 3, 6.5
//          and 7.5 s, and after the lift
//   dockswipe (Chromium) the dock page: a vertical swipe from the slider, then 7 s at rest
//   wtap   (WebKit) the grab page and the dock page: taps, what the site hears, the slider's
//          emits, the dock, and every error
//   kf     (Chromium) the app5 page, a scrub whose wrapper captures the pointer as keyframes'
//          does, on its own and in an open dock: a tap, then a second tap, then a slide; after
//          each, the slider's emits, the wrapper's gesture, and whether the thumb follows the
//          model's clock
//   wkf    (WebKit) the same page: two taps, read the same way
//   kfdark, kfrm (Chromium) kf in dark, and under Reduce Motion
//   wkfdark (WebKit) wkf in dark
//   kfthumb (Chromium) kf with the clock stopped (play=0): a tap at 0.3, then a slide from
//          0.3, which lands on the thumb and glides, then a tap at 0.6; and the same in dark
//          under Reduce Motion
//   dock2cancel (Chromium) the dock page: two fingers rest 1 s, then the touch is cancelled
//          (a pan the page takes); the dock at 3, 6.5 and 7.5 s after
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
const LABELS = labelArg.split(","), CELLS = cellArg.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const phone = (extra = {}) => ({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, ...extra });
let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sl=1&${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__slReady === true, null, { timeout: 20000 });
    await sleep(300);
}
function watch(page) {
    const errors = [];
    page.on("pageerror", (e) => errors.push(`pageerror: ${String(e.message ?? e).slice(0, 200)}`));
    page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text().slice(0, 200)}`); });
    return errors;
}
const track = (page, n) => page.evaluate((n) => {
    const r = document.querySelector(`[data-name="${n}"] .slider-track`).getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
}, n);
const logOf = (page, n) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sl[n] ?? null)), n);
const now = (page, n) => page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), n);
const pts = (...p) => p.map(([x, y], i) => ({ x, y, id: i + 1 }));
const touch = (cdp, type, points) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: points });
const dockState = (page) => page.evaluate(() => ({ open: window.__dockOpen(), held: !!document.querySelector('[data-name="d"][data-held]') }));

const GRAB = {
    swipe: async (cdp, x, y) => { await touch(cdp, "touchStart", pts([x, y])); for (let i = 1; i <= 15; i++) { await sleep(16); await touch(cdp, "touchMove", pts([x + (i % 2), y - 10 * i])); } await touch(cdp, "touchEnd", []); },
    wander: async (cdp, x, y) => { await touch(cdp, "touchStart", pts([x, y])); for (const [dx, dy] of [[3, 1], [6, 3], [9, 4], [12, 5]]) { await sleep(16); await touch(cdp, "touchMove", pts([x + dx, y + dy])); } await sleep(16); await touch(cdp, "touchEnd", []); },
    tap: async (cdp, x, y) => { await touch(cdp, "touchStart", pts([x, y])); await sleep(40); await touch(cdp, "touchEnd", []); },
    slide: async (cdp, x, y) => { await touch(cdp, "touchStart", pts([x, y])); for (let i = 1; i <= 15; i++) { await sleep(16); await touch(cdp, "touchMove", pts([x + 4 * i, y])); } await sleep(16); await touch(cdp, "touchEnd", []); },
    two: async (cdp, x, y) => { await touch(cdp, "touchStart", pts([x, y])); await sleep(60); await touch(cdp, "touchStart", pts([x, y], [x - 60, y])); await sleep(120); await touch(cdp, "touchEnd", []); },
    slidetwo: async (cdp, x, y) => {
        await touch(cdp, "touchStart", pts([x, y]));
        for (let i = 1; i <= 6; i++) { await sleep(16); await touch(cdp, "touchMove", pts([x + 4 * i, y])); }
        await touch(cdp, "touchStart", pts([x + 24, y], [x - 80, y]));
        for (let i = 1; i <= 4; i++) { await sleep(16); await touch(cdp, "touchMove", pts([x + 24 + 4 * i, y], [x - 80, y])); }
        await sleep(16); await touch(cdp, "touchEnd", []);
    },
};

const kfState = (page) => page.evaluate(() => {
    const now = Number(document.querySelector('[data-name="k"] [role="slider"]').getAttribute("aria-valuenow"));
    const model = window.__model();
    return { now, model, follows: Math.abs(now - model) < 0.0001, held: !!document.querySelector('[data-name="k"][data-held]'), dock: window.__dockOpen() };
});
async function kfRun(browser, s, gestures, q = "", extra = {}) {
    const ctx = await browser.newContext(phone(extra));
    try {
        const page = await ctx.newPage(); const errors = watch(page); await open(page, `s=${s}${q}`);
        const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
        const t = await track(page, "k");
        const y = t.y + t.h / 2;
        const steps = [{ at: "load", ...(await kfState(page)) }];
        await sleep(500);
        steps.push({ at: "load+500", ...(await kfState(page)) });
        for (const [name, frac] of gestures) {
            const x = t.x + t.w * frac;
            if (name === "tap" && cdp) await GRAB.tap(cdp, x, y);
            else if (name === "tap") await page.touchscreen.tap(x, y);
            else await GRAB.slide(cdp, x, y);
            await sleep(300);
            steps.push({ at: `${name}@${frac}+300`, ...(await kfState(page)), log: await logOf(page, "k") });
            await sleep(700);
            steps.push({ at: `${name}@${frac}+1000`, ...(await kfState(page)) });
        }
        return { steps, errors };
    } finally { await ctx.close(); }
}

const CELL = {
    async kf(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const gestures = [["tap", 0.6], ["tap", 0.3], ["slide", 0.3]];
        return { kf: await kfRun(browser, "kf", gestures), kfdock: await kfRun(browser, "kfdock", gestures) };
    },
    async wkf(browser) {
        const gestures = [["tap", 0.6], ["tap", 0.3]];
        return { kf: await kfRun(browser, "kf", gestures), kfdock: await kfRun(browser, "kfdock", gestures) };
    },
    async kfdark(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const gestures = [["tap", 0.6], ["tap", 0.3], ["slide", 0.3]];
        return { kf: await kfRun(browser, "kf", gestures, "&dark=1"), kfdock: await kfRun(browser, "kfdock", gestures, "&dark=1") };
    },
    async kfrm(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const gestures = [["tap", 0.6], ["tap", 0.3], ["slide", 0.3]];
        const rm = { reducedMotion: "reduce" };
        return { kf: await kfRun(browser, "kf", gestures, "", rm), kfdock: await kfRun(browser, "kfdock", gestures, "", rm) };
    },
    async wkfdark(browser) {
        const gestures = [["tap", 0.6], ["tap", 0.3]];
        return { kf: await kfRun(browser, "kf", gestures, "&dark=1"), kfdock: await kfRun(browser, "kfdock", gestures, "&dark=1") };
    },
    async kfthumb(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const gestures = [["tap", 0.3], ["slide", 0.3], ["tap", 0.6]];
        const rm = { reducedMotion: "reduce" };
        return {
            kf: await kfRun(browser, "kf", gestures, "&play=0"),
            kfdock: await kfRun(browser, "kfdock", gestures, "&play=0"),
            kfDarkRm: await kfRun(browser, "kf", gestures, "&play=0&dark=1", rm),
            kfdockDarkRm: await kfRun(browser, "kfdock", gestures, "&play=0&dark=1", rm),
        };
    },
    async dock2cancel(browser) {
        if (engine !== "chromium") return { skipped: "no held touches in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); const errors = watch(page); await open(page, "s=dock");
            const cdp = await ctx.newCDPSession(page);
            const t = await track(page, "d");
            const y = t.y + t.h / 2;
            await touch(cdp, "touchStart", pts([t.x + t.w * 0.6, y]));
            await sleep(60);
            await touch(cdp, "touchStart", pts([t.x + t.w * 0.6, y], [t.x + t.w * 0.3, y]));
            await sleep(1000);
            const before = await dockState(page);
            await touch(cdp, "touchCancel", []);
            const samples = [];
            let at = 0;
            for (const when of [3000, 6500, 7500]) { await sleep(when - at); at = when; samples.push({ at: when, ...(await dockState(page)) }); }
            return { before, samples, now: await now(page, "d"), log: await logOf(page, "d"), errors };
        } finally { await ctx.close(); }
    },
    async errs(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const res = {};
        for (const [name, run] of Object.entries(GRAB)) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); const errors = watch(page); await open(page, "s=grab");
                const cdp = await ctx.newCDPSession(page);
                const t = await track(page, "g");
                await run(cdp, t.x + t.w * (name.startsWith("slide") ? 0.3 : 0.6), t.y + t.h / 2);
                await sleep(500);
                res[name] = { scrollY: await page.evaluate(() => scrollY), now: await now(page, "g"), log: await logOf(page, "g"), errors };
            } finally { await ctx.close(); }
        }
        return res;
    },
    async dock2(browser) {
        if (engine !== "chromium") return { skipped: "no held touches in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); const errors = watch(page); await open(page, "s=dock");
            const cdp = await ctx.newCDPSession(page);
            const atMount = await dockState(page);
            const t = await track(page, "d");
            const y = t.y + t.h / 2;
            await touch(cdp, "touchStart", pts([t.x + t.w * 0.6, y]));
            await sleep(60);
            await touch(cdp, "touchStart", pts([t.x + t.w * 0.6, y], [t.x + t.w * 0.3, y]));
            const samples = [];
            let at = 0;
            for (const when of [3000, 6500, 7500]) { await sleep(when - at); at = when; samples.push({ at: when, ...(await dockState(page)) }); }
            await touch(cdp, "touchEnd", []);
            await sleep(300);
            return { atMount, samples, afterLift: await dockState(page), now: await now(page, "d"), log: await logOf(page, "d"), errors };
        } finally { await ctx.close(); }
    },
    async dockswipe(browser) {
        if (engine !== "chromium") return { skipped: "no touch moves in Playwright WebKit" };
        const ctx = await browser.newContext(phone());
        try {
            const page = await ctx.newPage(); const errors = watch(page); await open(page, "s=dock");
            const cdp = await ctx.newCDPSession(page);
            const t = await track(page, "d");
            await GRAB.swipe(cdp, t.x + t.w * 0.5, t.y + t.h / 2);
            const after = await dockState(page);
            await sleep(7000);
            return { after, at7s: await dockState(page), scrollY: await page.evaluate(() => scrollY), now: await now(page, "d"), log: await logOf(page, "d"), errors };
        } finally { await ctx.close(); }
    },
    async wtap(browser) {
        const res = {};
        for (const s of ["grab", "dock"]) {
            const ctx = await browser.newContext(phone());
            try {
                const page = await ctx.newPage(); const errors = watch(page); await open(page, `s=${s}`);
                const n = s === "grab" ? "g" : "d";
                const t = await track(page, n);
                const y = t.y + t.h / 2;
                const before = s === "dock" ? await dockState(page) : null;
                await page.touchscreen.tap(t.x + t.w * 0.25, y); await sleep(300);
                await page.touchscreen.tap(t.x + t.w * 0.75, y); await sleep(300);
                res[s] = { before, after: s === "dock" ? await dockState(page) : null, now: await now(page, n), log: await logOf(page, n), errors };
            } finally { await ctx.close(); }
        }
        return res;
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
