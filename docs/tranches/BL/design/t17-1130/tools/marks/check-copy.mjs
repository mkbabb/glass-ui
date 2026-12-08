// check-copy.mjs <engine> <out> <cand=base> (the run.sh shape): the computed colour of a drawing mark's copy, per shape.
import { chromium } from "playwright";
const base = process.argv[4].split("=").slice(1).join("=");
const browser = await chromium.launch();
try {
    for (const shape of ["underline", "highlight"]) {
        const context = await browser.newContext({ viewport: { width: 1000, height: 3000 } });
        try {
            const page = await context.newPage();
            await page.goto(`${base}/proto/challenge/index.html?scene=comp&shape=${shape}&hold=1`, { waitUntil: "load" });
            await page.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
            await page.waitForTimeout(1500);
            const r = await page.evaluate(() => [...document.querySelectorAll('[data-probe="inline"], [data-probe="mixed"], [data-probe="link"]')].map((h) => {
                const copy = h.querySelector(".mark-slide > *");
                const kids = copy ? [...copy.querySelectorAll("*")].map((k) => `${k.tagName}:${getComputedStyle(k).color}`) : [];
                return { probe: h.dataset.probe, ink: h.dataset.ink, copyClass: copy?.className, copyColor: copy && getComputedStyle(copy).color, kids };
            }));
            console.log(shape, JSON.stringify(r));
        } finally { await context.close(); }
    }
} finally { await browser.close(); }
