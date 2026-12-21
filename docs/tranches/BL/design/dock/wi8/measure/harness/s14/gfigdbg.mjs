// s14/gfigdbg.mjs <port>: MEASURE-14 part S, S3. Why s14/edgeclock.mjs finds no tab on w-greggfig: the dock opened by a press
// on its face, then each .dock-tab-button's attributes, visibility and box. One browser, one context, closed in finally.
import { launch14, sleep } from "../m14/dock14.mjs";
const [port] = process.argv.slice(2);
const b = await launch14("chromium");
try {
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); const p = await c.newPage();
    await p.goto(`http://127.0.0.1:${port}/?c=dock-wi8&cell=w-greggfig`); await p.waitForSelector("[data-testid=w-greggfig]", { timeout: 30000 }); await sleep(1500);
    await p.locator("[data-testid=w-greggfig-face]").click(); await sleep(1200);
    console.log(JSON.stringify(await p.evaluate(() => { const d = document.querySelector("[data-testid=w-greggfig]"); return { cls: d.className, tabs: [...d.querySelectorAll(".dock-tab-button")].map((t) => ({ id: t.dataset.testid, active: t.hasAttribute("data-active"), cur: t.getAttribute("aria-current"), vis: t.checkVisibility({ opacityProperty: true, visibilityProperty: true }), w: +t.getBoundingClientRect().width.toFixed(1), op: getComputedStyle(t).opacity })) }; })));
    await c.close();
} finally { await b.close(); }
