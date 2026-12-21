// clip.mjs <chromium|webkit> <states>: the landing critic's round 3. Whether a readout stood
// back on the screen by a negative room is drawn whole: its box against the screen and against
// the floating body's own clip (`--slider-body-clip`, from portClip), which getBoundingClientRect
// does not see. Each cell with a clipping card also takes a pixel A/B in the page: the readout's
// region as drawn, then the same region once the card's overflow is visible (the readout is in
// the top layer, so only the body's clip can change). Cases: `slidercut` and `scrollcut` with
// cards that clip (`clip`), at the right and the left; the same without the clip (controls);
// the slider set right to left; a vertical slider cut at the screen's foot; and two cases
// across the axis (`topcut`, `vright`). Light and dark, 390 and 1440, at 0 and 100; the clip
// cases and their controls also under Reduce Motion. One browser per run, a context per cell,
// both closed in `finally`; the server stops on exit.
import { createServer } from "node:http";
import { readFile, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
const L = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2";
const [E, S = "head,cure"] = process.argv.slice(2);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };
const server = createServer(async (req, res) => {
    const [, state, ...rest] = new URL(req.url, "http://x").pathname.split("/");
    try { const b = await readFile(join(L, "trees", `harness-${state}`, rest.join("/"))); res.writeHead(200, { "content-type": TYPES[extname(rest.at(-1))] ?? "application/octet-stream" }); res.end(b); } catch { res.writeHead(404); res.end(); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BOTH = ["no-preference", "reduce"];
const CASES = [
    ["slidercut", { clip: "" }, BOTH], ["slidercut", { clip: "", side: "left" }, BOTH], ["scrollcut", { clip: "" }, BOTH],
    ["slidercut", {}, BOTH], ["scrollcut", {}, BOTH],
    ["slidercut", { clip: "", sdir: "rtl" }, ["no-preference"]], ["slidercut", { sdir: "rtl" }, ["no-preference"]],
    ["vcut", {}, ["no-preference"]], ["vcut", { clip: "" }, ["no-preference"]],
    ["topcut", {}, ["no-preference"]], ["vright", {}, ["no-preference"]],
    ...(process.env.DEEP ? [["slidercut", { clip: "", peek: "42" }, ["no-preference"]], ["slidercut", { clip: "", peek: "30" }, ["no-preference"]], ["slidercut", { clip: "", peek: "30", side: "left" }, ["no-preference"]]] : []),
].filter(([fx, extra]) => !process.env.ONLY || process.env.ONLY.split(",").includes([fx, ...Object.keys(extra)].join("-")));
const WIDTHS = process.env.WIDTHS ? process.env.WIDTHS.split(",").map(Number) : [390, 1440];
const THEMES = process.env.THEMES ? process.env.THEMES.split(",") : ["light", "dark"];
const decode = (buf) => PNG.sync.read(buf);
function diff(a, b) {
    let n = 0; let lo = Infinity; let hi = -Infinity;
    if (a.width !== b.width || a.height !== b.height) return { n: -1 };
    for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
        const i = (y * a.width + x) * 4;
        if (Math.max(...[0, 1, 2].map((c) => Math.abs(a.data[i + c] - b.data[i + c]))) > 12) { n++; lo = Math.min(lo, x); hi = Math.max(hi, x); }
    }
    return { n, cols: n ? [lo, hi] : null, of: a.width * a.height };
}
const read = () => {
    const r1 = (x) => Math.round(x * 10) / 10;
    const el = document.querySelector(".slider-readout");
    const body = document.querySelector(".slider-body");
    const W = document.documentElement.clientWidth; const H = document.documentElement.clientHeight;
    if (!el || !body || getComputedStyle(el).display === "none") return { shown: false, W, H };
    const rb = el.getBoundingClientRect(); const bb = body.getBoundingClientRect();
    const scale = Number(body.style.getPropertyValue("--slider-body-scale")) || 1;
    const cs = body.style.getPropertyValue("--slider-body-clip");
    const n = [...cs.matchAll(/(-?[\d.]+(?:e[+-]?\d+)?)px/g)].map((m) => Number(m[1]));
    const clip = n.length === 8 ? [bb.left + n[0] * scale, bb.top + n[1] * scale, bb.left + n[2] * scale, bb.top + n[5] * scale] : [-Infinity, -Infinity, Infinity, Infinity];
    const vis = [Math.max(rb.left, clip[0], 0), Math.max(rb.top, clip[1], 0), Math.min(rb.right, clip[2], W), Math.min(rb.bottom, clip[3], H)];
    const g = document.querySelector(".glass-slider").getBoundingClientRect();
    return {
        shown: true, W, H, text: el.textContent, opacity: getComputedStyle(el).opacity,
        readout: [rb.left, rb.top, rb.right, rb.bottom].map(r1), slider: [g.left, g.top, g.right, g.bottom].map(r1),
        clip: clip.map((v) => (Number.isFinite(v) ? r1(v) : v > 0 ? "inf" : "-inf")), vis: vis.map(r1),
        room: [body.style.getPropertyValue("--slider-room-start"), body.style.getPropertyValue("--slider-room-end")],
        whole: vis[2] - vis[0] >= rb.width - 0.5 && vis[3] - vis[1] >= rb.height - 0.5,
        onScreen: rb.left >= -0.5 && rb.top >= -0.5 && rb.right <= W + 0.5 && rb.bottom <= H + 0.5,
    };
};
const out = []; let browser;
try {
    browser = await { chromium, webkit }[E].launch({ headless: true, ...(process.env.WEBKIT_EXE && E === "webkit" ? { executablePath: process.env.WEBKIT_EXE } : {}) });
    for (const state of S.split(",")) for (const theme of THEMES) for (const w of WIDTHS) for (const [fx, extra, motions] of CASES) for (const motion of motions) for (const v of [0, 100]) {
        const context = await browser.newContext({ viewport: { width: w, height: w === 390 ? 844 : 900 }, colorScheme: theme, reducedMotion: motion, ...(w === 390 ? { hasTouch: true, ...(E === "chromium" ? { isMobile: true } : {}) } : {}) });
        try {
            const page = await context.newPage();
            const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
            const q = new URLSearchParams({ fx, v: String(v), ...extra }); if (theme === "dark") q.set("dark", "");
            await page.goto(`http://127.0.0.1:${server.address().port}/${state}/harness.html?${q}`);
            await page.waitForSelector("body[data-ready]", { state: "attached" }); await page.waitForTimeout(150);
            await page.evaluate(() => { const s = document.querySelector(".scroller"); const g = document.querySelector(".glass-slider"); if (s && g) s.scrollLeft = Math.max(0, g.getBoundingClientRect().right - (document.documentElement.clientWidth + 30)); });
            await page.waitForTimeout(100);
            await page.keyboard.press("Shift"); await page.evaluate(() => document.querySelector(".glass-slider .slider-thumb")?.focus({ preventScroll: true })); await page.waitForTimeout(500);
            const r = await page.evaluate(read);
            let ab = null;
            if ("clip" in extra && r.shown) {
                const [x0, y0, x1, y1] = [Math.max(0, Math.floor(r.readout[0])), Math.max(0, Math.floor(r.readout[1])), Math.min(r.W, Math.ceil(r.readout[2])), Math.min(r.H, Math.ceil(r.readout[3]))];
                const region = { x: x0, y: y0, width: Math.max(1, x1 - x0), height: Math.max(1, y1 - y0) };
                const a = decode(await page.screenshot({ clip: region }));
                await page.evaluate(() => { for (const c of document.querySelectorAll(".a-card")) c.style.overflow = "visible"; });
                await page.evaluate(() => new Promise((res) => { let n = 0; const f = () => (++n > 4 ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
                await page.waitForTimeout(80);
                const b = decode(await page.screenshot({ clip: region }));
                const after = await page.evaluate(read);
                ab = { region: [region.x, region.x + region.width], ...diff(a, b), clipOpen: after.clip, wholeOpen: after.whole };
            }
            const holds = r.shown && r.whole && r.onScreen && (!ab || ab.n === 0);
            out.push({ engine: E, state, theme, w, motion, fx, extra, v, ...r, ab, errors, holds });
            const tag = `${fx}${Object.keys(extra).length ? "-" + Object.entries(extra).map(([k, x]) => x || k).join("-") : ""}`;
            console.log(`${holds ? "GREEN" : "RED  "} ${E} ${state} ${theme} ${w} ${motion === "reduce" ? "reduce" : "motion"} ${tag} @${v} readout=${r.readout} slider=${r.slider} clip=${r.clip} vis=${r.vis} whole=${r.whole} onScreen=${r.onScreen} room=${r.room}${ab ? ` ab=${ab.n}/${ab.of} cols=${ab.cols} region=${ab.region} clipOpen=${ab.clipOpen}` : ""}${errors.length ? " ERR=" + errors.join("|") : ""}`);
        } finally { await context.close(); }
    }
} finally { if (browser) await browser.close(); server.close(); }
if (!process.env.ONLY) await writeFile(`${L}/critique-r3/readings/clip${process.env.DEEP ? "-deep" : ""}-${E}.json`, JSON.stringify(out, null, 1));
