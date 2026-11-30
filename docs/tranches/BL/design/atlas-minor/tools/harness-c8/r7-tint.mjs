// r7-tint.mjs (round 7 build seat): the stuck first cell's tint and rules, frame by frame.
//   node r7-tint.mjs <chromium|webkit> <tree=port[,tree=port]> <out.json> [scheme=light|dark] [rm=0|1]
// ?am=r7-tint&dir=ltr and &dir=rtl, a context per tree and direction. Each animation frame (read
// in a task posted from the frame's callback, after its rendering update) records row 4's
// computed background, its first cell's ground, image and box-shadow, a second cell's ground,
// and the corner cell's box-shadow. The phases, 400 ms apart unless named:
//   scrollIn       the viewport scrolled 100 px toward its inline end (the ground comes in)
//   hoverIn        the pointer onto row 4's third cell
//   hoverOut       the pointer off the table
//   revIn, revOut  a hover reversed after 80 ms
//   select         row 4 selected in a task
//   unscroll       scrolled back to the start with the row selected (the ground goes)
//   scrollSel      scrolled 100 px again into the selected row (the ground comes)
//   deselect       the selection cleared in a task
//   hoverRest      the pointer onto row 4 while scrolled
//   unscrollHover  scrolled back to the start under that hover
//   away           the pointer off the table
//   corner         scrolled 100 px across and 120 px down (the corner takes both rules)
//   cornerUp       back to the top, still across (the corner keeps its side rule only)
//   cornerDown     120 px down again (from its side rule alone to both rules)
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
  window.__r7 = [];
  const vp = document.querySelector('.data-table-viewport, .table-container');
  const read = () => {
    const r = document.querySelectorAll('tbody tr')[3]; if (!r) return;
    const a = r.children[0], b = r.children[1], k = document.querySelector('thead th');
    const ca = getComputedStyle(a), cb = getComputedStyle(b), cr = getComputedStyle(r);
    window.__r7.push({ t: performance.now(), row: cr.backgroundColor, firstBg: ca.backgroundColor,
      firstImg: ca.backgroundImage, firstShadow: ca.boxShadow, secondBg: cb.backgroundColor,
      corner: getComputedStyle(k).boxShadow, cornerBg: getComputedStyle(k).backgroundColor,
      inline: vp.hasAttribute('data-scrolled-inline'), block: vp.hasAttribute('data-scrolled-block'),
      hover: r.matches(':hover'), sel: r.getAttribute('data-state'), sl: vp.scrollLeft, st: vp.scrollTop });
  };
  const tick = () => { requestAnimationFrame(() => { setTimeout(read, 0); tick(); }); };
  tick();
})()`;

async function cellTint(browser, port, dir) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme, reducedMotion: reduced ? "reduce" : "no-preference" });
    try {
        const page = await context.newPage();
        await page.goto(`http://127.0.0.1:${port}/?am=r7-tint&dir=${dir}`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        const sign = dir === "rtl" ? -1 : 1;
        const away = { x: 1400, y: 880 };
        await page.mouse.move(away.x, away.y);
        await page.evaluate(SAMPLER);
        await page.waitForTimeout(150);
        const now = () => page.evaluate(() => performance.now());
        const scroll = (left, top = 0) =>
            page.evaluate(({ left, top }) => {
                const vp = document.querySelector('.data-table-viewport, .table-container');
                vp.scrollLeft = left;
                vp.scrollTop = top;
                vp.dispatchEvent(new Event('scroll'));
                return performance.now();
            }, { left, top });
        const cell = () => page.evaluate(() => { const c = document.querySelectorAll('tbody tr')[3].children[2].getBoundingClientRect(); return { x: c.x + c.width / 2, y: c.y + c.height / 2 }; });
        const select = (id) => page.evaluate((id) => { setTimeout(() => window.__r7Select(id), 0); return performance.now(); }, id);
        const marks = {};
        marks.scrollIn = await scroll(100 * sign);
        await page.waitForTimeout(400);
        let box = await cell();
        marks.hoverIn = await now();
        await page.mouse.move(box.x, box.y);
        await page.waitForTimeout(400);
        marks.hoverOut = await now();
        await page.mouse.move(away.x, away.y);
        await page.waitForTimeout(400);
        marks.revIn = await now();
        await page.mouse.move(box.x, box.y);
        await page.waitForTimeout(80);
        marks.revOut = await now();
        await page.mouse.move(away.x, away.y);
        await page.waitForTimeout(400);
        marks.select = await select("r3");
        await page.waitForTimeout(400);
        marks.unscroll = await scroll(0);
        await page.waitForTimeout(400);
        marks.scrollSel = await scroll(100 * sign);
        await page.waitForTimeout(400);
        marks.deselect = await select(null);
        await page.waitForTimeout(400);
        box = await cell();
        marks.hoverRest = await now();
        await page.mouse.move(box.x, box.y);
        await page.waitForTimeout(400);
        marks.unscrollHover = await scroll(0);
        await page.waitForTimeout(400);
        marks.away = await now();
        await page.mouse.move(away.x, away.y);
        await page.waitForTimeout(400);
        marks.corner = await scroll(100 * sign, 120);
        await page.waitForTimeout(400);
        marks.cornerUp = await scroll(100 * sign, 0);
        await page.waitForTimeout(400);
        marks.cornerDown = await scroll(100 * sign, 120);
        await page.waitForTimeout(400);
        const samples = await page.evaluate(() => window.__r7);
        const dirOf = await page.evaluate(() => getComputedStyle(document.querySelector('.data-table-viewport, .table-container')).direction);
        return { dir, direction: dirOf, marks, samples };
    } finally {
        await context.close();
    }
}

const browser = await launcher.launch({ headless: true });
try {
    result.version = browser.version();
    for (const [tree, port] of Object.entries(trees)) {
        for (const dir of ["ltr", "rtl"]) {
            try {
                result.cells[`tint-${dir}@${tree}`] = await cellTint(browser, port, dir);
                console.log(`tint-${dir}@${tree}`, "read");
            } catch (err) {
                result.cells[`tint-${dir}@${tree}`] = { error: String(err?.stack ?? err) };
                console.log(`tint-${dir}@${tree}`, "ERROR", String(err));
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result));
    console.log("wrote", out);
}
