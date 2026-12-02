// blur.mjs <engine> <out.json> <target>[,<target>...] [<css>]
//
// Does anything blur while the dock moves? A target is a tree under trees/ (its built
// witness page, the tracker's placement) or `live` (https://tracker.wedding.babb.dev/#/today,
// read-only: the page is pointed at and photographed, nothing on it is pressed but the
// folded face and the page's empty margin).
//
// The spring is frozen with Playwright's fake clock (it fakes requestAnimationFrame and
// performance.now; paused, since install() alone lets it run with the wall clock), so each frame of an open and of a fold can be held and photographed
// with a headless page screenshot clipped to one box. The box is the dark-mode toggle, and
// its glyph alone (the middle half of the box on each axis): it is opaque in every frame
// and sits in the persistent end, which the morph counter-scales
// against the root's scale (the region the tracker suspects). Its sharpness is the mean
// squared luminance gradient of the clip; a resampled or soft raster lowers it. Each
// frame's sharpness is given as a ratio to the toggle at rest before the morph. On a witness
// page the text behind the glass is hidden, since the glass shows it and its edges would
// count as the toggle's; on the live site it is not, so there the box reads the text too. The plate's
// own pixels between the folded face and the separator are read the same way, as the
// backdrop sample. The control (offsets) photographs the toggle at rest moved by 0 to 1 px
// with a translate, so a morph frame's ratio can be set against what a fractional position
// alone costs. A fifth argument is a CSS rule added to the page, for an experiment, and
// BLUR_WIDTHS narrows the widths (default 1440,390). One browser, a context per cell,
// closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { routeTree } from "./serve.mjs";

const [engineName, outPath, targetsArg, extraCss] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const TREES = join(dirname(fileURLToPath(import.meta.url)), "..", "trees");
const LIVE = "https://tracker.wedding.babb.dev/#/today";

/** RGBA or RGB 8-bit PNG to luminance rows. */
function luminance(png) {
    let i = 8;
    let width = 0;
    let height = 0;
    let type = 0;
    const idat = [];
    while (i < png.length) {
        const len = png.readUInt32BE(i);
        const kind = png.toString("ascii", i + 4, i + 8);
        const data = png.subarray(i + 8, i + 8 + len);
        if (kind === "IHDR") {
            width = data.readUInt32BE(0);
            height = data.readUInt32BE(4);
            type = data[9];
        } else if (kind === "IDAT") idat.push(data);
        i += 12 + len;
    }
    const bpp = type === 6 ? 4 : 3;
    const raw = inflateSync(Buffer.concat(idat));
    const stride = width * bpp;
    const out = new Float64Array(width * height);
    let prev = Buffer.alloc(stride);
    for (let y = 0; y < height; y++) {
        const f = raw[y * (stride + 1)];
        const line = Buffer.from(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)));
        for (let x = 0; x < stride; x++) {
            const a = x >= bpp ? line[x - bpp] : 0;
            const b = prev[x];
            const c = x >= bpp ? prev[x - bpp] : 0;
            let p = 0;
            if (f === 1) p = a;
            else if (f === 2) p = b;
            else if (f === 3) p = (a + b) >> 1;
            else if (f === 4) {
                const q = a + b - c;
                const pa = Math.abs(q - a);
                const pb = Math.abs(q - b);
                const pc = Math.abs(q - c);
                p = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
            }
            line[x] = (line[x] + p) & 255;
        }
        for (let x = 0; x < width; x++) {
            const o = x * bpp;
            out[y * width + x] = 0.2126 * line[o] + 0.7152 * line[o + 1] + 0.0722 * line[o + 2];
        }
        prev = line;
    }
    return { width, height, l: out };
}

function sharpness(png) {
    const { width, height, l } = luminance(png);
    let sum = 0;
    let n = 0;
    for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
            const dx = l[y * width + x + 1] - l[y * width + x - 1];
            const dy = l[(y + 1) * width + x] - l[(y - 1) * width + x];
            sum += dx * dx + dy * dy;
            n++;
        }
    }
    return n ? sum / n : 0;
}

const round = (v, k = 3) => Math.round(v * 10 ** k) / 10 ** k;

async function boxes(page) {
    return page.evaluate(() => {
        const d = document.querySelector(".glass-dock");
        const r = (el) => {
            if (!el) return null;
            const b = el.getBoundingClientRect();
            return { x: b.left, y: b.top, width: b.width, height: b.height };
        };
        return {
            toggle: r(d.querySelector(".dark-mode-toggle-button")),
            summary: r(d.querySelector(".dock-layer--summary")),
            separator: r(d.querySelector(".dock-persistent .dock-separator")),
            plate: r(d.querySelector(".dock-plate")),
            t: d.style.getPropertyValue("--dock-morph-t"),
            morph: d.hasAttribute("data-morphing"),
        };
    });
}

async function shot(page, clip) {
    const png = await page.screenshot({ clip, animations: "allow", caret: "initial", scale: "device" });
    return sharpness(png);
}

/** The glyph: the middle half of the toggle's box on each axis. */
const glyphOf = (b) => ({ x: b.x + b.width / 4, y: b.y + b.height / 4, width: b.width / 2, height: b.height / 2 });

async function cell(browser, target, w, scheme) {
    const desk = w >= 768;
    const ctx = await browser.newContext({
        viewport: { width: w, height: desk ? 900 : 844 },
        deviceScaleFactor: desk ? 2 : 3,
        isMobile: !desk,
        hasTouch: !desk,
        colorScheme: scheme,
    });
    try {
        const url = target === "live" ? LIVE : `${await routeTree(ctx, target, join(TREES, target))}/?place=tracker&collapse=closed${desk ? "&desk=1" : ""}`;
        const page = await ctx.newPage();
        await page.clock.install();
        await page.goto(url, { waitUntil: "load" });
        await page.waitForSelector(".glass-dock");
        await page.evaluate(() => document.fonts.ready);
        // install() leaves the fake clock running with the wall clock; pause it, so a frame
        // stays put while it is photographed and only runFor moves it.
        await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
        // On a witness page the text behind the glass is hidden, so the plate shows a plain
        // backdrop and a frame's reading is the toggle's raster, not the text it passes over.
        if (target !== "live") await page.addStyleTag({ content: "main { visibility: hidden !important; }" });
        // An experiment's rule (the fifth argument), added to the page as given.
        if (extraCss) await page.addStyleTag({ content: extraCss });
        for (let i = 0; i < 40; i++) await page.clock.runFor(100);
        const settled = await page.evaluate(() => document.querySelector(".glass-dock").classList.contains("collapsed"));
        const rest = await boxes(page);
        const restToggle = await shot(page, rest.toggle);
        const restGlyph = await shot(page, glyphOf(rest.toggle));
        const strip = rest.separator ? { x: rest.summary.x + rest.summary.width + 1, y: rest.plate.y + 6, width: Math.max(4, rest.separator.x - rest.summary.x - rest.summary.width - 2), height: rest.plate.height - 12 } : null;
        const restStrip = strip ? await shot(page, strip) : null;
        // The control: the same toggle at rest, moved by a fraction of a pixel with a
        // translate and photographed at its new box. A morph carries the persistent end
        // sideways through fractional positions; this is what a position alone costs.
        const offsets = [];
        for (const d of [0, 0.1, 0.25, 0.5, 0.75, 1]) {
            const at = await page.evaluate((d) => {
                const t = document.querySelector(".glass-dock .dark-mode-toggle-button");
                t.style.translate = d ? `${d}px 0` : "";
                const b = t.getBoundingClientRect();
                return { x: b.left, y: b.top, width: b.width, height: b.height };
            }, d);
            await page.clock.runFor(16);
            offsets.push({ d, toggle: round((await shot(page, at)) / restToggle), glyph: round((await shot(page, glyphOf(at))) / restGlyph) });
        }
        await page.evaluate(() => {
            document.querySelector(".glass-dock .dark-mode-toggle-button").style.translate = "";
        });
        await page.clock.runFor(16);
        const series = [];
        const run = async (kind) => {
            for (let f = 0; f < 24; f++) {
                await page.clock.runFor(16);
                const b = await boxes(page);
                const s = await shot(page, b.toggle);
                const g = await shot(page, glyphOf(b.toggle));
                series.push({ kind, f, t: b.t, morph: b.morph, x: round(b.toggle.x, 2), toggle: round(s / restToggle), glyph: round(g / restGlyph) });
                if (!b.morph && f > 2) break;
            }
        };
        const c = { x: rest.summary.x + rest.summary.width / 2, y: rest.summary.y + rest.summary.height / 2 };
        if (desk) await page.mouse.move(c.x, c.y, { steps: 2 });
        else await page.touchscreen.tap(c.x, c.y);
        await run("open");
        for (let i = 0; i < 10; i++) await page.clock.runFor(100);
        if (desk) await page.mouse.click(6, 300);
        else await page.touchscreen.tap(4, 200);
        await run("fold");
        const moving = series.filter((x) => x.morph);
        return {
            target,
            w,
            scheme,
            settledFolded: settled,
            restToggle: round(restToggle, 1),
            restStrip: restStrip === null ? null : round(restStrip, 1),
            offsets,
            frames: moving.length,
            lowest: moving.length ? Math.min(...moving.map((x) => x.toggle)) : null,
            highest: moving.length ? Math.max(...moving.map((x) => x.toggle)) : null,
            glyphLowest: moving.length ? Math.min(...moving.map((x) => x.glyph)) : null,
            glyphHighest: moving.length ? Math.max(...moving.map((x) => x.glyph)) : null,
            series,
        };
    } finally {
        await ctx.close();
    }
}

const browser = await engine.launch({ headless: true });
const rows = [];
try {
    console.log(`${engineName} ${browser.version()}`);
    for (const target of targetsArg.split(",")) {
        for (const w of (process.env.BLUR_WIDTHS ?? "1440,390").split(",").map(Number)) {
            for (const scheme of ["light", "dark"]) {
                const r = await cell(browser, target, w, scheme);
                rows.push(r);
                console.log(`${target} ${w} ${scheme}: folded at rest ${r.settledFolded}; through ${r.frames} morph frames the toggle's box ${r.lowest} to ${r.highest} of its rest (${r.restToggle}), its glyph ${r.glyphLowest} to ${r.glyphHighest}; at rest moved by ${r.offsets.map((o) => `${o.d} px: ${o.toggle}/${o.glyph}`).join(", ")}`);
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(outPath, JSON.stringify(rows));
}
