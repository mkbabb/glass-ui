// Round 2's dock witness for M-13, read on each target's witness page (the base, round 1's
// cure and this round's cure, each built from its own tree's src).
//   node r2-dock-witness.mjs <chromium|webkit|firefox> <out.json> <label>=<origin> [...]
// scroll:     the pointer rests 440 px above an in-flow collapsed dock and the page scrolls
//             the dock under it (wheel or scrollTo, Reduce Motion off and on); then a 4 px move.
// flick:      one move from elsewhere on the page onto the dock's centre, then a rest.
// hover:      Playwright's hover() from (5, 5), and hover() as the page's first pointer action.
// iframe:     the pointer moves on the page, then into a 600 px iframe above the dock, and rests;
//             the page scrolls the dock under it.
// drag:       a native drag of a link from the top of the page to a point 440 px above the dock;
//             after the drop the pointer rests and the page scrolls the dock under it.
// synthetic:  tests-visual/dock-morph-family.spec.ts's own dispatch: a script-made mouseenter on
//             the dock, then (on the cure) the script-made pointermove the patch adds after it.
// CELLS=<name,name> limits a run to those cells.
// Each scroll-under cell then moves the pointer 4 px and reads the dock 500 ms later.
// One browser per run, one context per cell, every context and the browser closed in finally.
import { writeFileSync } from "node:fs";
import { chromium, firefox, webkit } from "/Users/mkbabb/Programming/glass-ui/node_modules/playwright/index.mjs";

const [engineName, outPath, ...targetArgs] = process.argv.slice(2);
const engine = { chromium, firefox, webkit }[engineName];
const targets = targetArgs.map((a) => ({ label: a.slice(0, a.indexOf("=")), origin: a.slice(a.indexOf("=") + 1) }));
const VIEW = { width: 1440, height: 900 };

async function open(browser, origin, rm = "no-preference") {
    const ctx = await browser.newContext({ viewport: VIEW, reducedMotion: rm });
    const page = await ctx.newPage();
    const errors = [];
    page.on("crash", () => errors.push("crash"));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    await page.goto(`${origin}/witness/m1.html`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__m1Ready === true, null, { timeout: 30000 });
    await page.waitForTimeout(1000);
    await page.evaluate(() => {
        const dock = document.getElementById("dock");
        const w = (window.__dockLog = { events: [], expandedAt: null });
        for (const t of ["pointerenter", "mouseenter", "pointermove"]) {
            dock.addEventListener(t, (e) =>
                w.events.push({ t, at: Math.round(performance.now()), sx: e.screenX, sy: e.screenY, mx: e.movementX, my: e.movementY }),
            );
        }
        new MutationObserver(() => {
            if (w.expandedAt === null && dock.classList.contains("expanded")) w.expandedAt = performance.now();
        }).observe(dock, { attributes: true, attributeFilter: ["class"] });
    });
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

/** After the dock came under a resting pointer at (x, y): read it, move 4 px, read it again. */
async function afterComeUnder(page, x, y) {
    await page.waitForTimeout(1200);
    const under = await underAt(page, x, y);
    const openWithNoMove = await isOpen(page);
    const events = await page.evaluate(() => window.__dockLog.events.slice());
    const t0 = await page.evaluate(() => performance.now());
    await page.mouse.move(x + 4, y);
    await page.waitForTimeout(30);
    const at30 = await isOpen(page);
    await page.waitForTimeout(500);
    const moved = await page.evaluate((t0) => {
        const w = window.__dockLog;
        const move = w.events.find((e) => e.t === "pointermove" && e.at >= t0);
        return {
            open: document.getElementById("dock").classList.contains("expanded"),
            waitFromMoveMs: move && w.expandedAt !== null && w.expandedAt >= t0 ? Math.round(w.expandedAt - move.at) : null,
        };
    }, t0);
    return { under, openWithNoMove, events, afterMove: { at30, ...moved } };
}

async function scrollCell(browser, origin, rm, how) {
    const { ctx, page, errors } = await open(browser, origin, rm);
    try {
        const r = await dockRect(page);
        const x = Math.round(r.left + r.width / 2);
        const y = 300;
        await page.mouse.move(x, 120);
        await page.mouse.move(x, y, { steps: 4 });
        await page.waitForTimeout(250);
        const scroll = Math.round(r.top + r.height / 2 - y);
        if (how === "wheel") await page.mouse.wheel(0, scroll);
        else await page.evaluate((s) => window.scrollTo(0, s), scroll);
        return { how, rm, ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

async function flickCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        await page.mouse.move(5, 5);
        await page.mouse.move(40, 60, { steps: 3 });
        await page.waitForTimeout(200);
        const b = await page.locator("#dock").boundingBox();
        const t0 = await page.evaluate(() => performance.now());
        await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await page.waitForTimeout(400);
        const openAfterOneMove = await isOpen(page);
        const wait = await page.evaluate((t0) => {
            const w = window.__dockLog;
            const first = w.events.find((e) => e.at >= t0);
            return first && w.expandedAt !== null ? Math.round(w.expandedAt - first.at) : null;
        }, t0);
        return { openAfterOneMove, waitFromEnterMs: wait, events: await page.evaluate(() => window.__dockLog.events.slice()), errors };
    } finally {
        await ctx.close();
    }
}

async function hoverCell(browser, origin, first) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => document.getElementById("dock").scrollIntoView({ block: "center" }));
        await page.waitForTimeout(300);
        if (!first) await page.mouse.move(5, 5);
        await page.hover("#dock");
        await page.waitForTimeout(500);
        const openAfterHover = await isOpen(page);
        const b = await page.locator("#dock").boundingBox();
        await page.mouse.move(b.x + b.width / 2 + 3, b.y + b.height / 2);
        await page.waitForTimeout(500);
        return { first, openAfterHover, openAfterNextMove: await isOpen(page), errors };
    } finally {
        await ctx.close();
    }
}

async function iframeCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => {
            const f = document.createElement("iframe");
            f.id = "frame";
            f.srcdoc = "<body style='margin:0;background:#eef'>an embed</body>";
            f.style.cssText = "display:block;width:100%;height:600px;border:0";
            document.querySelector("main").prepend(f);
        });
        await page.waitForTimeout(500);
        const x = 720;
        const y = 300;
        await page.mouse.move(x, 880);
        await page.mouse.move(x, 700, { steps: 3 }); // on the page, below the iframe
        await page.mouse.move(x, y, { steps: 4 }); // into the iframe, then rest
        await page.waitForTimeout(300);
        const r = await dockRect(page);
        await page.evaluate((s) => window.scrollTo(0, s), Math.round(r.top + r.height / 2 - y));
        return await afterComeUnder(page, x, y).then((o) => ({ ...o, errors }));
    } finally {
        await ctx.close();
    }
}

async function dragCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        await page.evaluate(() => {
            window.__drag = [];
            for (const t of ["dragstart", "dragend", "pointercancel"]) window.addEventListener(t, (e) => window.__drag.push(e.type), true);
            const a = document.createElement("a");
            a.id = "drag-link";
            a.href = "#dragged";
            a.textContent = "a link to drag";
            a.style.cssText = "display:inline-block;margin:24px;padding:16px;background:#ccd";
            document.querySelector("main").prepend(a);
        });
        await page.waitForTimeout(300);
        const r = await dockRect(page);
        const x = Math.round(r.left + r.width / 2);
        const y = 300;
        const a = await page.locator("#drag-link").boundingBox();
        await page.mouse.move(a.x + 10, a.y + 10);
        await page.mouse.down();
        await page.mouse.move(a.x + 40, a.y + 40, { steps: 4 });
        await page.mouse.move(x, y, { steps: 8 });
        await page.mouse.up();
        await page.waitForTimeout(300);
        const drag = await page.evaluate(() => window.__drag.slice());
        const r2 = await dockRect(page);
        await page.evaluate((s) => window.scrollTo(0, window.scrollY + s), Math.round(r2.top + r2.height / 2 - y));
        return { drag, ...(await afterComeUnder(page, x, y)), errors };
    } finally {
        await ctx.close();
    }
}

async function syntheticCell(browser, origin) {
    const { ctx, page, errors } = await open(browser, origin);
    try {
        const sleep = (ms) => page.waitForTimeout(ms);
        await page.evaluate(() => document.getElementById("dock").dispatchEvent(new MouseEvent("mouseenter", { bubbles: true })));
        await sleep(400);
        const openAfterEnter = await isOpen(page);
        await page.evaluate(() =>
            document
                .getElementById("dock")
                .dispatchEvent(new PointerEvent("pointermove", { bubbles: true, screenX: 1, screenY: 1, pointerType: "mouse" })),
        );
        await sleep(400);
        return { openAfterEnter, openAfterMove: await isOpen(page), errors };
    } finally {
        await ctx.close();
    }
}

const CELLS = process.env.CELLS ? new Set(process.env.CELLS.split(",")) : null;
const want = (name) => !CELLS || CELLS.has(name);

const browser = await engine.launch({ headless: true });
const out = { engine: engineName, version: browser.version(), at: new Date().toISOString(), targets: {} };
try {
    for (const t of targets) {
        const r = (out.targets[t.label] = { origin: t.origin });
        if (want("scroll")) {
            r.scroll = [];
            for (const rm of ["no-preference", "reduce"]) {
                for (const how of ["wheel", "script"]) r.scroll.push(await scrollCell(browser, t.origin, rm, how));
            }
        }
        if (want("flick")) r.flick = await flickCell(browser, t.origin);
        if (want("hover")) r.hover = await hoverCell(browser, t.origin, false);
        if (want("hover")) r.hoverFirst = await hoverCell(browser, t.origin, true);
        if (want("iframe")) r.iframe = await iframeCell(browser, t.origin);
        if (want("drag")) r.drag = await dragCell(browser, t.origin);
        if (want("synthetic")) r.synthetic = await syntheticCell(browser, t.origin);
    }
} finally {
    await browser.close();
}
writeFileSync(outPath, JSON.stringify(out, null, 1));
console.log(`wrote ${outPath}`);
