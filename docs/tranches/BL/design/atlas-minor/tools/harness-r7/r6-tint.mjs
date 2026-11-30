// r6-tint.mjs (round 6 build seat): the round-5 critic's c5-probe.mjs, its tint cell only, with
// the first cell's box-shadow read on each frame (the cure carries the tint there).
// c5-probe.mjs: the round-5 critic's own cells.
//   node c5-probe.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [scheme=light|dark] [rm=0|1]
// tint: ?am=c5-tint. The table's viewport is scrolled 100 px sideways and left 400 ms to take
//   its ground; the mouse then moves onto row 4's third cell and, 400 ms later, off the table.
//   Each animation frame (read in a task posted from the frame's callback, after its rendering
//   update) records the row's computed background colour, its first cell's background colour
//   and image, and a second cell's. The same is read for a selection made in a task.
// caption: ?am=c5-caption&rows=1 and &rows=0, a responsive table under the card breakpoint:
//   whether the caption shows with rows and with none.
// One browser per run, a new context per cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, portArg, out, schemeArg, rmArg] = process.argv.slice(2);
const trees = Object.fromEntries(portArg.split(",").map((pair) => pair.split("=")));
const scheme = (schemeArg ?? "scheme=light").split("=")[1];
const reduced = (rmArg ?? "rm=0").split("=")[1] === "1";
const launcher = engine === "webkit" ? webkit : chromium;
const result = { engine, scheme, reduced, cells: {} };

const SAMPLER = `(() => {
  window.__c5 = [];
  const vp = document.querySelector('.data-table-viewport, .table-container');
  const row = () => document.querySelectorAll('tbody tr')[3];
  const read = () => {
    const r = row(); if (!r) return;
    const a = r.children[0], b = r.children[1];
    const ca = getComputedStyle(a), cb = getComputedStyle(b), cr = getComputedStyle(r);
    window.__c5.push({ t: performance.now(), row: cr.backgroundColor, firstBg: ca.backgroundColor,
      firstImg: ca.backgroundImage, firstShadow: ca.boxShadow, secondBg: cb.backgroundColor, inline: vp.hasAttribute('data-scrolled-inline'),
      hover: r.matches(':hover'), sel: r.getAttribute('data-state') });
  };
  const tick = () => { requestAnimationFrame(() => { setTimeout(read, 0); tick(); }); };
  tick();
})()`;

async function cellTint(browser, port) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const page = await context.newPage();
        await page.goto(`http://127.0.0.1:${port}/?am=c5-tint`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        await page.mouse.move(1400, 880);
        await page.evaluate(() => { const vp = document.querySelector('.data-table-viewport, .table-container'); vp.scrollLeft = 100; vp.dispatchEvent(new Event('scroll')); });
        await page.waitForTimeout(400);
        await page.evaluate(SAMPLER);
        await page.waitForTimeout(100);
        const box = await page.evaluate(() => { const c = document.querySelectorAll('tbody tr')[3].children[2].getBoundingClientRect(); return { x: c.x + c.width / 2, y: c.y + c.height / 2 }; });
        const marks = {};
        marks.hoverIn = await page.evaluate(() => performance.now());
        await page.mouse.move(box.x, box.y);
        await page.waitForTimeout(400);
        marks.hoverOut = await page.evaluate(() => performance.now());
        await page.mouse.move(1400, 880);
        await page.waitForTimeout(400);
        marks.select = await page.evaluate(() => { setTimeout(() => window.__c5Select('r3'), 0); return performance.now(); });
        await page.waitForTimeout(400);
        marks.unscroll = await page.evaluate(() => { const vp = document.querySelector('.data-table-viewport, .table-container'); vp.scrollLeft = 0; vp.dispatchEvent(new Event('scroll')); return performance.now(); });
        await page.waitForTimeout(400);
        const samples = await page.evaluate(() => window.__c5);
        return { marks, samples };
    } finally {
        await context.close();
    }
}

async function cellCaption(browser, port) {
    const out = {};
    for (const rows of ["1", "0"]) {
        const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
        try {
            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${port}/?am=c5-caption&rows=${rows}`);
            await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
            out[`rows=${rows}`] = await page.evaluate(() => {
                const cap = [...document.querySelectorAll('caption, [role="caption"]')];
                return { cards: !!document.querySelector('.data-table-cards'), captions: cap.map((c) => ({ tag: c.tagName, text: c.textContent.trim(), h: c.getBoundingClientRect().height })) };
            });
        } finally {
            await context.close();
        }
    }
    return out;
}

const browser = await launcher.launch({ headless: true });
try {
    for (const [tree, port] of Object.entries(trees)) {
        result.cells[`tint@${tree}`] = await cellTint(browser, port);
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
console.log("wrote", out);
