// diag.mjs <chromium|webkit> <base url> <surface>: which context the substrate takes, how
// long the harness takes to be ready, and how long one capture of the stage takes.
// One browser, one context, both closed in finally.
import { chromium, webkit } from "playwright";
const [engine, base, surface] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch(engine !== "webkit" && process.env.L3_GPU ? { args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] } : {});
try {
    const context = await browser.newContext({ viewport: { width: 400, height: 400 }, deviceScaleFactor: 1 });
    try {
        await context.addInitScript(() => {
            const w = window;
            w.__contexts = [];
            const get = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
                const c = get.call(this, type, ...rest);
                w.__contexts.push([type, !!c, this.width, this.height]);
                return c;
            };
        });
        const page = await context.newPage();
        page.on("pageerror", (e) => console.log("pageerror", String(e.stack ?? e).slice(0, 900)));
        page.on("console", (m) => m.type() === "error" && console.log("console", m.text().slice(0, 600), JSON.stringify(m.location())));
        let t = Date.now();
        await page.goto(`${base}/l3/index.html?surface=${surface}&theme=light`, { waitUntil: "load" });
        console.log("load", Date.now() - t, "ms");
        t = Date.now();
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 60_000 });
        console.log("ready", Date.now() - t, "ms");
        console.log("gpu", await page.evaluate(() => !!navigator.gpu), "contexts", JSON.stringify(await page.evaluate(() => window.__contexts)));
        for (let i = 0; i < 4; i++) {
            t = Date.now();
            await page.screenshot({ clip: { x: 40, y: 40, width: 320, height: 320 } });
            console.log("capture", i, Date.now() - t, "ms");
        }
        t = Date.now();
        const frames = await page.evaluate(() => new Promise((r) => { let n = 0; const t0 = performance.now(); const f = () => (performance.now() - t0 > 1000 ? r(n) : (n++, requestAnimationFrame(f))); requestAnimationFrame(f); }));
        console.log("frames in 1 s", frames);
    } finally { await context.close(); }
} finally { await browser.close(); }
