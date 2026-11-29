// probe2.mjs — the Select rows' witnesses (44, 45, 52) and the chip (52, 59).
//
//   node probe2.mjs <engine> <port> <out.json> [cell,cell,...|all]
//
// One browser per run, a new context per cell, everything closed in finally. Each cell
// runs at 1440 (mouse) and 390 (isMobile + hasTouch, taps by touchscreen.tap), in both
// schemes; the chevron cells also run under Reduce Motion.
// Cells:
//   chevron-popover  a closed Select inside an open Popover: its chevron's computed rotate
//   chevron-sheet    a closed Select inside an open Sheet: the same
//   chevron-open     a Select on the page, opened: the chevron's rotate on every frame
//                    for 900 ms (its peak, its dip, where it lands), and under Reduce
//                    Motion the two faces' opacities on every frame instead
//   floors           a compact SelectTrigger (h-8) and a dense command field (2rem): box
//                    heights; 44 on a coarse pointer, the host's own size on a fine one
//   chip             the selected and an unselected ToggleGroup chip: the label's ink
//                    against the chip's fill, read off the element's painted pixels, and
//                    each chip's box
//
// Run under the guard: guarded [--exclusive webkit] --timeout 20 -- node probe2.mjs ...
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [engine, port, out, cellArg] = process.argv.slice(2);
if (!engine || !port || !out) {
    console.error("usage: node probe2.mjs <chromium|webkit> <port> <out.json> [cells]");
    process.exit(2);
}
const ALL = ["chevron-popover", "chevron-sheet", "chevron-open", "floors", "chip"];
const CELLS = !cellArg || cellArg === "all" ? ALL : cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function contextOptions(vp, scheme, motion) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    return {
        ...base,
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 3,
        isMobile: true,
        hasTouch: true,
        userAgent: IPHONE_UA,
    };
}

async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/?pt=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
}

const readRotate = () => {
    const el = document.querySelector('[data-k="sel"] svg');
    return el ? getComputedStyle(el).rotate : null;
};

// Relative luminance and contrast, sRGB.
const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
};

// The fill is the commonest colour of the chip's inner box (inset past its rim and
// corners); the ink is the pixel inside the label's own box farthest from it.
async function chipReading(page, sel) {
    const geo = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        const r = el.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(el);
        const t = range.getBoundingClientRect();
        return { box: [r.left, r.top, r.width, r.height], text: [t.left, t.top, t.width, t.height] };
    }, sel);
    const [x, y, w, h] = geo.box;
    const png = PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: h } }));
    const k = png.width / w;
    const px = (i, j) => {
        const o = (j * png.width + i) * 4;
        return [png.data[o], png.data[o + 1], png.data[o + 2]];
    };
    const counts = new Map();
    const inset = Math.round(Math.min(w, h) * 0.3 * k);
    for (let j = Math.round(4 * k); j < png.height - Math.round(4 * k); j++)
        for (let i = inset; i < png.width - inset; i++) {
            const [tx, ty, tw, th] = geo.text;
            const gx = x + i / k;
            const gy = y + j / k;
            if (gx >= tx - 1 && gx <= tx + tw + 1 && gy >= ty - 1 && gy <= ty + th + 1) continue;
            const c = px(i, j);
            const key = c.map((v) => v >> 2).join(",");
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
    const [fillKey] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["0,0,0"];
    const fill = fillKey.split(",").map((v) => Number(v) * 4 + 2);
    let ink = fill;
    let best = 1;
    const [tx, ty, tw, th] = geo.text;
    for (let j = Math.max(0, Math.round((ty - y) * k)); j < Math.min(png.height, Math.round((ty - y + th) * k)); j++)
        for (let i = Math.max(0, Math.round((tx - x) * k)); i < Math.min(png.width, Math.round((tx - x + tw) * k)); i++) {
            const c = px(i, j);
            const cr = contrast(c, fill);
            if (cr > best) {
                best = cr;
                ink = c;
            }
        }
    return { fill, ink, contrast: Math.round(best * 100) / 100, box: geo.box.map((v) => Math.round(v * 10) / 10) };
}

const cells = {
    async "chevron-popover"(page) {
        await open(page, "s=chevron&host=popover");
        await page.waitForSelector('[data-k="sel"] svg');
        await sleep(1000);
        const rotate = await page.evaluate(readRotate);
        const turned = await page.evaluate(() => document.querySelector('[data-k="sel"] svg')?.hasAttribute("data-turned"));
        const green = rotate === "none" || rotate === "0deg";
        return { rotate, turned, verdict: green ? "GREEN" : "RED" };
    },
    async "chevron-sheet"(page) {
        await open(page, "s=chevron&host=sheet");
        await page.waitForSelector('[data-k="sel"] svg');
        await sleep(1500);
        const rotate = await page.evaluate(readRotate);
        const turned = await page.evaluate(() => document.querySelector('[data-k="sel"] svg')?.hasAttribute("data-turned"));
        const green = rotate === "none" || rotate === "0deg";
        return { rotate, turned, verdict: green ? "GREEN" : "RED" };
    },
    async "chevron-open"(page, { vp, motion }) {
        await open(page, "s=chevron&host=none");
        await page.waitForSelector('[data-k="sel"] svg');
        await sleep(600);
        await page.evaluate(() => {
            window.__rot = [];
            const el = document.querySelector('[data-k="sel"] svg');
            const faces = [...el.querySelectorAll("[data-face]")];
            const t0 = performance.now();
            const tick = () => {
                const cs = getComputedStyle(el);
                window.__rot.push({
                    t: Math.round(performance.now() - t0),
                    rotate: cs.rotate,
                    faces: faces.map((f) => Number(getComputedStyle(f).opacity)),
                });
                if (performance.now() - t0 < 1100) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        const b = await page.locator('[data-k="sel"]').boundingBox();
        if (vp === "390") await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
        else await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
        await sleep(1200);
        const frames = await page.evaluate(() => window.__rot);
        const deg = (r) => (r === "none" ? 0 : parseFloat(r));
        const angles = frames.map((f) => deg(f.rotate));
        const last = angles[angles.length - 1];
        const peak = Math.max(...angles);
        const dip = Math.min(...angles);
        if (motion === "reduce") {
            // Still glyph; the turned face rises and the rest face falls over frames.
            const turnedFace = frames.map((f) => f.faces[1]);
            const steps = turnedFace.slice(1).map((v, i) => Math.abs(v - turnedFace[i]));
            const maxStep = Math.max(0, ...steps);
            const green = peak === 0 && turnedFace[turnedFace.length - 1] === 1 && maxStep < 1;
            return { frames: frames.length, peak, last, turnedFaceEnd: turnedFace[turnedFace.length - 1], maxStep, verdict: green ? "GREEN" : "RED" };
        }
        // Lands at 180; row 52's bar: no swing past rest by more than the panel spring's
        // ~4 % (7.2 deg) and no dip below 0.
        const lands = Math.abs(last - 180) < 0.5;
        const green = lands && peak <= 180 * 1.045 && dip >= -0.5;
        return {
            frames: frames.length,
            peak: Math.round(peak * 10) / 10,
            dip: Math.round(dip * 10) / 10,
            last,
            path: angles.filter((_, i) => i % 3 === 0).map((a) => Math.round(a)),
            verdict: green ? "GREEN" : "RED",
        };
    },
    async floors(page, { vp }) {
        await open(page, "s=floors");
        await sleep(400);
        const box = await page.evaluate(() => {
            const h = (sel) => {
                const el = document.querySelector(sel);
                return el ? Math.round(el.getBoundingClientRect().height * 10) / 10 : null;
            };
            return {
                trigger: h('[data-slot="select-trigger"]'),
                field: h('[data-slot="command-input"]'),
                fieldRow: h('[data-slot="command-input-wrapper"]'),
                coarse: matchMedia("(pointer: coarse)").matches,
            };
        });
        const green = vp === "390" ? box.trigger >= 44 && box.field >= 44 : box.trigger === 32 && box.field === 32;
        return { ...box, verdict: green ? "GREEN" : "RED" };
    },
    async chip(page) {
        await open(page, "s=chip");
        await sleep(600);
        const on = await chipReading(page, '[data-k="on"]');
        const off = await chipReading(page, '[data-k="off"]');
        const green = on.contrast >= 4.5;
        return { on, off, verdict: green ? "GREEN" : "RED" };
    },
};

const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
const results = [];
try {
    for (const cell of CELLS) {
        const motions = cell.startsWith("chevron") ? ["no-preference", "reduce"] : ["no-preference"];
        for (const vp of ["1440", "390"])
            for (const scheme of ["light", "dark"])
                for (const motion of motions) {
                    const ctx = await browser.newContext(contextOptions(vp, scheme, motion));
                    const page = await ctx.newPage();
                    const errors = [];
                    page.on("pageerror", (e) => errors.push(String(e)));
                    const row = { cell, engine, vp, scheme, motion };
                    try {
                        Object.assign(row, await cells[cell](page, { vp, motion }));
                    } catch (e) {
                        row.verdict = "ERROR";
                        row.error = String(e).slice(0, 400);
                    } finally {
                        row.errors = errors.slice(0, 5);
                        await ctx.close();
                    }
                    results.push(row);
                    console.log(`${engine} ${cell} ${vp} ${scheme} ${motion}: ${row.verdict}${row.error ? " " + row.error : ""}`);
                }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
