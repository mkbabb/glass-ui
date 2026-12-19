// shifttab.mjs <chromium|webkit> <states>: the landing critic's round 3. A slider with valueText
// far down a page, reached by Shift+Tab from a button below it, so the engine scrolls the slider
// back on the screen as it takes focus. Where does its readout stand? Light and dark, 390 and
// 1440, the long text and the short. One browser per run, a context per cell, both closed in
// `finally`; the server stops on exit.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium, webkit } from "playwright";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const [E, S = "head,cure"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
    const [, state, ...rest] = new URL(req.url, "http://x").pathname.split("/");
    try { const b = await readFile(join(L, "trees", `c3-harness-${state}`, rest.join("/"))); res.writeHead(200, { "content-type": TYPES[extname(rest.at(-1))] ?? "application/octet-stream" }); res.end(b); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const out = []; let browser;
try {
    browser = await { chromium, webkit }[E].launch({ headless: true });
    for (const state of S.split(",")) for (const theme of ["light", "dark"]) for (const w of [390, 1440]) for (const text of ["ms", "short"]) {
        const context = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, colorScheme: theme, ...(w === 390 ? { hasTouch: true, ...(E === "chromium" ? { isMobile: true } : {}) } : {}) });
        try {
            const page = await context.newPage();
            const q = new URLSearchParams({ fx: "shifttab", v: "40", text }); if (theme === "dark") q.set("dark", "");
            await page.goto(`http://127.0.0.1:${server.address().port}/${state}/harness.html?${q}`);
            await page.waitForSelector("body[data-ready]", { state: "attached" }); await page.waitForTimeout(150);
            await page.focus("#after"); await page.waitForTimeout(150);
            await page.keyboard.press("Shift+Tab"); await page.waitForTimeout(600);
            const r = await page.evaluate(() => {
                const r1 = (x) => Math.round(x * 10) / 10; const box = (el) => { const b = el?.getBoundingClientRect(); return b && [b.left, b.top, b.right, b.bottom].map(r1); };
                const el = document.querySelector(".slider-readout");
                return { focus: document.activeElement?.className, shown: !!el && getComputedStyle(el).display !== "none", opacity: el && getComputedStyle(el).opacity, readout: box(el), slider: box(document.querySelector(".glass-slider")), thumb: box(document.querySelector(".glass-slider .slider-thumb")), scrollY: window.scrollY, H: document.documentElement.clientHeight, text: el?.textContent };
            });
            const holds = r.shown && Number(r.opacity) > 0.9 && r.readout[1] >= -0.5 && r.readout[3] <= r.H + 0.5;
            out.push({ engine: E, state, theme, w, text, ...r, holds });
            console.log(`${holds ? "GREEN" : "RED  "} ${E} ${state} ${theme} ${w} ${text} focus=${r.focus} opacity=${r.opacity} readout=${r.readout} slider=${r.slider} thumb=${r.thumb} scrollY=${r.scrollY} text=${r.text}`);
        } finally { await context.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
await writeFile(`${L}/critique-r3/readings/shifttab-${E}.json`, JSON.stringify(out, null, 1));
