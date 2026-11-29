// exits.mjs — how a Sheet leaves, for every side and route (G-2), and the detented
// Sheet's scrim (the scrim law), read on every animation frame.
//
//   node exits.mjs <chromium|webkit> <port> <out.json> [cell-id,...]
//
// A cell is one Sheet and one route. The sheet opens by a tap (phone, 390x844, touch)
// or a click (desktop, 1440x900, mouse), rests 1.2 s, and the route closes it. Every
// frame from before the open to 1.6 s after the close records the plate's presence, its
// effective opacity (its own and every ancestor's computed opacity, multiplied), its box
// and the area of that box on screen, and the scrim's effective opacity.
//
// "Seen" is opacity times the area on screen, as a share of the area on screen at rest
// (the frame before the close). The read per cell: whether it closed, the frame before
// the unmount (its seen share, opacity, px on screen along the anchored axis), how many
// frames showed the plate between the close and the unmount, the largest drop of the
// seen share in one frame, and for a scrim its first value on the open and its last
// before it unmounts, with any frame where it appears from under 0.02 to 0.1 or more, or
// the reverse.
//
// Round 5 of the cure adds the inset cells: the harness's right `drawer` with atlas's
// rule from 768 px (FilterPanel.vue on u/lv-atlas and u/n30-atlas, verbatim but for the
// selector, unlayered): a card 26rem wide set in from the top and the inline end by
// --space-family, auto height, rounded. At 1440x900 and at 844x390, each by mouse and by
// touch. Each cell also reads the open's first painted frame (px of the plate on screen
// and its seen share).
//
// One browser per run, a new context per cell, closed in finally.
// Under the guard: guarded [--exclusive webkit] --timeout 40 -- node exits.mjs ...
import { chromium, webkit, devices } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, only] = process.argv.slice(2);
const UA = devices["iPhone 13"].userAgent;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA };
const DESK = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const DEVICES = {
    phone: PHONE,
    desk: DESK,
    "desk-touch": { ...DESK, hasTouch: true },
    land: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: UA },
    "land-mouse": { viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 },
};
const TOUCH = new Set(["phone", "desk-touch", "land"]);

// atlas's drawer from 768 px, verbatim but for the selector.
const INSET = `@media (min-width: 768px) {
  [data-slot="sheet-content"][data-side="right"] {
    --sheet-travel: calc(100% + var(--space-family));
    inset-block-start: var(--space-family);
    inset-block-end: auto;
    inset-inline-end: var(--space-family);
    inline-size: 26rem;
    max-inline-size: calc(100dvw - 2 * var(--space-family));
    block-size: auto;
    max-block-size: calc(100dvh - 2 * var(--space-family));
    border-radius: var(--radius-3xl);
    display: flex;
    flex-direction: column;
  }
}`;

// [id, device, query, route, scrim point]
const CELLS = [
    ["bottom-modal", "phone", "s=xsheet&side=bottom&n=6", ["escape", "close", "scrim"], [40, 60]],
    ["top-modal", "phone", "s=xsheet&side=top&n=6", ["escape", "close", "scrim"], [40, 800]],
    ["bottom-free", "phone", "s=xsheet&side=bottom&modal=0&n=6", ["escape", "close", "press", "trigger"], null],
    ["det-tall", "phone", "s=xdet&side=bottom&tall=1&n=4", ["escape", "close", "scrim", "drag"], [40, 60]],
    ["pdrawer", "phone", "s=pdrawer&free=1&n=40", ["escape", "close", "press", "drag"], null],
    ["right-modal", "desk", "s=xsheet&side=right&n=6", ["escape", "close", "scrim"], [60, 450]],
    ["left-modal", "desk", "s=xsheet&side=left&n=6", ["escape", "close", "scrim"], [1400, 450]],
    ["right-free", "desk", "s=xsheet&side=right&modal=0&n=6", ["escape", "close", "press", "trigger"], null],
    ["drawer", "desk", "s=drawer&n=10", ["escape", "close", "trigger"], null],
    ["right-det", "desk", "s=xdet&side=right&n=4", ["escape", "close", "scrim"], [60, 450]],
    ["left-det", "desk", "s=xdet&side=left&n=4", ["escape", "close"], null],
    // Round 4 of the cure: the trigger route on the detented sheets, where the trigger is in
    // reach (a non-modal sheet at its 0.7 rung, and atlas's phone drawer with its trigger in
    // a bar over its foot).
    ["det-free", "phone", "s=xdet&side=bottom&modal=0&tall=1&n=4", ["escape", "close", "press", "trigger"], null],
    ["pdrawer-bar", "phone", "s=pdrawer&free=1&bar=1&n=40", ["trigger"], null],
    ["right-det-free", "desk", "s=xdet&side=right&modal=0&n=4", ["escape", "close", "trigger"], null],
    // Round 5: atlas's inset drawer at 1440 and at 844x390, by mouse and by touch.
    ["inset-desk", "desk", "s=drawer&n=10", ["escape", "close", "trigger"], null, INSET],
    ["inset-desk-touch", "desk-touch", "s=drawer&n=10", ["escape", "close", "trigger"], null, INSET],
    ["inset-land", "land", "s=drawer&n=10", ["escape", "close", "trigger"], null, INSET],
    ["inset-land-mouse", "land-mouse", "s=drawer&n=10", ["escape", "close", "trigger"], null, INSET],
];
const wanted = only ? new Set(only.split(",")) : null;

function samplerInit() {
    window.__frames = [];
    window.__mark = (label) => window.__frames.push({ mark: label, t: performance.now() });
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
        const scrim = document.querySelector(".bg-overlay-scrim");
        const f = { t };
        if (plate) {
            const r = plate.getBoundingClientRect();
            const w = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
            const h = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
            f.op = eff(plate);
            f.area = w * h;
            f.w = w;
            f.h = h;
            f.box = [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)];
            f.state = plate.getAttribute("data-state");
        }
        if (scrim) f.scrim = eff(scrim);
        window.__frames.push(f);
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
}

async function centre(page, q) {
    return page.evaluate((q) => {
        const el = [...document.querySelectorAll(q)].find((e) => e.getBoundingClientRect().height > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)];
    }, q);
}

async function press(page, device, p) {
    if (TOUCH.has(device)) await page.touchscreen.tap(p[0], p[1]);
    else await page.mouse.click(p[0], p[1]);
}

async function drag(page, ctx) {
    const grip = await centre(page, '[data-slot="sheet-detent-handle"], .ps-pdrawer-head');
    if (!grip) return "no grip";
    if (engine !== "chromium") return "no finger move in Playwright WebKit";
    const cdp = await ctx.newCDPSession(page);
    const [x, y] = grip;
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 14; i++) {
        await sleep(16);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: Math.min(840, y + (500 * i) / 14) }] });
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    return null;
}

function analyse(frames) {
    const iClose = frames.findIndex((f) => f.mark === "close");
    const seq = frames.filter((f) => f.mark === undefined);
    const tClose = frames[iClose].t;
    const before = seq.filter((f) => f.t < tClose);
    const after = seq.filter((f) => f.t >= tClose);
    const rest = [...before].reverse().find((f) => f.op !== undefined);
    const out = {};
    if (!rest) return { error: "never opened" };
    out.rest = { op: rest.op, area: Math.round(rest.area), box: rest.box };
    const seen = (f) => (f.op === undefined ? 0 : (f.op * f.area) / rest.area);
    const first = before.find((f) => f.op !== undefined);
    if (first) out.openFirst = { onScreen: [Math.round(first.w), Math.round(first.h)], seen: Math.round(seen(first) * 10000) / 10000, box: first.box };
    // The unmount: the first frame after the close with no plate, after which none returns.
    let unmount = -1;
    for (let i = 0; i < after.length; i++) {
        if (after[i].op === undefined && after.slice(i).every((f) => f.op === undefined)) {
            unmount = i;
            break;
        }
    }
    out.closed = unmount >= 0;
    if (out.closed) {
        const last = unmount > 0 ? after[unmount - 1] : rest;
        out.lastFrame = {
            at: Math.round(last.t - tClose),
            seen: Math.round(seen(last) * 10000) / 10000,
            op: Math.round(last.op * 1000) / 1000,
            onScreen: [Math.round(last.w), Math.round(last.h)],
            box: last.box,
        };
        out.unmountAt = Math.round(after[unmount].t - tClose);
        out.exitFrames = after.slice(0, unmount).filter((f) => f.op !== undefined).length;
        let maxDrop = 0;
        let prev = seen(rest);
        for (const f of after.slice(0, unmount + 1)) {
            const s = seen(f);
            maxDrop = Math.max(maxDrop, prev - s);
            prev = s;
        }
        out.maxDrop = Math.round(maxDrop * 1000) / 1000;
    }
    // The scrim, open and close.
    const scrimOf = (f) => f.scrim ?? 0;
    const firstScrim = seq.find((f) => f.scrim !== undefined);
    if (firstScrim) {
        out.scrim = { first: Math.round(firstScrim.scrim * 1000) / 1000, cuts: [] };
        const lastWith = [...after].reverse().find((f) => f.scrim !== undefined);
        const gone = after.length && after[after.length - 1].scrim === undefined;
        out.scrim.lastBeforeGone = gone && lastWith ? Math.round(lastWith.scrim * 100000) / 100000 : null;
        out.scrim.rest = rest.scrim === undefined ? null : Math.round(rest.scrim * 1000) / 1000;
        for (let i = 1; i < seq.length; i++) {
            const a = seq[i - 1];
            const b = seq[i];
            if (scrimOf(a) < 0.02 && scrimOf(b) >= 0.1) out.scrim.cuts.push({ kind: "appears", to: Math.round(b.scrim * 1000) / 1000, dt: Math.round(b.t - a.t) });
            if (scrimOf(a) >= 0.1 && scrimOf(b) < 0.02) out.scrim.cuts.push({ kind: "vanishes", from: Math.round(a.scrim * 1000) / 1000, dt: Math.round(b.t - a.t) });
        }
    }
    let gaps = 0;
    for (let i = 1; i < seq.length; i++) if (seq[i].t - seq[i - 1].t > 40) gaps++;
    out.droppedFrames = gaps;
    return out;
}

async function runCell(browser, id, device, query, route, scrimAt, inject) {
    const ctx = await browser.newContext(DEVICES[device]);
    const page = await ctx.newPage();
    const res = { id: `${id}:${route}`, device, query, route };
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    try {
        await page.goto(`http://127.0.0.1:${port}/?ps=1&${query}`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__psReady === true, null, { timeout: 20000 });
        if (inject) await page.addStyleTag({ content: inject });
        await page.evaluate(() => {
            const st = document.querySelector('[data-testid="stage"]');
            window.scrollTo(0, st.getBoundingClientRect().top + window.scrollY - 150);
        });
        await sleep(300);
        await page.evaluate(samplerInit);
        const trig = await centre(page, '[data-testid="trigger"]');
        await press(page, device, trig);
        await sleep(1200);
        await page.evaluate(() => window.__mark("close"));
        if (route === "escape") await page.keyboard.press("Escape");
        else if (route === "close") await press(page, device, await centre(page, '[data-slot="dialog-close"]'));
        else if (route === "scrim") await press(page, device, scrimAt);
        else if (route === "press") await press(page, device, await centre(page, ".ps-press"));
        else if (route === "trigger") await press(page, device, trig);
        else if (route === "drag") {
            const why = await drag(page, ctx);
            if (why) res.skipped = why;
        }
        await sleep(1600);
        const frames = await page.evaluate(() => window.__frames);
        if (!res.skipped) Object.assign(res, analyse(frames));
    } catch (e) {
        res.error = String(e && e.stack ? e.stack : e).slice(0, 500);
    } finally {
        res.pageErrors = errors;
        await ctx.close();
    }
    return res;
}

const browser = engine === "webkit" ? await webkit.launch({ headless: true }) : await chromium.launch({ headless: true });
const results = [{ meta: { engine, browser: browser.version(), date: new Date().toISOString() } }];
try {
    for (const [id, device, query, routes, scrimAt, inject] of CELLS) {
        for (const route of routes) {
            if (wanted && !wanted.has(id) && !wanted.has(`${id}:${route}`)) continue;
            const r = await runCell(browser, id, device, query, route, scrimAt, inject);
            results.push(r);
            const lf = r.lastFrame;
            console.log(
                `${engine} ${r.id} closed=${r.closed} ${r.openFirst ? `first px=${r.openFirst.onScreen} ` : ""}${lf ? `last seen=${lf.seen} op=${lf.op} px=${lf.onScreen} at=${lf.at}` : ""} frames=${r.exitFrames} drop=${r.maxDrop}` +
                    (r.scrim ? ` scrim first=${r.scrim.first} last=${r.scrim.lastBeforeGone} cuts=${JSON.stringify(r.scrim.cuts)}` : "") +
                    (r.skipped ? ` SKIPPED ${r.skipped}` : "") +
                    (r.error ? ` ERROR ${r.error.slice(0, 160)}` : ""),
            );
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
