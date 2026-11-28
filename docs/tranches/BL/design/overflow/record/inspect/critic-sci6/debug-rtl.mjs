// debug-rtl.mjs <engine> <url>: the right-to-left strip in a layer (/crit6.html, k-rtl) on one
// build: its tabs' boxes, what lies under a tab's visible centre, and the strip's scrollLeft
// over 1 s after a 150 px wheel there (both directions). One browser, closed in finally.
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const [engineName, url] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await engine.launch({ headless: true });
try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
    try {
        const page = await context.newPage();
        await page.goto(url + "/crit6.html", { waitUntil: "load" });
        await page.evaluate(() => document.fonts.ready);
        await sleep(900);
        await page.evaluate(() => { const el = document.querySelector('[data-testid="k-rtl"]'); window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 200, behavior: "instant" }); });
        const info = await page.evaluate(() => {
            const box = document.querySelector('[data-testid="k-rtl"]');
            const s = box.querySelector(".segmented-tabs");
            const sr = s.getBoundingClientRect();
            const tabs = [...s.querySelectorAll(".segmented-tab")].map((t) => { const r = t.getBoundingClientRect(); return `${t.textContent.trim()}${t.hasAttribute("data-active") ? "*" : ""} ${Math.round(r.left)}..${Math.round(r.right)}`; });
            return { strip: `${Math.round(sr.left)}..${Math.round(sr.right)} y ${Math.round(sr.top + sr.height / 2)}`, sl: s.scrollLeft, sw: s.scrollWidth, cw: s.clientWidth, dir: getComputedStyle(s).direction, tabs };
        });
        console.log(JSON.stringify(info));
        const [l, r] = info.strip.split(" ")[0].split("..").map(Number);
        const y = Number(info.strip.split(" y ")[1]);
        for (const dx of [150, -150]) {
            const x = (l + r) / 2 + 30;
            const under = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return `${e.tagName}.${[...e.classList].join(".")} ${e.textContent.trim().slice(0, 20)}`; }, [x, y]);
            const before = await page.evaluate(() => document.querySelector('[data-testid="k-rtl"] .segmented-tabs').scrollLeft);
            await page.mouse.move(x, y);
            await page.mouse.wheel(dx, 0);
            const samples = [];
            for (let i = 0; i < 10; i++) { await sleep(100); samples.push(Math.round(await page.evaluate(() => document.querySelector('[data-testid="k-rtl"] .segmented-tabs').scrollLeft))); }
            console.log(JSON.stringify({ dx, x, y, under, before: Math.round(before), samples }));
        }
    } finally {
        await context.close();
    }
} finally {
    await browser.close();
}
