// blur-frames.mjs <engine> <out dir> <tree> <width>
//
// The frames behind blur.mjs's lowest readings, kept as pictures. The tracker's placement
// on a tree's witness page, the spring frozen with Playwright's fake clock (paused); through an open
// and a fold, each frame's dark-mode toggle (padded by 6 px) is saved as a PNG beside the
// toggle at rest, with the plate (padded by 8 px, in CSS pixels) beside it, the sharpness
// of the toggle's box, whether two shots of one frozen frame are the same picture, the
// toggle's box read again after the shots, and what the morph has set on the root and the
// persistent end in that frame (computed `scale`, `transform-origin`, `will-change`,
// opacity). One browser, one context, both closed in finally.
import { chromium, webkit } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { routeTree } from "./serve.mjs";

const [engineName, outDir, tree, widthArg] = process.argv.slice(2);
const engine = engineName === "webkit" ? webkit : chromium;
const TREES = join(dirname(fileURLToPath(import.meta.url)), "..", "trees");
const w = Number(widthArg);
const desk = w >= 768;

function sharpness(png) {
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
    const l = new Float64Array(width * height);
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
            l[y * width + x] = 0.2126 * line[o] + 0.7152 * line[o + 1] + 0.0722 * line[o + 2];
        }
        prev = line;
    }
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

async function state(page) {
    return page.evaluate(() => {
        const d = document.querySelector(".glass-dock");
        const toggle = d.querySelector(".dark-mode-toggle-button");
        const glyph = toggle;
        const plate = d.querySelector(".dock-plate") ?? d;
        const sep = d.querySelector(".dock-persistent .dock-separator");
        const end = d.querySelector(".dock-persistent");
        const box = (el) => {
            const b = el.getBoundingClientRect();
            return { x: b.left, y: b.top, width: b.width, height: b.height };
        };
        const cs = (el) => {
            const s = getComputedStyle(el);
            return { scale: s.scale, origin: s.transformOrigin, willChange: s.willChange, opacity: s.opacity, transform: s.transform };
        };
        return {
            t: d.style.getPropertyValue("--dock-morph-t"),
            morph: d.hasAttribute("data-morphing"),
            toggle: box(toggle),
            glyph: box(glyph),
            plate: box(plate),
            separator: sep ? box(sep) : null,
            root: cs(d),
            end: end ? cs(end) : null,
            toggleStyle: cs(toggle),
        };
    });
}

const pad = (b, p) => ({ x: b.x - p, y: b.y - p, width: b.width + 2 * p, height: b.height + 2 * p });
const inset = (b, p) => ({ x: b.x + p, y: b.y + p, width: Math.max(2, b.width - 2 * p), height: Math.max(2, b.height - 2 * p) });

mkdirSync(outDir, { recursive: true });
const browser = await engine.launch({ headless: true });
const rows = [];
try {
    const ctx = await browser.newContext({
        viewport: { width: w, height: desk ? 900 : 844 },
        deviceScaleFactor: desk ? 2 : 3,
        isMobile: !desk,
        hasTouch: !desk,
        colorScheme: "light",
    });
    try {
        const base = await routeTree(ctx, tree, join(TREES, tree));
        const page = await ctx.newPage();
        await page.clock.install();
        await page.goto(`${base}/?place=tracker&collapse=closed${desk ? "&desk=1" : ""}`, { waitUntil: "load" });
        await page.waitForSelector(".glass-dock");
        await page.evaluate(() => document.fonts.ready);
        // install() leaves the fake clock running with the wall clock; pause it, so a frame
        // stays put while it is photographed and only runFor moves it.
        await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
        for (let i = 0; i < 40; i++) await page.clock.runFor(100);
        const take = async (label) => {
            const s = await state(page);
            const pic = await page.screenshot({ clip: pad(s.toggle, 6), animations: "allow", scale: "device" });
            const again = await page.screenshot({ clip: pad(s.toggle, 6), animations: "allow", scale: "device" });
            const whole = sharpness(await page.screenshot({ clip: s.toggle, animations: "allow", scale: "device" }));
            const plate = await page.screenshot({ clip: pad(s.plate, 8), animations: "allow", scale: "css" });
            const after = await state(page);
            writeFileSync(join(outDir, `${label}.png`), pic);
            writeFileSync(join(outDir, `${label}-plate.png`), plate);
            return { label, ...s, whole, glyph: whole, sameTwice: Buffer.compare(pic, again) === 0, boxAfter: after.toggle };
        };
        const rest = await take("rest-folded");
        rows.push({ ...rest, wholeRatio: 1, glyphRatio: 1 });
        const summary = await page.evaluate(() => {
            const b = document.querySelector(".glass-dock .dock-layer--summary").getBoundingClientRect();
            return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
        });
        const run = async (kind) => {
            for (let f = 0; f < 24; f++) {
                await page.clock.runFor(16);
                const r = await take(`${kind}-${String(f).padStart(2, "0")}`);
                rows.push({ ...r, kind, wholeRatio: round(r.whole / rest.whole), glyphRatio: round(r.glyph / rest.glyph) });
                if (!r.morph && f > 2) break;
            }
        };
        if (desk) await page.mouse.move(summary.x, summary.y, { steps: 2 });
        else await page.touchscreen.tap(summary.x, summary.y);
        await run("open");
        for (let i = 0; i < 10; i++) await page.clock.runFor(100);
        const restOpen = await take("rest-open");
        rows.push({ ...restOpen, wholeRatio: round(restOpen.whole / rest.whole), glyphRatio: round(restOpen.glyph / rest.glyph) });
        if (desk) await page.mouse.click(6, 300);
        else await page.touchscreen.tap(4, 200);
        await run("fold");
    } finally {
        await ctx.close();
    }
} finally {
    await browser.close();
    writeFileSync(join(outDir, "frames.json"), JSON.stringify(rows, null, 1));
}
for (const r of rows) {
    console.log(
        `${r.label.padEnd(12)} t ${String(r.t || "-").slice(0, 6).padEnd(6)} whole ${r.wholeRatio} same twice ${r.sameTwice} | root scale ${r.root.scale} | end scale ${r.end?.scale} will-change ${r.end?.willChange} | toggle x ${round(r.toggle.x, 2)} after the shots ${round(r.boxAfter.x, 2)} | separator x ${r.separator ? round(r.separator.x, 2) : "-"} | plate ${round(r.plate.x, 2)} to ${round(r.plate.x + r.plate.width, 2)}`,
    );
}
