// Round 3's browser cells for M-13 over M-10: the dock given `hoverIntent` (the witness page
// at ?intent=300) counts that wait from the pointer's move, on the tree the asks land on.
//   node r3-probe.mjs <chromium|webkit|firefox> <out.json> <label>=<origin> [...]
//   slow-scroll: the pointer rests 440 px above the in-flow collapsed dock; the wheel scrolls
//                the dock under it; 1.2 s later a 4 px move; shut 250 ms after the move, and
//                the wait from the move's pointermove to `expanded`.
//   slow-flick:  one move from elsewhere on the page onto the dock, then a rest: shut 250 ms
//                after the enter, and the wait from the enter to `expanded`.
//   flick:       the same at the default intent (no ?intent), for comparison.
// One browser per run, one context per cell, each context and the browser closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engineName, outPath, ...targetArgs] = process.argv.slice(2);
const engine = { chromium, firefox, webkit }[engineName];
const targets = targetArgs.map((a) => ({ label: a.slice(0, a.indexOf("=")), origin: a.slice(a.indexOf("=") + 1) }));
const VIEW = { width: 1440, height: 900 };

async function open(browser, origin, query) {
    const ctx = await browser.newContext({ viewport: VIEW });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    await page.goto(`${origin}/witness/m1.html${query}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__dockLog = { events: [], expandedAt: null });
        for (const t of ["pointerenter", "mouseenter", "pointermove"]) {
            dock.addEventListener(t, (e) => w.events.push({ t, at: performance.now(), sx: e.screenX, sy: e.screenY }));
        }
        new MutationObserver(() => {
            if (w.expandedAt === null && dock.classList.contains("expanded")) w.expandedAt = performance.now();
        }).observe(dock, { attributes: true, attributeFilter: ["class"] });
    });
    return { ctx, page, errors };
}

const isOpen = (page) => page.evaluate(() => document.getElementById("dock").classList.contains("expanded"));
const hoverAttr = (page) => page.evaluate(() => document.getElementById("dock").getAttribute("hoverintent") ?? document.getElementById("dock").getAttribute("hover-intent"));

async function scrollCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin, "?intent=300");
    try {
        const r = await page.evaluate(() => {
            const b = document.getElementById("dock").getBoundingClientRect();
            return { left: b.left, top: b.top, width: b.width, height: b.height };
        });
        const x = Math.round(r.left + r.width / 2);
        const y = 300;
        await page.mouse.move(x - 30, 120);
        await page.mouse.move(x, y, { steps: 5 });
        await page.waitForTimeout(250);
        await page.mouse.wheel(0, Math.round(r.top + r.height / 2 - y));
        await page.waitForTimeout(1200);
        const under = await page.evaluate(({ x, y }) => document.getElementById("dock").contains(document.elementFromPoint(x, y)), { x, y });
        const openWithNoMove = await isOpen(page);
        const t0 = await page.evaluate(() => performance.now());
        await page.mouse.move(x + 4, y);
        await page.waitForTimeout(250);
        const at250 = await isOpen(page);
        await page.waitForTimeout(500);
        const after = await page.evaluate((t0) => {
            const w = window.__dockLog;
            const move = w.events.find((e) => e.t === "pointermove" && e.at >= t0);
            return {
                open: document.getElementById("dock").classList.contains("expanded"),
                waitFromMoveMs: move && w.expandedAt !== null && w.expandedAt >= t0 ? Math.round(w.expandedAt - move.at) : null,
            };
        }, t0);
        return { under, openWithNoMove, at250AfterMove: at250, ...after, attr: await hoverAttr(page), errors };
    } finally {
        await ctx.close();
    }
}

async function flickCell(browser, origin, query) {
    const { ctx, page, errors } = await open(browser, origin, query);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        await page.mouse.move(5, 5);
        await page.mouse.move(40, 60, { steps: 3 });
        await page.waitForTimeout(200);
        const b = await page.locator("#dock").boundingBox();
        const t0 = await page.evaluate(() => performance.now());
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(40);
        const at40 = await isOpen(page);
        await page.waitForTimeout(210);
        const at250 = await isOpen(page);
        await page.waitForTimeout(500);
        const wait = await page.evaluate((t0) => {
            const w = window.__dockLog;
            const first = w.events.find((e) => e.at >= t0);
            return first && w.expandedAt !== null ? Math.round(w.expandedAt - first.at) : null;
        }, t0);
        return { at40, at250, openAfterOneMove: await isOpen(page), waitFromEnterMs: wait, errors };
    } finally {
        await ctx.close();
    }
}

const out = { engine: engineName, version: null, when: new Date().toISOString(), targets: {} };
const browser = await engine.launch({ headless: true });
try {
    out.version = browser.version();
    for (const { label, origin } of targets) {
        const t = (out.targets[label] = {});
        t["slow-scroll"] = await scrollCell(browser, origin);
        t["slow-flick"] = await flickCell(browser, origin, "?intent=300");
        t.flick = await flickCell(browser, origin, "");
        console.log(label, JSON.stringify(t));
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 2));
