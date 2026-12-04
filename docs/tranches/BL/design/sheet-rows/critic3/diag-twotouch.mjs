// diag-twotouch.mjs <port> <labels>: two fingers by CDP touch in Chromium: the first on Clear
// at open plus 220 ms, the second on Act 60 ms later, both lifted together 80 ms after that;
// the sheet's box read 1.6 s after the open.
import { chromium } from "playwright";
const [port, labels] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ headless: true });
try {
    for (const label of labels.split(","))
        for (const lead of [180, 220, 260]) {
            const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
            try {
                const page = await ctx.newPage();
                await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&s=bot`);
                await page.waitForFunction(() => window.__cReady === true);
                await page.evaluate(() => {
                    for (const type of ["pointerdown", "pointerup", "pointercancel", "click"])
                        window.addEventListener(type, (e) => window.__c.rec.mark(`${type}:${e.pointerId}:${e.target?.dataset?.c ?? e.target?.tagName}`), true);
                });
                const cdp = await ctx.newCDPSession(page);
                const at = (sel) => page.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
                await page.evaluate(() => { window.__c.rec.start(); window.__c.rec.mark("open"); window.__c.open.value = true; });
                await sleep(lead);
                const c = await at('[data-c="clear"]');
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: c.x, y: c.y, id: 1 }] });
                await sleep(60);
                const a = await at('[data-c="act"]');
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: c.x, y: c.y, id: 1 }, { x: a.x, y: a.y, id: 2 }] });
                await sleep(80);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(1600 - lead - 140);
                const rec = await page.evaluate(() => window.__c.rec.stop());
                const last = rec.frames.at(-1);
                console.log(JSON.stringify({ label, lead, end: { top: last.top, scrim: last.scrim, play: last.play }, marks: rec.marks.map((m) => `${m.t}:${m.what}`).join(" ") }));
            } finally {
                await ctx.close();
            }
        }
} finally {
    await browser.close();
}
