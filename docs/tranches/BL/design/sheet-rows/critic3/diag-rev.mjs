// diag-rev.mjs <port> <label> <reps>: the rev cell (a close at rest reversed 8 frames in) with
// the page's navigations, console and crashes logged, to read why mb08's rev cells lost the page.
import { chromium } from "playwright";
const [port, label, reps] = process.argv.slice(2);
const browser = await chromium.launch({ headless: true });
try {
    for (let i = 0; i < Number(reps); i += 1) {
        for (const q of ["c=1&s=bot&open=1"]) {
            const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
            try {
                const page = await ctx.newPage();
                const log = [];
                page.on("framenavigated", (f) => f === page.mainFrame() && log.push(`nav ${f.url()}`));
                page.on("console", (m) => log.push(`console.${m.type()} ${m.text().slice(0, 200)}`));
                page.on("pageerror", (e) => log.push(`pageerror ${String(e).slice(0, 300)}`));
                page.on("crash", () => log.push("crash"));
                const cdp = await ctx.newCDPSession(page);
                await cdp.send("Runtime.enable");
                await cdp.send("Page.enable");
                cdp.on("Runtime.executionContextDestroyed", (e) => log.push(`ctx-destroyed ${JSON.stringify(e)}`));
                cdp.on("Runtime.executionContextsCleared", () => log.push("ctx-cleared"));
                cdp.on("Runtime.executionContextCreated", (e) => log.push(`ctx-created ${e.context.id} ${e.context.name} ${JSON.stringify(e.context.auxData)}`));
                cdp.on("Page.frameRequestedNavigation", (e) => log.push(`nav-requested ${e.reason} ${e.url}`));
                cdp.on("Page.frameStartedLoading", (e) => log.push(`started-loading ${e.frameId}`));
                cdp.on("Page.frameAttached", (e) => log.push(`frame-attached ${e.frameId} parent ${e.parentFrameId}`));
                cdp.on("Page.frameDetached", (e) => log.push(`frame-detached ${e.frameId} ${e.reason}`));
                await page.goto(`http://127.0.0.1:${port}/${label}/?${q}`);
                await page.waitForFunction(() => window.__cReady === true);
                await page.waitForTimeout(900);
                log.push("--- close");
                let res;
                try {
                    res = await page.evaluate(
                        () =>
                            new Promise((done) => {
                                window.__c.open.value = false;
                                let n = 0;
                                const tick = () => {
                                    n += 1;
                                    if (n === 8) {
                                        window.__c.open.value = true;
                                        done("reopened");
                                    } else requestAnimationFrame(tick);
                                };
                                requestAnimationFrame(tick);
                            }),
                    );
                } catch (e) {
                    res = `evaluate threw: ${String(e).slice(0, 200)}`;
                }
                await page.waitForTimeout(800);
                const after = await page.evaluate(() => ({ url: location.href, ready: window.__cReady, open: window.__c?.open?.value, top: document.querySelector('[data-slot="sheet-content"]')?.getBoundingClientRect().top })).catch((e) => String(e));
                console.log(JSON.stringify({ label, q, i, res, after, log: log.filter((l) => !l.includes("Missing `Description`")) }));
            } finally {
                await ctx.close();
            }
        }
    }
} finally {
    await browser.close();
}
