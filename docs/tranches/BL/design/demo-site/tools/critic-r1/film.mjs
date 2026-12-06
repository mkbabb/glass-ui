// film.mjs <engine> <origin> <outdir>: the loading Button's enter and leave as stills. After the
// press (and after the work ends) every running animation and transition on the page is paused
// and seeked to 0, 25, 50, 75 and 100 % of its own duration, and the Button's row is captured.
// Light and dark. One browser, a context per scheme, both closed in finally.
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium, webkit } from "playwright";
const [engine, origin, outdir] = process.argv.slice(2);
mkdirSync(outdir, { recursive: true });
const browser = await (engine === "webkit" ? webkit : chromium).launch();
const log = [];
try {
    for (const scheme of ["light", "dark"]) {
        const context = await browser.newContext({ viewport: { width: 900, height: 700 }, colorScheme: scheme, deviceScaleFactor: 2 });
        try {
            await context.addInitScript(() => {
                const st = window.setTimeout.bind(window);
                window.setTimeout = (fn, ms, ...a) => (ms === 2400 ? ((window.__endWork = fn), 0) : st(fn, ms, ...a));
            });
            const page = await context.newPage();
            await page.goto(origin + "/display/buttons", { waitUntil: "load" });
            await page.waitForTimeout(1500);
            const b = page.locator('[data-scenario="button-loading"]');
            await b.scrollIntoViewIfNeeded();
            await page.waitForTimeout(400);
            const box = await b.boundingBox();
            const clip = { x: box.x - 12, y: box.y - 10, width: 220, height: box.height + 20 };
            for (const leg of ["enter", "leave"]) {
                await page.evaluate((leg) => new Promise((done) => {
                    const btn = document.querySelector('[data-scenario="button-loading"]');
                    if (leg === "enter") btn.click(); else window.__endWork();
                    requestAnimationFrame(() => requestAnimationFrame(() => {
                        window.__anims = document.getAnimations().filter((a) => a.effect?.target && btn.contains(a.effect.target) && !(a.animationName === "glass-dot-ring-redistribute"));
                        for (const a of window.__anims) a.pause();
                        done();
                    }));
                }), leg);
                for (const f of [0, 0.25, 0.5, 0.75, 1]) {
                    const info = await page.evaluate((f) => window.__anims.map((a) => { const d = a.effect.getComputedTiming().duration; a.currentTime = f * d; return `${a.transitionProperty ?? a.animationName}:${Math.round(d)}`; }), f);
                    const w = await b.evaluate((el) => el.getBoundingClientRect().width.toFixed(1));
                    await page.screenshot({ path: `${outdir}/${engine}-${scheme}-${leg}-${String(f * 100).padStart(3, "0")}.png`, clip });
                    log.push(`${engine} ${scheme} ${leg} ${f}: width ${w}; ${info.join(", ")}`);
                }
                await page.evaluate(() => { for (const a of window.__anims) a.finish?.(); });
                await page.waitForTimeout(600);
            }
        } finally { await context.close(); }
    }
} finally { await browser.close(); }
writeFileSync(`${outdir}/${engine}.log.txt`, log.join("\n"));
console.log(log.join("\n"));
