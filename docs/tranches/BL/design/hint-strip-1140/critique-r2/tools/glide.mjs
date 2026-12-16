// glide.mjs --dist <dir> --label <name>
// The critic's round-2 probe (Chromium only: it reads compositor frames through CDP's
// screencast). One headless browser, a context per page, each closed in `finally`.
//   glide   the solid strip and a control scroller (the same red run, masked on itself) in a
//           320 px box, each direction, light and dark. Both glide 600 px by a smooth
//           scrollTo. Every composited frame is read along a row through each: the column
//           where the red first and last reaches half its strength, from the box's start
//           and end. At rest and on the control these hold still; if the port's
//           counter-scrolled mask trails the scroll, the strip's edge on the side the
//           content moves toward moves inward by the trailing distance.
//   flip    the solid strip's box swept one px a frame across the overflow flip, out to in
//           and back: per frame, whether the strip overflows, the port's mask and ramps,
//           and the composited columns at the end.
// Writes critique-r2/readings/glide-<label>.json.
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { serve } from "../../tools/serve.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");
const arg = (k, d) => {
    const i = process.argv.indexOf(`--${k}`);
    return i > 0 ? process.argv[i + 1] : d;
};
const DIST = resolve(arg("dist"));
const LABEL = arg("label", "x");
const OUT = resolve(HERE, `../readings/glide-${LABEL}.json`);

// Red coverage of a pixel: the run is rgb(200 30 30); the track is near-neutral.
const cover = (d, i) => Math.max(0, Math.min(1, (d[i] - d[i + 1]) / 170));

function edges(png, y, x0, w) {
    const row = [];
    for (let x = Math.round(x0); x < Math.round(x0 + w); x++) row.push(cover(png.data, (png.width * Math.round(y) + x) * 4));
    const first = row.findIndex((c) => c >= 0.5);
    let last = -1;
    for (let i = row.length - 1; i >= 0; i--) if (row[i] >= 0.5) { last = i; break; }
    return { fromStart: first, fromEnd: last < 0 ? -1 : row.length - 1 - last, edge0: +row[1].toFixed(2), edge1: +row[row.length - 2].toFixed(2) };
}

async function frames(page, cdp, act, ms) {
    const got = [];
    cdp.on("Page.screencastFrame", async (f) => {
        got.push({ t: f.metadata.timestamp, png: PNG.sync.read(Buffer.from(f.data, "base64")) });
        try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch {}
    });
    await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
    await page.waitForTimeout(250);
    const mark = got.length;
    const result = await act();
    await page.waitForTimeout(ms);
    await cdp.send("Page.stopScreencast");
    cdp.removeAllListeners("Page.screencastFrame");
    return { got, mark, result };
}

const server = await serve(DIST);
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await pw.chromium.launch({ headless: true });
const out = { label: LABEL, dist: DIST, engine: "chromium", version: browser.version(), cells: [] };
try {
    for (const dir of ["ltr", "rtl"]) {
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1, colorScheme: scheme });
            try {
                const page = await ctx.newPage();
                await page.goto(`${base}/?c=crit2&which=glide-${dir}${scheme === "dark" ? "&scheme=dark" : ""}`);
                await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
                const g = await page.evaluate(() => window.__crit.read());
                const cdp = await ctx.newCDPSession(page);
                const { got, mark } = await frames(page, cdp, () => page.evaluate(() => window.__crit.glide(600)), 1400);
                const s = g.strip, c = g.control;
                const rows = got.map((f, k) => ({
                    k, t: +(f.t - got[0].t).toFixed(3), during: k >= mark,
                    strip: edges(f.png, s.y + s.h / 2, s.x, s.w),
                    control: edges(f.png, c.y + c.h / 2, c.x, c.w),
                }));
                const after = await page.evaluate(() => window.__crit.read());
                // The side the content moves toward: ltr content moves left, so a trailing
                // window opens a blank band at the end (right); rtl, at the start (right
                // edge is the start, content moves right, the band opens on the left).
                const key = dir === "ltr" ? "fromEnd" : "fromStart";
                const rest = rows.filter((r) => !r.during);
                const restStrip = rest.length ? rest[rest.length - 1].strip[key] : null;
                const during = rows.filter((r) => r.during);
                const maxStrip = Math.max(...during.map((r) => r.strip[key]));
                const ctlVals = during.map((r) => r.control[key]);
                out.cells.push({
                    cell: "glide", dir, scheme, geometry: g, after,
                    frames: rows.length, framesDuring: during.length,
                    side: key, stripAtRest: restStrip, stripMaxDuring: maxStrip,
                    controlMin: Math.min(...ctlVals), controlMax: Math.max(...ctlVals),
                    rows,
                });
                console.log(`glide ${dir} ${scheme}: frames ${during.length}, strip ${key} rest ${restStrip} max ${maxStrip}; control ${Math.min(...ctlVals)}..${Math.max(...ctlVals)}; scrolled ${after.strip.sl} / control ${after.control.sl}`);
            } finally {
                await ctx.close();
            }
        }
    }
    for (const dir of ["ltr", "rtl"]) {
        const ctx = await browser.newContext({ viewport: { width: 1500, height: 500 }, deviceScaleFactor: 1 });
        try {
            const page = await ctx.newPage();
            await page.goto(`${base}/?c=crit2&which=flip-${dir}`);
            await page.waitForFunction(() => window.__hintReady === true, null, { timeout: 20000 });
            const natural = await page.evaluate(() => window.__crit.read().strip.w);
            const lo = Math.round(natural) - 40, hi = Math.round(natural) + 20;
            await page.evaluate((w) => window.__crit.width(w), hi);
            await page.waitForTimeout(400);
            const inLog = await page.evaluate(([a, b]) => window.__crit.sweep(a, b), [hi, lo]);
            await page.waitForTimeout(400);
            const outLog = await page.evaluate(([a, b]) => window.__crit.sweep(a, b), [lo, hi]);
            const flipIn = inLog.findIndex((r) => r.overflow);
            const flipOut = outLog.findIndex((r) => !r.overflow);
            out.cells.push({ cell: "flip", dir, natural, lo, hi, flipIn, flipOut,
                inAround: inLog.slice(Math.max(0, flipIn - 2), flipIn + 12),
                outAround: outLog.slice(Math.max(0, flipOut - 6), flipOut + 3) });
            console.log(`flip ${dir}: natural ${natural}; in at frame ${flipIn}:`, JSON.stringify(inLog.slice(flipIn, flipIn + 10).map((r) => r.fadeEnd + "|" + r.fadeStart)));
            console.log(`flip ${dir}: out at frame ${flipOut}:`, JSON.stringify(outLog.slice(Math.max(0, flipOut - 4), flipOut + 2).map((r) => `${r.overflow ? "O" : "-"} ${r.mask ? "M" : "-"} end=${r.fadeEnd} start=${r.fadeStart}`)));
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
