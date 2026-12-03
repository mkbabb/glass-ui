// One-off: the empty track's contrast on the light warm ground (and on the dark page)
// for a range of ink strengths, set through the slider's own track input.
import { chromium } from "playwright";
import { PNG } from "pngjs";
const [port, label] = process.argv.slice(2);
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
const browser = await chromium.launch();
const out = {};
try {
    for (const dark of [0, 1]) {
        const ctx = await browser.newContext({ viewport: { width: 1000, height: 600 }, deviceScaleFactor: 2, colorScheme: dark ? "dark" : "light" });
        try {
            const page = await ctx.newPage();
            await page.goto(`http://127.0.0.1:${port}/${label}/?sl=1&s=track&dark=${dark}`);
            await page.waitForFunction(() => window.__slReady === true);
            for (const f of [16, 30, 40, 45, 50, 55, 60]) {
                await page.evaluate((f) => document.querySelectorAll(".glass-slider").forEach((s) => s.style.setProperty("--glass-slider-track-background", `color-mix(in oklab, var(--foreground) ${f}%, transparent)`)), f);
                await page.waitForTimeout(350);
                const r = await page.evaluate(() => { const b = document.querySelector('[data-name="t0"] .slider-track').getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; });
                const png = PNG.sync.read(await page.screenshot({ clip: { x: r.x, y: r.y - 10, width: r.w, height: r.h + 10 } }));
                const px = (x, y) => { const o = (Math.round(y * 2) * png.width + Math.round(x * 2)) * 4; return [png.data[o], png.data[o + 1], png.data[o + 2]]; };
                const t = px(r.w * 0.8, 10 + r.h / 2), g = px(r.w * 0.8, 4);
                out[`${dark ? "dark" : "light"} ${f}%`] = { track: t, ground: g, ratio: contrast(t, g) };
            }
        } finally { await ctx.close(); }
    }
} finally { await browser.close(); }
console.log(JSON.stringify(out));
