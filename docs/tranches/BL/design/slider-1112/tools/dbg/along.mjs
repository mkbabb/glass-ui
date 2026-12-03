// One-off: the pointer events of the along cell's first 8 px on one build.
import { chromium } from "playwright";
const [port, label] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch();
try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
    try {
        const page = await ctx.newPage();
        await page.goto(`http://127.0.0.1:${port}/${label}/?sl=1&s=filters`);
        await page.waitForFunction(() => window.__slReady === true);
        await page.evaluate(() => {
            window.__ev = [];
            for (const t of ["pointerdown", "pointermove", "pointerup", "pointercancel", "touchstart", "touchmove"])
                window.addEventListener(t, (e) => window.__ev.push([t, e.isTrusted, e.pointerType, Math.round(e.clientX ?? e.touches?.[0]?.clientX), Math.round(e.clientY ?? e.touches?.[0]?.clientY), e.target.className?.baseVal ?? e.target.className, document.querySelector('[data-name="f5"] [role=slider]').getAttribute("aria-valuenow")]), true);
            document.querySelector('[data-name="f5"] .slider-track').scrollIntoView({ block: "center" });
        });
        await sleep(200);
        const t = await page.evaluate(() => { const r = document.querySelector('[data-name="f5"] .slider-thumb').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
        const cdp = await ctx.newCDPSession(page);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: t[0], y: t[1] }] });
        for (const dx of [2, 4, 6, 8]) { await sleep(16); await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: t[0] + dx, y: t[1] }] }); }
        await sleep(60);
        console.log(JSON.stringify(await page.evaluate(() => window.__ev)));
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    } finally { await ctx.close(); }
} finally { await browser.close(); }
