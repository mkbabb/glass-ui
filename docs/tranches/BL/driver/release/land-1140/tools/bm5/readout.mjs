// readout.mjs <chromium|chromium-old|webkit|firefox> <states>: round 2's witness for the readout's row, from
// the round 1 critic's critic-readout.mjs. A readout wider than its slider where the slider's
// nearest longer ancestor is a padded cell, a card narrower than the readout, or a card longer
// than the readout that the screen's right edge cuts. `cellpad`: a 126 px cell with 8 px of
// padding at the end of a 358 px row with a 16 px margin; `cards`: three cards across that row,
// the slider in the last; `cutcard`: two cards, the second cut by the screen's edge. At 0 and at
// 100, light and dark, at 390 and 1440. The readout must stay on the screen. One browser per
// run, a context per cell, both closed in `finally`; the server stops on exit.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium, webkit, firefox } from "playwright";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140";
const [E, S = "head"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
    const [, state, ...rest] = new URL(req.url, "http://x").pathname.split("/");
    try { const b = await readFile(join(L, "trees", `harness-${state}`, rest.join("/"))); res.writeHead(200, { "content-type": TYPES[extname(rest.at(-1))] ?? "application/octet-stream" }); res.end(b); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const CASES = process.argv[4] === "rows"
    ? ["ltr", "rtl"].flatMap((sdir) => ["left", "right"].flatMap((end) => ["1", "0.8"].map((scale) => ["rowdir", { sdir, end, scale }])))
    : [["cellpad", {}], ["cards", {}], ["cutcard", {}]];
const out = []; let browser;
try {
    // chromium-old: Chromium with its anchor read before transforms, as probe-land.mjs runs it.
    browser = await { chromium, "chromium-old": chromium, webkit, firefox }[E].launch({ headless: true, ...(E === "chromium-old" ? { args: ["--disable-blink-features=CSSAnchorWithTransforms"] } : {}) });
    for (const state of S.split(",")) for (const theme of ["light", "dark"]) for (const w of [390, 1440]) for (const [fx, extra] of CASES) for (const v of [0, 100]) {
        const context = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, colorScheme: theme, ...(w === 390 ? { hasTouch: true, ...(E.startsWith("chromium") ? { isMobile: true } : {}) } : {}) });
        try {
            const page = await context.newPage();
            const q = new URLSearchParams({ fx, v: String(v), ...extra }); if (theme === "dark") q.set("dark", "");
            await page.goto(`http://127.0.0.1:${server.address().port}/${state}/harness.html?${q}`);
            await page.waitForSelector("body[data-ready]", { state: "attached" }); await page.waitForTimeout(150);
            await page.keyboard.press("Shift"); await page.evaluate(() => document.querySelector(".glass-slider .slider-thumb")?.focus()); await page.waitForTimeout(450);
            const r = await page.evaluate(() => { const r1 = (x) => Math.round(x * 10) / 10; const g = (s) => { const b = document.querySelector(s)?.getBoundingClientRect(); return b && [r1(b.left), r1(b.right)]; }; const el = document.querySelector(".slider-readout"); const body = document.querySelector(".slider-body"); return { text: el?.textContent, shown: !!el && getComputedStyle(el).display !== "none", opacity: el && getComputedStyle(el).opacity, readout: g(".slider-readout"), root: g(".glass-slider"), row: g(".narrow-row, .cards"), cell: g(".pad-cell, .a-card:last-child"), screen: document.documentElement.clientWidth, room: [body.style.getPropertyValue("--slider-room-start"), body.style.getPropertyValue("--slider-room-end")] }; });
            const holds = r.shown && r.readout[0] >= -0.5 && r.readout[1] <= r.screen + 0.5;
            out.push({ engine: E, state, theme, w, fx, extra, v, ...r, holds });
            console.log(`${holds ? "GREEN" : "RED  "} ${E} ${state} ${theme} ${w} ${fx} ${JSON.stringify(extra)} @${v} readout=${r.readout} slider=${r.root} cell=${r.cell} screen=${r.screen} room=${r.room}`);
        } finally { await context.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
await writeFile(`${L}/readings/r2/readout-${S.replace(",","+")}${process.argv[4] ? "-rows" : ""}-${E}.json`, JSON.stringify(out, null, 1));
