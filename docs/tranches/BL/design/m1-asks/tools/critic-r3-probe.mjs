// The round-3 critic's dock cells, read on each target's witness page (critic-r3-harness,
// built from each tree's own src).
//   node critic-r3-probe.mjs <chromium|webkit> <out.json> <label>=<origin> [...]
//   scroll:   the dock scrolled under a resting pointer (wheel, scrollTo; Reduce Motion off and
//             on; wheel in dark), 1.2 s with no move, then a 4 px move.
//   s300:     the same with hoverIntent 300 (wheel; scrollTo under Reduce Motion; wheel in
//             dark): shut 250 ms after the move, and the open's time from the move.
//   flick300: hoverIntent 300, one move from elsewhere onto the dock, then a rest: shut at
//             250 ms, and the open's time from the enter.
//   sweep300: hoverIntent 300, the pointer crosses the dock in about 150 ms and rests past it.
//   leave300: hoverIntent 300, the pointer moves in, rests 150 ms and leaves.
//   inner:    the page in its own scroller (?inner=1): the scroller scrolled under a resting
//             pointer (wheel, script).
//   late:     a dock fixed to the screen mounts under a resting pointer (?late=1500).
// One browser per run, one context per cell, each context and the browser closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engineName, outPath, ...targetArgs] = process.argv.slice(2);
const engine = { chromium, webkit }[engineName];
const targets = targetArgs.map((a) => ({ label: a.slice(0, a.indexOf("=")), origin: a.slice(a.indexOf("=") + 1) }));
const VIEW = { width: 1440, height: 900 };
const CELLS = process.env.CELLS ? new Set(process.env.CELLS.split(",")) : null;
const want = (n) => !CELLS || CELLS.has(n);

async function attachLog(page) {
    await page.waitForFunction(() => !!document.getElementById("dock"), null, { timeout: 10000 });
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__dockLog = { events: [], expandedAt: null });
        for (const t of ["pointerenter", "mouseenter", "pointermove", "mouseleave"]) {
            dock.addEventListener(t, (e) =>
                w.events.push({ t, at: Math.round(performance.now()), sx: e.screenX, sy: e.screenY, mx: e.movementX, my: e.movementY }),
            );
        }
        new MutationObserver(() => {
            if (w.expandedAt === null && dock.classList.contains("expanded")) w.expandedAt = performance.now();
        }).observe(dock, { attributes: true, attributeFilter: ["class"] });
    });
}

async function open(browser, origin, { rm = "no-preference", dark = false, query = "", log = true } = {}) {
    const ctx = await browser.newContext({ viewport: VIEW, reducedMotion: rm, colorScheme: dark ? "dark" : "light" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("crash", () => errors.push("crash"));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    await page.goto(`${origin}/witness/m1.html${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 30000 });
    if (dark) await page.evaluate(() => document.documentElement.classList.add("dark"));
    await page.waitForTimeout(1000);
    if (log) await attachLog(page);
    return { ctx, page, errors };
}

const isOpen = (page) => page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
const dockRect = (page) =>
    page.evaluate(() => {
        const b = document.getElementById("dock").getBoundingClientRect();
        return { left: b.left, top: b.top, width: b.width, height: b.height };
    });
const underAt = (page, x, y) =>
    page.evaluate(({ x, y }) => {
        const hit = document.elementFromPoint(x, y);
        return !!hit && document.getElementById("dock").contains(hit);
    }, { x, y });
const now = (page) => page.evaluate(() => performance.now());
const openedFrom = (page, t0, kind) =>
    page.evaluate(({ t0, kind }) => {
        const w = window.__dockLog;
        const ev = w.events.find((e) => e.at >= t0 && (!kind || e.t === kind));
        return ev && w.expandedAt !== null && w.expandedAt >= t0 ? Math.round(w.expandedAt - ev.at) : null;
    }, { t0, kind });

/** After the dock came under the resting pointer: open with no move? Then a 4 px move. */
async function afterComeUnder(page, x, y, { shutAt = 30, settle = 500 } = {}) {
    await page.waitForTimeout(1200);
    const under = await underAt(page, x, y);
    const openWithNoMove = await isOpen(page);
    const events = await page.evaluate(() => window.__dockLog.events.slice());
    const t0 = await now(page);
    await page.mouse.move(x + 4, y);
    await page.waitForTimeout(shutAt);
    const shut = !(await isOpen(page));
    await page.waitForTimeout(settle);
    return {
        under,
        openWithNoMove,
        events,
        afterMove: { [`shutAt${shutAt}`]: shut, open: await isOpen(page), fromMoveMs: await openedFrom(page, t0, "pointermove") },
    };
}

async function scrollCell(browser, origin, { rm = "no-preference", dark = false, how = "wheel", intent = 0 }) {
    const { ctx, page, errors } = await open(browser, origin, { rm, dark, query: intent ? `?intent=${intent}` : "" });
    try {
        const r = await dockRect(page);
        const x = Math.round(r.left + r.width / 2);
        const y = 300;
        await page.mouse.move(x - 30, 120);
        await page.mouse.move(x, y, { steps: 5 });
        await page.waitForTimeout(250);
        const scroll = Math.round(r.top + r.height / 2 - y);
        if (how === "wheel") await page.mouse.wheel(0, scroll);
        else await page.evaluate((s) => window.scrollTo(0, s), scroll);
        const opts = intent ? { shutAt: 250, settle: 250 } : {};
        return { how, rm, dark, intent, at: [x, y], ...(await afterComeUnder(page, x, y, opts)), errors };
    } finally {
        await ctx.close();
    }
}

async function toDock(page) {
    await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
    await page.waitForTimeout(300);
    await page.mouse.move(5, 5);
    await page.mouse.move(40, 60, { steps: 3 });
    await page.waitForTimeout(200);
    return page.locator("#dock").boundingBox();
}

async function flick300(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin, { query: "?intent=300" });
    try {
        const b = await toDock(page);
        const t0 = await now(page);
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(250);
        const shutAt250 = !(await isOpen(page));
        await page.waitForTimeout(300);
        return { shutAt250, open: await isOpen(page), fromEnterMs: await openedFrom(page, t0, null), errors };
    } finally {
        await ctx.close();
    }
}

async function sweep300(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin, { query: "?intent=300" });
    try {
        const b = await toDock(page);
        const y = b.y + b.height / 2;
        await page.mouse.move(b.x - 40, y, { steps: 3 });
        const t0 = await now(page);
        for (let i = 1; i <= 10; i++) {
            await page.mouse.move(b.x - 40 + ((b.width + 80) * i) / 10, y);
            await page.waitForTimeout(15);
        }
        const crossMs = Math.round((await now(page)) - t0);
        await page.waitForTimeout(800);
        const enters = await page.evaluate((t0) => window.__dockLog.events.filter((e) => e.at >= t0 && e.t === "pointerenter").length, t0);
        return { crossMs, enters, openAfter800: await isOpen(page), errors };
    } finally {
        await ctx.close();
    }
}

async function leave300(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin, { query: "?intent=300" });
    try {
        const b = await toDock(page);
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 });
        await page.waitForTimeout(150);
        await page.mouse.move(b.x + b.width / 2, b.y - 80, { steps: 3 });
        await page.waitForTimeout(800);
        return { openAfter800: await isOpen(page), errors };
    } finally {
        await ctx.close();
    }
}

async function innerCell(browser, origin, how) {
    const { ctx, page, errors } = await open(browser, origin, { query: "?inner=1" });
    try {
        const r = await dockRect(page);
        const x = Math.round(r.left + r.width / 2);
        const y = 300;
        await page.mouse.move(x - 30, 120);
        await page.mouse.move(x, y, { steps: 5 });
        await page.waitForTimeout(250);
        const scroll = Math.round(r.top + r.height / 2 - y);
        if (how === "wheel") await page.mouse.wheel(0, scroll);
        else await page.evaluate((s) => document.getElementById("scroller").scrollTo(0, s), scroll);
        const windowScrolled = await page.evaluate(() => window.scrollY);
        return { how, windowScrolled, at: [x, y], ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

async function lateCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin, { query: "?late=2500", log: false });
    try {
        const x = 720;
        const y = 402;
        await page.mouse.move(x - 30, 120);
        await page.mouse.move(x, y, { steps: 5 });
        await attachLog(page); // the dock mounts about 1.5 s after this point, under the pointer
        return { at: [x, y], ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const out = { engine: engineName, version: browser.version(), at: new Date().toISOString(), targets: {} };
try {
    for (const t of targets) {
        const r = (out.targets[t.label] = { origin: t.origin });
        if (want("scroll")) {
            r.scroll = [];
            for (const rm of ["no-preference", "reduce"]) for (const how of ["wheel", "script"]) r.scroll.push(await scrollCell(browser, t.origin, { rm, how }));
            r.scroll.push(await scrollCell(browser, t.origin, { dark: true, how: "wheel" }));
        }
        if (want("s300")) {
            r.s300 = [];
            r.s300.push(await scrollCell(browser, t.origin, { how: "wheel", intent: 300 }));
            r.s300.push(await scrollCell(browser, t.origin, { how: "script", rm: "reduce", intent: 300 }));
            r.s300.push(await scrollCell(browser, t.origin, { how: "wheel", dark: true, intent: 300 }));
        }
        if (want("flick300")) r.flick300 = await flick300(browser, t.origin);
        if (want("sweep300")) r.sweep300 = await sweep300(browser, t.origin);
        if (want("leave300")) r.leave300 = await leave300(browser, t.origin);
        if (want("inner")) r.inner = [await innerCell(browser, t.origin, "wheel"), await innerCell(browser, t.origin, "script")];
        if (want("late")) r.late = await lateCell(browser, t.origin);
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`wrote ${outPath}`);
