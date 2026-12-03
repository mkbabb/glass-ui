// exp.mjs <engine> <out.json>: which notations of the selected chip's rim tween from the
// resting rim (`rgb(from var(--fg) r g b / 0.14)`, the register's own form) over 180 ms.
// One browser, a context per notation, each closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
const [engine, out] = process.argv.slice(2);
const ON = {
    "oklab-mix": "color-mix(in oklab, var(--fg) 55%, transparent)",
    "srgb-mix": "color-mix(in srgb, var(--fg) 55%, transparent)",
    "relative": "rgb(from var(--fg) r g b / 0.55)",
};
const browser = await { chromium, webkit }[engine].launch({ headless: true });
const rows = [];
try {
    for (const [name, on] of Object.entries(ON)) {
        const ctx = await browser.newContext({ viewport: { width: 400, height: 200 } });
        try {
            const page = await ctx.newPage();
            await page.setContent(`<style>
              :root { --fg: rgb(28 25 23); }
              #c { width: 120px; height: 32px; border: 1px solid rgb(from var(--fg) r g b / 0.14); transition: border-color 180ms ease; }
              #c.on { border-color: ${on}; }
            </style><div id="c"></div>`);
            await page.waitForTimeout(200);
            const s = await page.evaluate(() => new Promise((done) => {
                const el = document.getElementById("c"), out = [], t0 = performance.now();
                el.classList.add("on");
                const tick = () => { out.push([Math.round(performance.now() - t0), getComputedStyle(el).borderTopColor]); performance.now() - t0 < 400 ? requestAnimationFrame(tick) : done(out); };
                requestAnimationFrame(tick);
            }));
            const distinct = new Set(s.map(([, c]) => c)).size;
            rows.push({ engine, name, on, distinct, first: s[0][1], mid: s[Math.floor(s.length / 4)][1], last: s.at(-1)[1] });
            console.log(engine, name, "distinct", distinct, "|", s[0][1], "|", s[Math.floor(s.length / 4)][1], "|", s.at(-1)[1]);
        } finally { await ctx.close(); }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rows, null, 1));
}
