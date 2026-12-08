// styles.mjs <chromium|webkit> <base> <out.json> [shape]: on the comp scene held and landed,
// every computed property where a row's host and its first line's copy differ.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, base, outFile, shape = "underline"] = process.argv.slice(2);
const browser = await (engine === "webkit" ? webkit : chromium).launch();
try {
    const context = await browser.newContext({ viewport: { width: 1000, height: 3000 }, deviceScaleFactor: 2 });
    try {
        const page = await context.newPage();
        await page.goto(`${base}/proto/challenge/index.html?scene=comp&shape=${shape}&hold=1`, { waitUntil: "load" });
        await page.waitForFunction(() => window.__ready === true, null, { timeout: 90_000 });
        await page.waitForTimeout(1500);
        await page.addStyleTag({ content: ".mark-line, .mark-slide { animation-name: none !important; }" });
        await page.waitForTimeout(150);
        const res = await page.evaluate(() => {
            const out = {};
            for (const row of ["inline", "clear", "track", "vw", "rtl"]) {
                const host = document.querySelector(`[data-probe="${row}"][data-ink]`);
                const copy = host?.querySelector(".mark-slide > *");
                if (!copy) continue;
                const a = getComputedStyle(host), b = getComputedStyle(copy);
                const d = {};
                for (let i = 0; i < a.length; i++) { const p = a[i]; if (a.getPropertyValue(p) !== b.getPropertyValue(p)) d[p] = [a.getPropertyValue(p), b.getPropertyValue(p)]; }
                out[row] = d;
            }
            return out;
        });
        writeFileSync(outFile, JSON.stringify(res, null, 1));
        console.log(JSON.stringify(res.inline, null, 1)); console.log("clear", Object.keys(res.clear ?? {}).join(" ")); console.log("vw", Object.keys(res.vw ?? {}).join(" "));
    } finally { await context.close(); }
} finally { await browser.close(); }
