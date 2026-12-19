// readout.mjs <chromium|webkit> <label,...>: the critic's round 2 witness for the readout's
// room where the screen's edge cuts the slider itself (`slidercut` at the right and at the
// left, `scrollcut` in a row that scrolls across), beside round 2's `cards` and `cutcard`. A
// readout wider than its slider, held under Tab at 0 and at 100, light and dark, at 390 and
// 1440, must stand on the screen (the commits' and the sheet's "stays on the screen"). One
// browser, a context per cell, both closed in `finally`; the server stops on exit.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const [E, S = "cur"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
    const [, state, ...rest] = new URL(req.url, "http://x").pathname.split("/");
    try { const b = await readFile(join(L, "trees", "c2-out", `harness-${state}`, rest.join("/"))); res.writeHead(200, { "content-type": TYPES[extname(rest.at(-1))] ?? "application/octet-stream" }); res.end(b); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const CASES = process.argv[4] === "rows"
    ? ["ltr", "rtl"].flatMap((sdir) => ["left", "right"].flatMap((end) => ["1", "0.8"].map((scale) => ["rowdir", { sdir, end, scale }])))
    : process.argv[4] === "short"
    ? [["slidercut", { text: "short" }], ["slidercut", { side: "left", text: "short" }]]
    : [["slidercut", {}], ["slidercut", { side: "left" }], ["scrollcut", {}], ["cards", {}], ["cutcard", {}], ["cellpad", {}]];
const out = []; let browser;
try {
    browser = await pw[E].launch({ headless: true });
    for (const state of S.split(",")) for (const theme of ["light", "dark"]) for (const w of [390, 1440]) for (const [fx, extra] of CASES) for (const v of [0, 100]) {
        const context = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, colorScheme: theme, ...(w === 390 ? { hasTouch: true, ...(E === "chromium" ? { isMobile: true } : {}) } : {}) });
        try {
            const page = await context.newPage();
            const q = new URLSearchParams({ fx, v: String(v), ...extra }); if (theme === "dark") q.set("dark", "");
            await page.goto(`http://127.0.0.1:${server.address().port}/${state}/harness.html?${q}`);
            await page.waitForSelector("body[data-ready]", { state: "attached" }); await page.waitForTimeout(150);
            // The row that scrolls across: scroll it so the screen's right edge cuts the slider by 30 px.
            await page.evaluate(() => { const s = document.querySelector(".scroller"); const g = document.querySelector(".glass-slider"); if (s && g) s.scrollLeft = Math.max(0, g.getBoundingClientRect().right - (document.documentElement.clientWidth + 30)); });
            await page.waitForTimeout(100);
            await page.keyboard.press("Shift"); await page.evaluate(() => document.querySelector(".glass-slider .slider-thumb")?.focus({ preventScroll: true })); await page.waitForTimeout(500);
            const r = await page.evaluate(() => { const r1 = (x) => Math.round(x * 10) / 10; const g = (s) => { const b = document.querySelector(s)?.getBoundingClientRect(); return b && [r1(b.left), r1(b.right)]; }; const el = document.querySelector(".slider-readout"); const body = document.querySelector(".slider-body"); return { text: el?.textContent, shown: !!el && getComputedStyle(el).display !== "none", opacity: el && getComputedStyle(el).opacity, readout: g(".slider-readout"), root: g(".glass-slider"), thumb: g(".slider-thumb"), card: g(".a-card:has(.glass-slider)"), screen: document.documentElement.clientWidth, scrollX: window.scrollX, room: [body.style.getPropertyValue("--slider-room-start"), body.style.getPropertyValue("--slider-room-end")] }; });
            const holds = r.shown && r.readout[0] >= -0.5 && r.readout[1] <= r.screen + 0.5;
            out.push({ engine: E, state, theme, w, fx, extra, v, ...r, holds });
            console.log(`${holds ? "GREEN" : "RED  "} ${E} ${state} ${theme} ${w} ${fx}${Object.values(extra).length ? "-" + Object.values(extra).join("-") : ""} @${v} readout=${r.readout} slider=${r.root} thumb=${r.thumb} card=${r.card} screen=${r.screen} scrollX=${r.scrollX} room=${r.room} text=${r.text}`);
        } finally { await context.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
await writeFile(`${L}/critique-r2/readings/readout${process.argv[4] ? "-" + process.argv[4] : ""}-${E}.json`, JSON.stringify(out, null, 1));
