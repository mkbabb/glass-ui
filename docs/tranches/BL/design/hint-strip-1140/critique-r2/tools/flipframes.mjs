// flipframes.mjs --dist <dir> --label <name> --engine chromium|webkit
// The critic's round-2 read of the first frames of an overflow flip. One headless
// browser, a context per page, closed in `finally`. The solid strip in each direction is
// set wide enough to fit, then its box jumps 60 px under the flip in one write. Chromium:
// every composited frame for 0.6 s (CDP screencast) is read along a row through the strip,
// counting the columns where the red reaches half strength, so a frame whose window sits
// off the scrollport reads near 0. Both engines: the port's computed mask-position and the
// strip's scroll at each of the next twelve animation frames.
// Writes critique-r2/readings/flipframes-<label>-<engine>.json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const DIST = resolve(arg("dist"));
const LABEL = arg("label", "x");
const ENGINE = arg("engine", "chromium");
const OUT = resolve(HERE, `../readings/flipframes-${LABEL}-${ENGINE}.json`);
const cover = (d, i) => Math.max(0, Math.min(1, (d[i] - d[i + 1]) / 170));
const server = await serve(DIST);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw[ENGINE].launch({ headless: true });
const out = { label: LABEL, engine: ENGINE, version: browser.version(), cells: [] };
try {
    for (const dir of ["ltr", "rtl"]) {
        const ctx = await browser.newContext({ viewport: { width: 1500, height: 400 }, deviceScaleFactor: 1, reducedMotion: "no-preference" });
        try {
            const page = await ctx.newPage();
            await page.goto(`${base}/?c=crit2&which=flip-${dir}`);
            await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
            await page.evaluate(() => window.__crit.width(1000));
            await page.waitForTimeout(400);
            const g = await page.evaluate(() => window.__crit.read());
            const frames = [];
            let cdp = null;
            if (ENGINE === "chromium") {
                cdp = await ctx.newCDPSession(page);
                cdp.on("Page.screencastFrame", async (f) => {
                    frames.push(PNG.sync.read(Buffer.from(f.data, "base64")));
                    try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch {}
                });
                await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
                await page.waitForTimeout(250);
            }
            const before = frames.length;
            const log = await page.evaluate(() => new Promise((done) => {
                const rows = [];
                window.__crit.width(890);
                let n = 0;
                const tick = () => {
                    const strip = document.querySelector(".cr-box .segmented-tabs");
                    const port = strip.querySelector(".segmented-tabs__port");
                    rows.push({ n, overflow: strip.hasAttribute("data-overflow"), sl: strip.scrollLeft, mp: port ? getComputedStyle(port).maskPosition : null });
                    if (++n < 12) requestAnimationFrame(tick); else done(rows);
                };
                requestAnimationFrame(tick);
            }));
            await page.waitForTimeout(600);
            if (cdp) await cdp.send("Page.stopScreencast");
            const after = await page.evaluate(() => window.__crit.read());
            const s = after.strip;
            const lit = frames.map((png) => {
                const y = Math.round(s.y + s.h / 2);
                let c = 0;
                for (let x = Math.round(s.x); x < Math.round(s.x + s.w); x++) if (cover(png.data, (png.width * y + x) * 4) >= 0.5) c++;
                return c;
            });
            const cell = { dir, widthBefore: g.strip.w, widthAfter: s.w, overflowAfter: after.overflow, framesBefore: before, lit, log };
            out.cells.push(cell);
            console.log(`${ENGINE} ${dir}: strip ${Math.round(s.w)} px, overflow ${after.overflow}; lit per composited frame: ${lit.slice(Math.max(0, before - 2)).join(",")}`);
            console.log(`  rAF: ${log.map((r) => `${r.overflow ? "O" : "-"} sl=${r.sl} mp=${r.mp}`).join(" | ")}`);
        } finally {
            await ctx.close();
        }
    }
} finally {
    await browser.close();
    server.close();
    writeFileSync(OUT, JSON.stringify(out, null, 1));
    console.log("wrote", OUT);
}
