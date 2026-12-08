// witness-run.mjs <engine> <build> <out.json>
// Reads the lane's cells on one build of the witness page (tools/out/<build>), served
// from disk through page routing (no server). One browser per run, a context per cell,
// every context and the browser closed in a finally.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, extname } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { PNG } = require("pngjs");

const [engine, build, out] = process.argv.slice(2);
const ROOT = resolve("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/tools/out", build);
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg" };
const HOST = "http://witness.local";
const results = { engine, build, at: new Date().toISOString(), cells: {} };

async function serve(ctx) {
    await ctx.route(HOST + "/**", (route) => {
        const url = new URL(route.request().url());
        let p = resolve(ROOT, "." + decodeURIComponent(url.pathname));
        if (url.pathname === "/" || !existsSync(p)) p = resolve(ROOT, "index.html");
        route.fulfill({ status: 200, body: readFileSync(p), headers: { "content-type": TYPES[extname(p)] ?? "application/octet-stream" } });
    });
}

// Horizontal runs of decoration ink on the row with the most ink, under transparent glyphs.
function pieces(buf) {
    const png = PNG.sync.read(buf);
    const { width, height, data } = png;
    const bg = [data[0], data[1], data[2]];
    let best = -1, bestCount = -1;
    for (let y = 0; y < height; y++) {
        let n = 0;
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            if (Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2]) > 96) n++;
        }
        if (n > bestCount) { bestCount = n; best = y; }
    }
    let runs = 0, on = false;
    for (let x = 0; x < width; x++) {
        const i = (best * width + x) * 4;
        const ink = Math.abs(data[i] - bg[0]) + Math.abs(data[i + 1] - bg[1]) + Math.abs(data[i + 2] - bg[2]) > 96;
        if (ink && !on) runs++;
        on = ink;
    }
    return { runs, row: best, inkPx: bestCount };
}

async function cell(browser, name, opts, fn) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, colorScheme: opts.theme, reducedMotion: opts.reduced ? "reduce" : "no-preference" });
    const key = `${name}·${opts.theme}${opts.reduced ? "·reduced" : ""}`;
    try {
        await serve(ctx);
        const page = await ctx.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
        await page.goto(`${HOST}/?cell=${name}&theme=${opts.theme}`, { waitUntil: "load" });
        results.cells[key] = await fn(page);
        if (errors.length) results.cells[key].errors = errors;
    } catch (e) {
        results.cells[key] = { failed: String(e).slice(0, 300) };
    } finally {
        await ctx.close();
    }
}

const browser = await pw[engine].launch({ headless: true });
try {
    for (const theme of ["light", "dark"]) {
        await cell(browser, "mark", { theme }, async (page) => {
            await page.waitForSelector("main[data-loaded=true]");
            const deco = await page.evaluate(() => Object.fromEntries(["u-class", "c-class", "s-class", "h-class"].map((id) => {
                const cs = getComputedStyle(document.getElementById(id));
                return [id, { line: cs.textDecorationLine, thickness: cs.textDecorationThickness, offset: cs.textUnderlineOffset, skip: cs.textDecorationSkipInk, color: cs.textDecorationColor }];
            })));
            const drawing = await page.evaluate(async () => {
                const el = document.getElementById("u-draw");
                if (!el) return { present: false };
                for (let i = 0; i < 60 && el.dataset.ink !== "draw"; i++) await new Promise((r) => requestAnimationFrame(r));
                const anims = el.getAnimations({ subtree: true }).map((a) => ({ props: [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k).filter((p) => !["offset", "easing", "composite", "computedOffset"].includes(p))))], duration: a.effect.getTiming().duration, easing: a.effect.getComputedTiming().easing }));
                const inkAtDraw = el.dataset.ink;
                const lines = el.querySelectorAll(".mark-line").length;
                const clock = getComputedStyle(el).getPropertyValue("--spring-present-duration").trim();
                const t0 = performance.now();
                while ((window.__drawn ?? 0) < 2 && performance.now() - t0 < 4000) await new Promise((r) => setTimeout(r, 20));
                return { present: true, inkAtDraw, lines, anims, clock, drawn: window.__drawn, rest: el.dataset.ink, layerLeft: !!el.querySelector(".mark-layer"), text: el.textContent };
            });
            await page.addStyleTag({ content: "#c-class,#s-class{color:transparent!important}" });
            // The clip runs a third of an em past the run's box: a clear rule sits under it.
            const shot = async (id) => {
                const b = await page.locator(id).boundingBox();
                return pieces(await page.screenshot({ clip: { x: b.x, y: b.y + b.height * 0.5, width: b.width, height: b.height * 0.5 + 14 } }));
            };
            const clear = await shot("#c-class");
            const skip = await shot("#s-class");
            return { deco, drawing, pieces: { clear, skip } };
        });
        await cell(browser, "mark", { theme, reduced: true }, async (page) => {
            await page.waitForSelector("main[data-loaded=true]");
            return page.evaluate(async () => {
                const el = document.getElementById("u-draw");
                if (!el) return { present: false };
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                return { present: true, ink: el.dataset.ink, anims: el.getAnimations({ subtree: true }).length, drawn: window.__drawn, decoColor: getComputedStyle(el).textDecorationColor };
            });
        });
        for (const reduced of [false, true]) {
            await cell(browser, "depth", { theme, reduced }, async (page) => {
                await page.waitForTimeout(400);
                const at = () => page.evaluate(() => {
                    const r = (id) => { const b = document.getElementById(id).getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; };
                    return { behind: r("behind"), front: r("front"), figure: r("figure"), picture: r("picture"), frame: r("frame") };
                });
                const first = await at();
                const inter = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
                const top = await page.evaluate(() => {
                    const hit = (runId) => {
                        const a = document.getElementById(runId).getBoundingClientRect();
                        const f = document.getElementById("figure").getBoundingClientRect();
                        const x = (Math.max(a.left, f.left) + Math.min(a.right, f.right)) / 2;
                        const y = (Math.max(a.top, f.top) + Math.min(a.bottom, f.bottom)) / 2;
                        const el = document.elementFromPoint(x, y);
                        return el ? (el.closest("#figure") ? "figure" : el.closest("[data-depth]")?.id ?? el.tagName) : null;
                    };
                    const anim = (id) => document.getElementById(id).getAnimations().map((a) => ({ props: [...new Set(a.effect.getKeyframes().flatMap((k) => Object.keys(k).filter((p) => !["offset", "easing", "composite", "computedOffset"].includes(p))))], timeline: a.timeline?.constructor?.name ?? null }));
                    return { behindTop: hit("behind"), frontTop: hit("front"), figureAnims: anim("figure"), pictureAnims: anim("picture"), textAnims: anim("behind").length + anim("front").length, supports: CSS.supports("animation-timeline", "view()") };
                });
                await page.mouse.wheel(0, 300);
                await page.waitForTimeout(300);
                const second = await at();
                const moved = (a, b, k) => a[k].y - b[k].y;
                // The caption scene: brought to the middle of the viewport, then 300 on.
                await page.evaluate(() => document.getElementById("frame").scrollIntoView({ block: "center" }));
                await page.waitForTimeout(300);
                const third = await at();
                await page.mouse.wheel(0, 300);
                await page.waitForTimeout(300);
                const fourth = await at();
                return {
                    overlap: { behind: Math.round(inter(first.behind, first.figure)), front: Math.round(inter(first.front, first.figure)) },
                    top,
                    title300: { text: moved(first, second, "behind"), figure: moved(first, second, "figure") },
                    caption300: { frame: moved(third, fourth, "frame"), picture: moved(third, fourth, "picture"), pictureH: third.picture.h, frameH: third.frame.h },
                };
            });
        }
        await cell(browser, "constellation", { theme }, async (page) => {
            await page.waitForTimeout(800);
            return page.evaluate(async () => {
                const c = window.__constellation;
                const canvas = document.querySelector(".constellation-canvas");
                const ink = () => { const d = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data; let s = 0; for (let i = 3; i < d.length; i += 16) s += d[i]; return s; };
                const snap = () => canvas.toDataURL();
                const frame = () => new Promise((r) => requestAnimationFrame(r));
                const wait = (ms) => new Promise((r) => setTimeout(r, ms));
                const out = { hasPause: c.hasPause(), nodes0: c.nodes() };
                if (out.hasPause) {
                    c.pause(); await wait(100);
                    const a = snap(); await wait(400); const b = snap();
                    out.heldStill = a === b;
                    c.resume(); await wait(400);
                    out.runsAfterResume = snap() !== b;
                }
                const start = ink();
                c.setCount(40);
                const trace = [];
                const t0 = performance.now();
                while (performance.now() - t0 < 1500) { await frame(); trace.push(ink()); }
                const steps = trace.map((v, i) => Math.abs(v - (i ? trace[i - 1] : start)));
                out.nodes1 = c.nodes();
                out.fade = { start, min: Math.min(...trace), maxStep: Math.max(...steps), end: trace.at(-1), frames: trace.length };
                return out;
            });
        });
    }
    await cell(browser, "constellation", { theme: "light", reduced: true }, async (page) => {
        await page.waitForTimeout(600);
        return page.evaluate(async () => {
            const c = window.__constellation;
            c.setCount(40);
            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            return { nodes1: c.nodes() };
        });
    });
    await cell(browser, "scroller", { theme: "light" }, async (page) => {
        await page.waitForTimeout(200);
        return page.evaluate(async () => {
            const s = document.getElementById("scroller");
            const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
            s.scrollTop = (s.scrollHeight - s.clientHeight) / 2;
            await frame();
            const half = Number(document.getElementById("progress").dataset.progress);
            s.scrollTop = s.scrollHeight;
            await frame();
            return { extent: s.scrollHeight - s.clientHeight, half, end: Number(document.getElementById("progress").dataset.progress) };
        });
    });
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(results, null, 1));
console.log("wrote", out);
