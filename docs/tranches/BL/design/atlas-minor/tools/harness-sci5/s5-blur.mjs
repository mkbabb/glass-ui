// s5-blur.mjs (round 4's SCI critic): is the Dialog's plate drawn sharp while it grows?
//   node s5-blur.mjs <chromium|webkit> <port> <out.json> [cpu|gpu] [dsf,dsf] [stops]
// The cure gives the plate `will-change: transform` while it moves. A layer with that hint
// can be drawn, through the motion, from a raster taken at the scale it first painted at.
// This probe opens the plate from its door (the builder's 512 px plate, ?am=dialog, and
// atlas's 1,248 x 828 plate, ?am=sci-atlas&hold=1), stops the page's animation frames once
// the plate's x scale reaches a stop (window.requestAnimationFrame queues every callback
// from then on, so the spring and the frame it writes hold still while the compositor goes
// on), and takes two pictures of the plate at that one frame: as the cure draws it (with
// the hint), and after the hint is set aside (a raster taken at the frame's own scale, as
// round 3's cure drew every frame), and a third with the transform nudged by a part in 10^4,
// so the layer is drawn again at the frame's own scale. It also takes the plate at rest. Sharpness is the mean
// squared luminance gradient and the mean squared Laplacian over the plate's box.
// DSFS and STOPAT (values joined by /) override the arguments, PLATES (small, atlas) picks
// the plates, EARLY=1 holds the hint from the plate's first frame, and SAVE=1 also writes
// each picture beside the record. One browser per run, a new context per
// cell, both closed in finally.
import { chromium, webkit } from "playwright";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";

const [engine, port, out, laneArg, dsfArg, stopArg] = process.argv.slice(2);
const lane = engine === "chromium" ? (laneArg ?? "cpu") : "webkit";
const dsfs = (process.env.DSFS ?? dsfArg ?? "1,2").split("/").join(",").split(",").map(Number);
const stops = (process.env.STOPAT ?? stopArg ?? "0.5,0.85").split("/").join(",").split(",").map(Number);
const base = `http://127.0.0.1:${port}/`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PLATES_ALL = [
    { name: "small", query: "am=dialog&ox=40&oy=60" },
    { name: "atlas", query: "am=sci-atlas&hold=1" },
];
const PLATES = PLATES_ALL.filter((p) => !process.env.PLATES || process.env.PLATES.split(",").includes(p.name));

function sharpness(buf) {
    const { width, height, data } = PNG.sync.read(buf);
    const L = new Float64Array(width * height);
    for (let i = 0; i < width * height; i++)
        L[i] = 0.2126 * data[4 * i] + 0.7152 * data[4 * i + 1] + 0.0722 * data[4 * i + 2];
    let grad = 0;
    let lap = 0;
    let n = 0;
    for (let y = 1; y < height - 1; y++)
        for (let x = 1; x < width - 1; x++) {
            const i = y * width + x;
            const gx = L[i + 1] - L[i - 1];
            const gy = L[i + width] - L[i - width];
            grad += gx * gx + gy * gy;
            const l = 4 * L[i] - L[i - 1] - L[i + 1] - L[i - width] - L[i + width];
            lap += l * l;
            n++;
        }
    return { w: width, h: height, grad: +(grad / n).toFixed(2), lap: +(lap / n).toFixed(2) };
}

async function plateState(page) {
    return page.evaluate(() => {
        const el = document.querySelector('[data-slot="dialog-content"]');
        if (!el) return null;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const m = cs.transform.match(/matrix\(([^)]+)\)/);
        const v = m ? m[1].split(",").map(Number) : [1, 0, 0, 1, 0, 0];
        return {
            x: r.x,
            y: r.y,
            w: r.width,
            h: r.height,
            sx: v[0],
            sy: v[3],
            opacity: Number(cs.opacity),
            willChange: cs.willChange,
        };
    });
}

async function shoot(page, box, name) {
    const vp = page.viewportSize();
    const x = Math.max(0, Math.floor(box.x) + 2);
    const y = Math.max(0, Math.floor(box.y) + 2);
    const w = Math.min(vp.width - x, Math.floor(box.w) - 4);
    const h = Math.min(vp.height - y, Math.floor(box.h) - 4);
    const buf = await page.screenshot({ clip: { x, y, width: w, height: h }, animations: "allow" });
    if (process.env.SAVE && name) writeFileSync(`${out.replace(/\.json$/, "")}-${name}.png`, buf);
    return { clip: { x, y, w, h }, ...sharpness(buf) };
}

async function cell(browser, plate, dsf, stop) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: dsf });
    try {
        const page = await context.newPage();
        await page.goto(`${base}?${plate.query}`);
        await page.waitForFunction(() => window.__amReady === true, null, { timeout: 30000 });
        await page.evaluate((at) => {
            const real = window.requestAnimationFrame.bind(window);
            window.__s5Real = real;
            window.__s5Queue = [];
            window.__s5Gate = false;
            window.__s5Seen = [];
            window.requestAnimationFrame = (cb) => {
                if (window.__s5Gate) {
                    window.__s5Queue.push(cb);
                    return 0;
                }
                return real(cb);
            };
            const watch = () => {
                const el = document.querySelector('[data-slot="dialog-content"]');
                if (el) {
                    const m = getComputedStyle(el).transform.match(/matrix\(([^)]+)\)/);
                    const sx = m ? Number(m[1].split(",")[0]) : null;
                    window.__s5Seen.push(sx);
                    if (sx !== null && sx >= at && sx < 0.999) {
                        window.__s5Gate = true;
                        return;
                    }
                }
                real(watch);
            };
            real(watch);
        }, stop);
        // EARLY=1 holds the hint on the plate from its first frame (opacity 0, at its own
        // size), so a layer that keeps the scale it was first drawn at keeps the rest scale.
        if (process.env.EARLY)
            await page.evaluate(() =>
                document.head.insertAdjacentHTML(
                    "beforeend",
                    '<style id="s5-early">[data-slot="dialog-content"]{will-change:transform !important}</style>',
                ),
            );
        await page.click("#opener");
        await page.waitForFunction(() => window.__s5Gate === true, null, { timeout: 10000 });
        await sleep(700);
        const held = await plateState(page);
        const tag = `${plate.name}-${dsf}-${stop}`;
        const withHint = await shoot(page, held, `${tag}-hint`);
        await page.evaluate(() =>
            document.head.insertAdjacentHTML(
                "beforeend",
                '<style id="s5-wc">[data-slot="dialog-content"]{will-change:auto !important}</style>',
            ),
        );
        await sleep(700);
        const heldNoHint = await plateState(page);
        const withoutHint = await shoot(page, held, `${tag}-nohint`);
        // A fresh raster at this frame's own scale: the transform nudged by a part in 10^4
        // with the hint still set aside, so the layer is drawn again at the scale it shows.
        await page.evaluate(() => {
            const el = document.querySelector('[data-slot="dialog-content"]');
            const t = el.style.transform;
            el.style.transform = `${t} scale(1.0001)`;
        });
        await sleep(700);
        const fresh = await shoot(page, held, `${tag}-fresh`);
        // Release the frames and let the plate come to rest, the hint back in play.
        await page.evaluate(() => {
            document.getElementById("s5-wc")?.remove();
            document.getElementById("s5-early")?.remove();
            window.__s5Gate = false;
            const q = window.__s5Queue;
            window.__s5Queue = [];
            for (const cb of q) window.__s5Real(cb);
        });
        await sleep(2500);
        const rest = await plateState(page);
        const atRest = await shoot(page, rest);
        const renderer = await page.evaluate(() => {
            try {
                const gl = document.createElement("canvas").getContext("webgl");
                const ext = gl?.getExtension("WEBGL_debug_renderer_info");
                return ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER) ?? null;
            } catch {
                return null;
            }
        });
        return {
            plate: plate.name,
            dsf,
            stop,
            renderer,
            held,
            heldNoHint,
            rest,
            withHint,
            withoutHint,
            atRest,
            fresh,
            early: !!process.env.EARLY,
            gradRatio: +(withHint.grad / withoutHint.grad).toFixed(3),
            lapRatio: +(withHint.lap / withoutHint.lap).toFixed(3),
            gradFresh: +(withHint.grad / fresh.grad).toFixed(3),
            lapFresh: +(withHint.lap / fresh.lap).toFixed(3),
        };
    } finally {
        await context.close();
    }
}

const launch = engine === "webkit" ? webkit : chromium;
const args = lane === "gpu" ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : [];
const browser = await launch.launch({ headless: true, args });
const result = { engine, lane, port, at: new Date().toISOString(), cells: [] };
try {
    for (const plate of PLATES)
        for (const dsf of dsfs)
            for (const stop of stops) {
                try {
                    const r = await cell(browser, plate, dsf, stop);
                    result.cells.push(r);
                    console.log(
                        `${plate.name} dsf ${dsf} stop ${stop}: held sx ${r.held?.sx?.toFixed(3)} sy ${r.held?.sy?.toFixed(3)} o ${r.held?.opacity?.toFixed(3)} wc ${r.held?.willChange} | grad hint ${r.withHint.grad} no-hint ${r.withoutHint.grad} ratio ${r.gradRatio} | lap ratio ${r.lapRatio} | against a fresh raster: grad ${r.gradFresh} lap ${r.lapFresh} | rest wc ${r.rest?.willChange} grad ${r.atRest.grad}`,
                    );
                } catch (err) {
                    result.cells.push({ plate: plate.name, dsf, stop, error: String(err) });
                    console.log(`${plate.name} dsf ${dsf} stop ${stop}: ERROR ${err}`);
                }
            }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
