// dock14.mjs: MEASURE-14 part H, the page helpers its readers share (fivey13's open, unchanged in what it does).
// launch14(engine): Chromium through m14/gpu.cjs (the flags and the renderer string), WebKit 2287 by its own path.
// openDock(page, { park }): hover open as fivey13 opens (a press if the hover does not open it), then the pointer parked
// on the plate's inline-end padding (`park: "plate"`, the dock stays open and no seat is hovered) or off the dock above
// it (`park: "off"`, fivey13's place: the dock folds 2.4 s later), and wait for every animation to finish.
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
export const pw = require("playwright");
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const WK2287 = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh`;
export const WK2311 = `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2311/pw_run.sh`;
export async function launch14(engine, { wk = WK2287 } = {}) {
    return pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: wk } : {}) });
}
export const DOCK = "[data-story-stage] .glass-dock";
export async function settle(page, sel = DOCK) {
    for (let k = 0; k < 40; k++) {
        if (await page.evaluate((s) => { const d = document.querySelector(s); return d && !d.hasAttribute("data-morphing") && d.getAnimations({ subtree: true }).every((x) => x.playState !== "running"); }, sel)) return true;
        await sleep(100);
    }
    return false;
}
export async function openDock(page, { park = "plate", sel = DOCK } = {}) {
    await page.mouse.move(2, 2); await sleep(300);
    const bx = await page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, top: r.y }; }, sel);
    await page.mouse.move(bx.x - 6, bx.y); await page.mouse.move(bx.x, bx.y, { steps: 3 }); await sleep(900);
    if (!(await page.evaluate((s) => document.querySelector(s).classList.contains("expanded"), sel))) { await page.mouse.click(bx.x, bx.y); await sleep(900); }
    await settle(page, sel);
    await parkPointer(page, park, sel);
    await settle(page, sel);
    return page.evaluate((s) => document.querySelector(s).classList.contains("expanded"), sel);
}
export async function parkPointer(page, park = "plate", sel = DOCK) {
    const p = await page.evaluate((s) => { const d = document.querySelector(s); const pl = d.querySelector(":scope > .dock-plate") || d.querySelector(".dock-plate"); const r = pl.getBoundingClientRect(); const dr = d.getBoundingClientRect(); return { x: r.right - 3, y: r.top + r.height / 2, top: dr.y, cy: dr.y + dr.height / 2 }; }, sel);
    if (park === "plate") await page.mouse.move(p.x, p.y, { steps: 2 });
    else await page.mouse.move(p.x, p.top > 40 ? p.top - 24 : p.cy + 60, { steps: 2 });
    await sleep(450);
}
