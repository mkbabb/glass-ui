// probe-next.mjs: after a view whose own backdrop closes it on the press, does the next swipe
// move the page? Chromium CDP touch at 390, one browser, one context, both closed in finally.
//   node probe-next.mjs <port> <out.json> <labels>
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const [port, out, labelList] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const result = { at: new Date().toISOString(), cells: {} };
const browser = await chromium.launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of labelList.split(",")) {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
        try {
            const page = await context.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?c=1&s=backdrop`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__cReady === true, null, { timeout: 20000 });
            const read = () => page.evaluate(() => ({ overflow: document.documentElement.style.overflow, scrollY: Math.round(window.scrollY), view: window.__c.view.value }));
            const cdp = await context.newCDPSession(page);
            const swipe = async (y0) => {
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 195, y: y0 }] });
                for (let i = 1; i <= 10; i += 1) {
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 195, y: y0 - i * 25 }] });
                    await sleep(20);
                }
                await sleep(300);
                const swiped = await read();
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                await sleep(300);
                return { swiped, lifted: await read() };
            };
            const cell = { start: await read() };
            cell.first = await swipe(500); // on the backdrop: closes the view on the press
            await sleep(500);
            cell.second = await swipe(600); // the next swipe, on the page
            result.cells[label] = cell;
        } finally {
            await context.close();
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 2));
console.log(`wrote ${out}`);
