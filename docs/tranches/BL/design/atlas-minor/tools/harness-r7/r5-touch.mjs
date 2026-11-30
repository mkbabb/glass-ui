// r5-touch.mjs (round 5, MB-42 and MB-126): a finger on a DataTable in the page's flow at 390.
//   node r5-touch.mjs <tree=port[,tree=port]> <out.json> [cells]
// Chromium only (Playwright's WebKit cannot move a finger). Each swipe is CDP's
// Input.synthesizeScrollGesture with a touch source, started over the table's middle row; the
// record reads the page's and the table viewport's scroll offsets before and after, and the
// first column's and the header's place against the viewport after a sideways swipe.
// Cells: fits (three columns that fit), wide (twelve 120 px columns), near (7 px too wide; its
// fit=1 twin on the cure), cards (wide, responsive). One browser per run, a new context per
// cell, each context and the browser closed in finally.
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const [portArg, out, cellArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((p) => p.split("=")));
const CELLS = cellArg ? cellArg.split(",") : ["fits", "wide", "near", "near-fit", "cards"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function state(page) {
    return page.evaluate(() => {
        const vp = document.querySelector("#region .table-container, #region .data-table-cards");
        const first = document.querySelector("#region tbody tr:nth-child(3) > :first-child");
        const head = document.querySelector("#region thead th:nth-child(2)");
        const r = vp?.getBoundingClientRect();
        return {
            pageY: Math.round(window.scrollY),
            pageX: Math.round(window.scrollX),
            vpTop: vp ? Math.round(vp.scrollTop) : null,
            vpLeft: vp ? Math.round(vp.scrollLeft) : null,
            vpOverflowX: vp ? vp.scrollWidth - vp.clientWidth : null,
            docOverflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            cards: !!document.querySelector("#region .data-table-cards"),
            firstToVp: first && r ? +(first.getBoundingClientRect().left - r.left).toFixed(1) : null,
            shownColumns: document.querySelectorAll("#region thead th").length,
            headTop: head && r ? +(head.getBoundingClientRect().top - r.top).toFixed(1) : null,
        };
    });
}

async function swipe(cdp, page, dx, dy) {
    const box = await page.evaluate(() => {
        const vp = document.querySelector("#region .table-container, #region .data-table-cards");
        const r = vp.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: Math.min(r.top + r.height / 2, window.innerHeight / 2) };
    });
    await cdp.send("Input.synthesizeScrollGesture", {
        x: Math.round(box.x),
        y: Math.round(box.y),
        xDistance: dx,
        yDistance: dy,
        gestureSourceType: "touch",
        speed: 600,
        repeatCount: 0,
    });
    await sleep(400);
}

const results = { at: new Date().toISOString(), trees, cells: {} };
const browser = await chromium.launch({ headless: true });
results.version = browser.version();
try {
    for (const [tree, port] of Object.entries(trees)) {
        for (const cell of CELLS) {
            const kind = cell.replace(/-fit$/, "");
            const fit = cell.endsWith("-fit") ? 1 : 0;
            const context = await browser.newContext({
                viewport: { width: 390, height: 844 },
                deviceScaleFactor: 1,
                hasTouch: true,
                isMobile: true,
            });
            try {
                const page = await context.newPage();
                await page.goto(`http://127.0.0.1:${port}/?am=r5-touch&kind=${kind}&fit=${fit}`, { waitUntil: "load" });
                await page.waitForFunction(() => window.__amReady === true || !!window.__amError, null, { timeout: 30000 });
                // Bring the table to the screen's middle.
                await page.evaluate(() => {
                    const r = document.querySelector("#region").getBoundingClientRect();
                    window.scrollTo(0, window.scrollY + r.top - 200);
                });
                await sleep(800);
                const cdp = await context.newCDPSession(page);
                const rec = { start: await state(page) };
                // A vertical swipe, finger upward 300 px (the page should scroll down 300).
                await swipe(cdp, page, 0, -300);
                rec.vertical = await state(page);
                // A diagonal swipe, mostly vertical (finger up 300, left 60).
                await swipe(cdp, page, -60, -300);
                rec.diagonal = await state(page);
                // A sideways swipe, finger left 200 (the table should pan, the page not).
                await page.evaluate(() => {
                    const r = document.querySelector("#region").getBoundingClientRect();
                    window.scrollTo(0, window.scrollY + r.top - 200);
                });
                await sleep(300);
                rec.beforeSide = await state(page);
                await swipe(cdp, page, -200, 0);
                rec.sideways = await state(page);
                results.cells[`${cell}@${tree}`] = rec;
                console.log(`${cell}@${tree}`, JSON.stringify(rec));
            } catch (e) {
                results.cells[`${cell}@${tree}`] = { error: String(e?.stack ?? e) };
                console.log(`${cell}@${tree}`, "ERROR", String(e));
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
