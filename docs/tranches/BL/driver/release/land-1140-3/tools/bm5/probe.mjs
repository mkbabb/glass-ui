// BM-5 witness probe. One browser per run, a new context per cell, both closed in a
// finally; the static server stops on exit. Run through the guard:
//   guarded -- node probe.mjs chromium --cells a,b --out results/chromium.json
//   guarded --exclusive webkit -- node probe.mjs webkit --cells a,b --out results/webkit.json
// Each cell runs on the base (v11.3.0) and on the cure, light and dark, at 1440 with a
// mouse and at 390 with touch on (a cell that needs a finger says so; the rest use the
// mouse and the keyboard there too), and under Reduce Motion where its row moves.
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { extname, join, dirname } from "node:path";
import { chromium, webkit } from "playwright";

const here = new URL(".", import.meta.url).pathname;
const trees = join(here, "../../trees");
const args = process.argv.slice(2);
const engineName = args[0];
const flag = (name, dflt) => {
    const i = args.indexOf(`--${name}`);
    return i >= 0 ? args[i + 1] : dflt;
};
const onlyCells = flag("cells", "").split(",").filter(Boolean);
const states = flag("states", "base,cure").split(",");
const out = flag("out", `results/${engineName}.json`);
const themes = flag("themes", "light,dark").split(",");

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2" };

function serve() {
    const server = createServer(async (req, res) => {
        const url = new URL(req.url, "http://x");
        const [, state, ...rest] = url.pathname.split("/");
        try {
            const body = await readFile(join(trees, `harness-${state}`, rest.join("/") || "harness.html"));
            res.writeHead(200, { "content-type": TYPES[extname(url.pathname)] ?? "application/octet-stream" });
            res.end(body);
        } catch {
            res.writeHead(404);
            res.end();
        }
    });
    return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const engine = engineName === "webkit" ? webkit : chromium;
const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: engineName !== "webkit" ? true : undefined };

// ── in-page helpers ─────────────────────────────────────────────────────────────
const sampleFrames = (page, ms, expr) =>
    page.evaluate(
        ({ ms, expr }) =>
            new Promise((ok) => {
                const read = new Function(`return (${expr})`);
                const out = [];
                const t0 = performance.now();
                const step = (now) => {
                    out.push({ t: Math.round(now - t0), v: read() });
                    if (now - t0 < ms) requestAnimationFrame(step);
                    else ok(out);
                };
                requestAnimationFrame(step);
            }),
        { ms, expr },
    );

// A pixel of the viewport, read from a screenshot decoded in the page.
async function pixels(page, points) {
    const png = (await page.screenshot({ type: "png" })).toString("base64");
    return page.evaluate(
        ({ png, points }) =>
            new Promise((ok) => {
                const img = new Image();
                img.onload = () => {
                    const c = document.createElement("canvas");
                    c.width = img.width;
                    c.height = img.height;
                    const g = c.getContext("2d");
                    g.drawImage(img, 0, 0);
                    ok(points.map(([x, y]) => [...g.getImageData(Math.round(x), Math.round(y), 1, 1).data].slice(0, 3)));
                };
                img.src = `data:image/png;base64,${png}`;
            }),
        { png, points },
    );
}

const lum = ([r, g, b]) => {
    const f = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
    return +((x + 0.05) / (y + 0.05)).toFixed(2);
};
const dist = (a, b) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]));

const rect = (page, sel) =>
    page.evaluate((sel) => {
        const r = document.querySelector(sel)?.getBoundingClientRect();
        return r ? { x: r.x, y: r.y, w: r.width, h: r.height } : null;
    }, sel);

// ── cells ───────────────────────────────────────────────────────────────────────
// Each returns { pass, reading }. `pass` is the cure's expectation; on the base the
// expectation of a red is that pass is false.
const cells = {
    // A value written every frame from outside moves no layout box.
    async layout({ page, open, engineName }) {
        await open("play");
        let cdp = null;
        if (engineName === "chromium") {
            cdp = await page.context().newCDPSession(page);
            await cdp.send("Performance.enable");
        }
        const before = cdp ? (await cdp.send("Performance.getMetrics")).metrics.find((m) => m.name === "LayoutCount").value : null;
        await page.evaluate(() => window.__play(true));
        const lefts = await sampleFrames(page, 1000, "document.querySelector('.slider-thumb').offsetLeft + ',' + document.querySelector('.slider-range').offsetWidth");
        await page.evaluate(() => window.__play(false));
        const after = cdp ? (await cdp.send("Performance.getMetrics")).metrics.find((m) => m.name === "LayoutCount").value : null;
        const distinct = new Set(lefts.map((s) => s.v)).size;
        return {
            pass: distinct === 1 && (cdp ? after - before <= 2 : true),
            reading: { frames: lefts.length, distinctLayoutBoxes: distinct, layoutCount: cdp ? after - before : "n/a (WebKit)" },
        };
    },

    // A Page key step travels on the present spring rather than landing whole; under
    // Reduce Motion it still tweens, on the short clock, and lands within 150 ms.
    async travel({ page, open, reduced }) {
        await open("single", { v: 20 });
        await page.keyboard.press("Tab");
        const sampler = sampleFrames(page, 450, "Math.round(document.querySelector('.slider-thumb').getBoundingClientRect().x * 10) / 10");
        await page.waitForTimeout(30);
        await page.keyboard.press("PageUp");
        const s = await sampler;
        const xs = s.map((f) => f.v);
        const from = xs[0];
        const to = xs[xs.length - 1];
        const between = xs.filter((x) => x !== from && x !== to).length;
        const monotone = xs.every((x, i) => i === 0 || x >= xs[i - 1] - 0.05);
        const moved = s.find((f) => f.v !== from)?.t ?? 0;
        const landed = s.find((f) => f.v === to)?.t ?? 0;
        const ms = landed - moved;
        if (reduced) return { pass: between >= 2 && monotone && to > from && ms <= 170, reading: { from, to, framesBetween: between, monotone, ms } };
        return { pass: between >= 3 && monotone && to > from, reading: { from, to, framesBetween: between, monotone, ms } };
    },

    // A named slider in a form submits its value after a key step.
    async form({ page, open }) {
        await open("form", { v: 40 });
        await page.keyboard.press("Tab");
        await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(50);
        const v = await page.evaluate(() => {
            const fd = new FormData(document.getElementById("form"));
            return [...fd.entries()].map(([k, val]) => `${k}=${val}`);
        });
        return { pass: v.some((e) => /^level(\[0\])?=/.test(e) && !e.endsWith("=40")), reading: { entries: v } };
    },

    // The fill paints the accent at full strength.
    async fill({ page, open }) {
        await open("single", { v: 60 });
        const t = await rect(page, ".slider-track");
        const accent = await page.evaluate(() => {
            const probe = document.createElement("div");
            probe.style.color = "var(--accent-color)";
            document.body.append(probe);
            const c = document.createElement("canvas").getContext("2d");
            c.fillStyle = getComputedStyle(probe).color;
            c.fillRect(0, 0, 1, 1);
            probe.remove();
            return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3);
        });
        const [px] = await pixels(page, [[t.x + t.w * 0.3, t.y + t.h / 2]]);
        return { pass: dist(px, accent) <= 12, reading: { fill: px, accent, distance: dist(px, accent) } };
    },

    // The empty track reads at 3:1 on a light warm ground (the card) and on the page.
    async track({ page, open, theme }) {
        const out = {};
        for (const warm of [true, false]) {
            await open("single", { v: 10, ...(warm ? { warm: "" } : {}) });
            const t = await rect(page, ".slider-track");
            const [trackPx, ground] = await pixels(page, [
                [t.x + t.w * 0.8, t.y + t.h / 2],
                [t.x + t.w * 0.8, t.y - 14],
            ]);
            out[warm ? "card" : "page"] = { track: trackPx, ground, ratio: contrast(trackPx, ground) };
        }
        const ok = theme === "dark" ? true : out.card.ratio >= 3 && out.page.ratio >= 3;
        return { pass: ok, reading: out };
    },

    // A held slider shows its press in its fill's ink: the fill's colour steps while held.
    async press({ page, open }) {
        await open("single", { v: 60 });
        const t = await rect(page, ".slider-track");
        const at = [t.x + t.w * 0.3, t.y + t.h / 2];
        const thumb = await rect(page, ".slider-thumb");
        const [rest] = await pixels(page, [at]);
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.mouse.down();
        await page.waitForTimeout(450);
        const [held] = await pixels(page, [at]);
        await page.mouse.up();
        return { pass: dist(rest, held) >= 12, reading: { rest, held, step: dist(rest, held) } };
    },

    // The press shows in the fill's ink over frames, never in one: the plate's colour is
    // read on every frame of a press. Under Reduce Motion it still fades, on the short clock.
    async pressfade({ page, open, reduced }) {
        await open("single", { v: 60 });
        const thumb = await rect(page, ".slider-thumb");
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        const expr = "getComputedStyle(document.querySelector('.slider-range'), '::before').backgroundColor";
        const sampler = sampleFrames(page, 400, expr);
        await page.waitForTimeout(40);
        await page.mouse.down();
        const vs = (await sampler).map((f) => f.v);
        await page.mouse.up();
        const from = vs[0];
        const to = vs.at(-1);
        const between = new Set(vs.filter((v) => v !== from && v !== to)).size;
        return { pass: from !== to && between >= 2, reading: { from, to, framesBetween: between } };
    },

    // A single value draws no knob: at its end the fill's own colour shows.
    async thumbless({ page, open }) {
        await open("single", { v: 50 });
        const thumb = await rect(page, ".slider-thumb");
        const t = await rect(page, ".slider-track");
        const [centre, fill] = await pixels(page, [
            [thumb.x + thumb.w / 2, thumb.y + thumb.h / 2],
            [t.x + t.w * 0.2, t.y + t.h / 2],
        ]);
        const knobs = await page.evaluate(() => document.querySelectorAll(".slider-knob").length);
        return { pass: dist(centre, fill) <= 12, reading: { atThumb: centre, fill, distance: dist(centre, fill), knobNodes: knobs } };
    },

    // With `knob`, and on a range, the knob is drawn and reads on the fill.
    async knobs({ page, open }) {
        const out = {};
        for (const fx of ["knob", "range"]) {
            await open(fx, { v: 50 });
            const thumbs = await page.evaluate(() =>
                [...document.querySelectorAll(".slider-thumb")].map((el) => {
                    const r = el.getBoundingClientRect();
                    return [r.x + r.width / 2, r.y + r.height / 2];
                }),
            );
            const t = await rect(page, ".slider-track");
            const fillAt = fx === "range" ? [t.x + t.w * 0.45, t.y + t.h / 2] : [t.x + t.w * 0.2, t.y + t.h / 2];
            const px = await pixels(page, [...thumbs, fillAt]);
            const fill = px.pop();
            out[fx] = { knobs: px.length, minStep: Math.min(...px.map((p) => dist(p, fill))) };
        }
        return { pass: out.knob.minStep >= 40 && out.range.minStep >= 40 && out.range.knobs === 2, reading: out };
    },

    // The growth floats above the page: a slider in a clipping plate grows past the plate's
    // edge, its root box does not change, and a scroller round it gains no width.
    async float({ page, open, width }) {
        const out = {};
        for (const fx of ["plate", "edge"]) {
            await open(fx, { v: 50 });
            const root = await rect(page, ".glass-slider");
            const thumb = await rect(page, ".slider-thumb");
            const t = await rect(page, ".slider-track");
            const probeAt = [t.x + t.w * 0.75, t.y + t.h + 6];
            const [before] = await pixels(page, [probeAt]);
            // At 390 Chromium holds a finger (CDP); Playwright has no held touch in WebKit,
            // so WebKit holds the mouse there.
            const cdp = width === "390" && page.context().browser().browserType().name() === "chromium" ? await page.context().newCDPSession(page) : null;
            if (cdp) {
                const x = thumb.x + thumb.w / 2;
                const y = thumb.y + thumb.h / 2;
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
                await page.waitForTimeout(320);
                out[fx] = await page.evaluate(() => ({ sw: document.querySelector(".scroller")?.scrollWidth, cw: document.querySelector(".scroller")?.clientWidth }));
                const [grown] = await pixels(page, [probeAt]);
                const after = await rect(page, ".glass-slider");
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                Object.assign(out[fx], { input: "touch", before, grown, step: dist(before, grown), rootMoved: Math.abs(after.y - root.y) + Math.abs(after.h - root.h) });
            } else {
                await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
                await page.mouse.down();
                await page.waitForTimeout(320);
                out[fx] = await page.evaluate(() => ({ sw: document.querySelector(".scroller")?.scrollWidth, cw: document.querySelector(".scroller")?.clientWidth }));
                const [grown] = await pixels(page, [probeAt]);
                const after = await rect(page, ".glass-slider");
                await page.mouse.up();
                Object.assign(out[fx], { input: "mouse", before, grown, step: dist(before, grown), rootMoved: Math.abs(after.y - root.y) + Math.abs(after.h - root.h) });
            }
        }
        const pass =
            out.plate.step >= 8 && out.plate.rootMoved < 0.1 && out.edge.sw === out.edge.cw && out.edge.rootMoved < 0.1;
        return { pass, reading: out };
    },
    float_forms: true,

    // While in use the grown ground takes the press: up to g past the end steers the value.
    async drift({ page, open }) {
        const out = {};
        // Tab grows the ground to g (8 px); a press 6 px past the end takes the end value.
        await open("single", { v: 50 });
        await page.keyboard.press("Tab");
        await page.waitForTimeout(320);
        let t = await rect(page, ".slider-track");
        await page.mouse.click(t.x + t.w + 6, t.y + t.h / 2);
        await page.waitForTimeout(400);
        out.tabPress = await page.evaluate(() => document.querySelector(".slider-thumb").getAttribute("aria-valuenow"));
        // A resting mouse grows it by g/2 (4 px); a press 3 px past the end takes the end value.
        await open("single", { v: 50 });
        t = await rect(page, ".slider-track");
        await page.mouse.move(t.x + t.w - 20, t.y + t.h / 2);
        await page.waitForTimeout(420);
        await page.mouse.move(t.x + t.w + 3, t.y + t.h / 2, { steps: 4 });
        await page.waitForTimeout(60);
        await page.mouse.down();
        await page.mouse.up();
        await page.waitForTimeout(400);
        out.hoverPress = await page.evaluate(() => document.querySelector(".slider-thumb").getAttribute("aria-valuenow"));
        return { pass: out.tabPress === "100" && out.hoverPress === "100", reading: out };
    },

    // The ground grows and folds as a tween of its clip on 200 ms, both ways.
    async tween({ page, open }) {
        await open("single", { v: 50 });
        const thumb = await rect(page, ".slider-thumb");
        const expr = "(() => { const s = document.querySelector('.slider-shell'); if (!s) return 'none'; const c = getComputedStyle(s); return c.display === 'none' ? 'rest' : c.clipPath.match(/inset\\(([-\\d.]+)px/)?.[1] ?? c.clipPath; })()";
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        const growing = sampleFrames(page, 320, expr);
        await page.mouse.down();
        const grow = (await growing).map((f) => f.v);
        const folding = sampleFrames(page, 360, expr);
        await page.mouse.up();
        await page.mouse.move(5, 5);
        const fold = (await folding).map((f) => f.v);
        const nums = (xs) => xs.map(Number).filter((x) => !Number.isNaN(x));
        const g = nums(grow);
        const f = nums(fold);
        const between = (xs) => new Set(xs.filter((x) => x > 0.05 && x < 7.95)).size;
        const monoDown = g.every((x, i) => i === 0 || x <= g[i - 1] + 0.01);
        const monoUp = f.every((x, i) => i === 0 || x >= f[i - 1] - 0.01);
        return {
            pass: between(g) >= 4 && between(f) >= 4 && monoDown && monoUp && g.at(-1) < 0.05,
            reading: { growFrames: grow.length, growBetween: between(g), foldBetween: between(f), monoDown, monoUp, growEnd: g.at(-1), foldEnd: fold.at(-1) },
        };
    },

    // Under Reduce Motion the ground fades in place at g: its clip never moves and the
    // band's paint never changes.
    async reduced({ page, open }) {
        await open("single", { v: 20 });
        const t = await rect(page, ".slider-track");
        const thumb = await rect(page, ".slider-thumb");
        const expr = `(() => { const s = document.querySelector('.slider-shell'); const c = s && getComputedStyle(s); return c && c.display !== 'none' ? (Math.round(+c.opacity * 100) / 100) + '|' + c.clipPath.slice(0, 18) : 'rest'; })()`;
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        const sampler = sampleFrames(page, 300, expr);
        const [page0] = await pixels(page, [[t.x + t.w * 0.8, t.y + t.h + 5]]);
        await page.mouse.down();
        const s = (await sampler).map((f) => f.v);
        const [band, ring] = await pixels(page, [[t.x + t.w * 0.8, t.y + t.h / 2], [t.x + t.w * 0.8, t.y + t.h + 5]]);
        await page.mouse.up();
        const shown = s.filter((v) => v !== "rest");
        const clips = new Set(shown.map((v) => v.split("|")[1]));
        const opac = shown.map((v) => Number(v.split("|")[0]));
        const fades = new Set(opac.filter((o) => o > 0.02 && o < 0.98)).size;
        const [bandRest] = await pixels(page, [[t.x + t.w * 0.8, t.y + t.h / 2]]);
        return {
            pass:
                shown.length > 0 && clips.size === 1 && [...clips][0].startsWith("path(") && fades >= 2 && opac.at(-1) > 0.98 &&
                dist(band, bandRest) <= 3 && dist(ring, bandRest) <= 10 && dist(ring, page0) >= 8,
            reading: { clips: [...clips], fadeFrames: fades, endOpacity: opac.at(-1), bandHeld: band, bandRest, ringHeld: ring, page: page0 },
        };
    },
    reduced_only: true,

    // The focus ring is the track's outline at g: it stands there while Tab arrives and
    // leaves, so it never moves.
    async ring({ page, open }) {
        await open("single", { v: 50 });
        await page.keyboard.press("Tab");
        await page.waitForTimeout(320);
        const on = await page.evaluate(() => {
            const c = getComputedStyle(document.querySelector(".slider-track"));
            return { offset: c.outlineOffset, color: c.outlineColor, width: c.outlineWidth };
        });
        const sampler = sampleFrames(page, 260, "getComputedStyle(document.querySelector('.slider-track')).outlineOffset");
        await page.evaluate(() => document.activeElement.blur());
        const offs = new Set((await sampler).map((f) => f.v));
        return { pass: on.offset === "8px" && offs.size === 1 && [...offs][0] === "8px", reading: { on, offsetsWhileLeaving: [...offs] } };
    },

    // At 390 with touch: a vertical swipe begun on a slider scrolls the page and leaves the
    // value unchanged, while the ground grows on the press.
    async swipe({ page, open }) {
        const cdp = page.context().browser().browserType().name() === "chromium" ? await page.context().newCDPSession(page) : null;
        if (!cdp) return { pass: null, reading: "a held touch needs CDP in Playwright; WebKit reads the tap below" };
        await open("scroll", { v: 50 });
        const thumb = await rect(page, ".slider-thumb");
        const t = await rect(page, ".slider-track");
        const x = t.x + t.w * 0.7;
        const y = thumb.y + thumb.h / 2;
        await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
        await page.waitForTimeout(280);
        const [grown] = await pixels(page, [[t.x + t.w * 0.75, t.y + t.h + 5]]);
        for (let i = 1; i <= 8; i++) {
            await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x, y: y - i * 8 }] });
            await page.waitForTimeout(16);
        }
        await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
        await page.waitForTimeout(400);
        const r = await page.evaluate(() => ({ scrollY: Math.round(scrollY), value: document.querySelector(".slider-thumb").getAttribute("aria-valuenow") }));
        await page.evaluate(() => scrollTo(0, 0));
        await page.waitForTimeout(100);
        const [rest] = await pixels(page, [[t.x + t.w * 0.75, t.y + t.h + 5]]);
        return { pass: r.scrollY > 20 && r.value === "50" && dist(grown, rest) >= 8, reading: { ...r, grownBelow: grown, restBelow: rest } };
    },
    swipe_phone: true,

    // A tap sets the value once at its release (the touch intent, kept).
    async tap({ page, open }) {
        await open("single", { v: 50 });
        const t = await rect(page, ".slider-track");
        await page.touchscreen.tap(t.x + t.w * 0.8, t.y + t.h / 2);
        await page.waitForTimeout(500);
        const r = await page.evaluate(() => ({ value: document.querySelector(".slider-thumb").getAttribute("aria-valuenow"), commits: window.__commits }));
        const root = await rect(page, ".glass-slider");
        return { pass: Number(r.value) > 70 && r.commits === 1 && root.h >= 44, reading: { ...r, rootShortAxis: root.h } };
    },
    tap_phone: true,

    // The value said while held: it enters from 0.9 with its fade, rides the thumb, and
    // leaves by fading at scale 1.
    async readout({ page, open, reduced }) {
        await open("text", { v: 50 });
        const thumb = await rect(page, ".slider-thumb");
        const expr = `(() => { const r = document.querySelector('.slider-readout'); if (!r) return 'none'; const c = getComputedStyle(r); if (c.display === 'none') return 'rest'; const b = r.getBoundingClientRect(); return [Math.round(+c.opacity * 100) / 100, c.scale === 'none' ? 1 : +c.scale, Math.round((b.x + b.width / 2) * 10) / 10, r.textContent].join('|'); })()`;
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.waitForTimeout(30);
        const entering = sampleFrames(page, 300, expr);
        await page.mouse.down();
        const enter = (await entering).map((f) => f.v).filter((v) => v !== "rest" && v !== "none");
        const leaving = sampleFrames(page, 300, expr);
        await page.mouse.up();
        await page.mouse.move(5, 5);
        const leave = (await leaving).map((f) => f.v).filter((v) => v !== "rest" && v !== "none");
        const parse = (v) => {
            const [o, sc, x, text] = v.split("|");
            return { o: +o, s: +sc, x: +x, text };
        };
        const e = enter.map(parse);
        const l = leave.map(parse);
        const shown = e.filter((f) => f.o > 0.98);
        const entryScales = new Set(e.filter((f) => f.o > 0.02 && f.o < 0.98).map((f) => f.s));
        const leaveScaleOne = l.filter((f) => f.o > 0.02).every((f) => f.s === 1);
        const centre = thumb.x + thumb.w / 2;
        const ok =
            shown.length > 0 &&
            Math.abs(shown.at(-1).x - centre) <= 1 &&
            shown.at(-1).text === "50%" &&
            leaveScaleOne &&
            l.some((f) => f.o > 0.02 && f.o < 0.98) &&
            (reduced ? [...entryScales].every((s) => s === 1) : [...entryScales].some((s) => s < 1));
        return {
            pass: ok,
            reading: {
                text: shown.at(-1)?.text,
                offCentre: shown.length ? Math.round((shown.at(-1).x - centre) * 10) / 10 : null,
                entryScales: [...entryScales].slice(0, 6),
                leaveFadeFrames: l.filter((f) => f.o > 0.02 && f.o < 0.98).length,
                leaveScaleOne,
            },
        };
    },

    // A site's colour ground grows in that colour; an image ground stays on the band and
    // its ring is clear.
    async ground({ page, open }) {
        const out = {};
        for (const fx of ["gold", "spectrum"]) {
            await open(fx, { v: 30 });
            const t = await rect(page, ".slider-track");
            const thumb = await rect(page, ".slider-thumb");
            const ringAt = [t.x + t.w * 0.75, t.y + t.h + 5];
            const bandAt = [t.x + t.w * 0.75, t.y + t.h / 2];
            const [pageBefore, bandRest] = await pixels(page, [ringAt, bandAt]);
            await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
            await page.mouse.down();
            await page.waitForTimeout(320);
            const [ring, bandHeld] = await pixels(page, [ringAt, bandAt]);
            await page.mouse.up();
            out[fx] = { ring, pageBefore, bandRest, bandHeld, ringIsGround: dist(ring, bandRest), ringIsPage: dist(ring, pageBefore) };
        }
        return {
            pass: out.gold.ringIsGround <= 10 && out.gold.ringIsPage >= 10 && out.spectrum.ringIsPage <= 4 && dist(out.spectrum.bandRest, out.spectrum.bandHeld) <= 4,
            reading: out,
        };
    },

    // The spectrum keeps its ring as the mark of its value at 0, 50 and 100, at rest and held.
    async spectrum({ page, open }) {
        const out = {};
        for (const v of [0, 50, 100]) {
            await open("spectrum", { v });
            const thumb = await rect(page, ".slider-thumb");
            const read = () =>
                page.evaluate(() => {
                    const el = document.querySelector(".slider-thumb");
                    const c = getComputedStyle(el);
                    const t = document.querySelector(".slider-track").getBoundingClientRect();
                    const r = el.getBoundingClientRect();
                    return { border: c.borderTopWidth, color: c.borderTopColor, inside: r.left >= t.left - 0.5 && r.right <= t.right + 0.5 };
                });
            const rest = await read();
            await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
            await page.mouse.down();
            await page.waitForTimeout(300);
            const held = await read();
            await page.mouse.up();
            out[v] = { rest, held };
        }
        const ok = Object.values(out).every((c) => [c.rest, c.held].every((s) => s.border === "2px" && !/rgba\(0, 0, 0, 0\)|transparent/.test(s.color) && s.inside));
        return { pass: ok, reading: out };
    },

    // A mouse that rests, then moves onto the hover-grown band outside the root and on
    // past it: the ground folds once, with no second grow.
    async fold({ page, open }) {
        await open("single", { v: 50 });
        const t = await rect(page, ".slider-track");
        const root = await rect(page, ".glass-slider");
        const expr = "(() => { const s = document.querySelector('.slider-shell'); if (!s) return 'none'; const c = getComputedStyle(s); return c.display === 'none' ? 'rest' : c.clipPath.match(/inset\\(([-\\d.]+)px/)?.[1]; })()";
        await page.mouse.move(t.x + t.w / 2, t.y + t.h / 2);
        await page.waitForTimeout(400);
        await page.mouse.move(t.x + t.w / 2, root.y + root.h + 2, { steps: 3 });
        await page.waitForTimeout(120);
        const onRing = await page.evaluate(expr);
        const sampler = sampleFrames(page, 360, expr);
        await page.mouse.move(t.x + t.w / 2, root.y + root.h + 40, { steps: 3 });
        const s = (await sampler).map((f) => f.v);
        const nums = s.map(Number).filter((x) => !Number.isNaN(x));
        const once = nums.every((x, i) => i === 0 || x >= nums[i - 1] - 0.01);
        return { pass: Number(onRing) <= 4.05 && once && s.at(-1) === "rest", reading: { openOnRing: onRing, foldFrames: nums.length, foldsOnce: once, end: s.at(-1) } };
    },

    // When use ends the grown ground takes no pointer: once the mouse has left, a press on
    // a neighbour 4 px below, made while the ground folds, reaches the neighbour. (While in
    // use the grown ground takes the press; that is the drift cell.)
    async neighbour({ page, open }) {
        await open("neighbour", { v: 50 });
        const thumb = await rect(page, ".slider-thumb");
        const below = await rect(page, "#below");
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.mouse.down();
        await page.waitForTimeout(300);
        await page.mouse.up();
        await page.mouse.move(below.x + 40, below.y + 200);
        const folding = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
        await page.mouse.move(below.x + 40, below.y + 2);
        await page.mouse.down();
        await page.mouse.up();
        await page.waitForTimeout(50);
        const clicked = await page.evaluate(() => window.__clicked.join(","));
        const value = await page.evaluate(() => document.querySelector(".slider-thumb").getAttribute("aria-valuenow"));
        return { pass: clicked === "below" && value === "50", reading: { clicked, value, pressedWhileFolding: folding, gap: Math.round(below.y - (thumb.y + thumb.h)) } };
    },

    // With `loupe` set, a held scrubber mounts no lens and no veil in the page's body, and
    // the expanded view is its held view (W-B.18's removals).
    async lens({ page, open }) {
        await open("lens", { v: 50 });
        const thumb = await rect(page, ".slider-thumb");
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.mouse.down();
        await page.waitForTimeout(300);
        const mounted = await page.evaluate(() =>
            [...document.body.children].filter((el) => el.matches(".glass-loupe, .glass-focus-veil")).map((el) => el.className.split(" ")[0]),
        );
        const grown = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
        await page.mouse.up();
        return { pass: mounted.length === 0 && grown, reading: { mounted, grown } };
    },

    // The legs a press starts, read from the animations list.
    async counts({ page, open }) {
        const out = {};
        for (const fx of ["single", "knob", "text", "knobtext"]) {
            await open(fx, { v: 50 });
            const thumb = await rect(page, ".slider-thumb");
            await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
            await page.waitForTimeout(40);
            const before = await page.evaluate(() => document.getAnimations().length);
            await page.mouse.down();
            await page.waitForTimeout(60);
            out[fx] = await page.evaluate(() =>
                document.getAnimations().map((a) => {
                    const el = a.effect?.target;
                    const pseudo = a.effect?.pseudoElement ?? "";
                    return `${el?.className?.toString().split(" ")[0] ?? "?"}${pseudo}:${a.transitionProperty ?? a.animationName}`;
                }),
            );
            out[fx + "_before"] = before;
            await page.mouse.up();
        }
        return { pass: true, reading: out };
    },

    // A range rings the end the keys move (11.2.1's end ring, kept): with Tab on the first
    // end, then on the second, the ring's place on each end (read from the focused end's
    // own outline: half the box, the offset, half the width, at 45 degrees up and back)
    // shows the ring when that end has focus and not when the other has.
    async endring({ page, open }) {
        await open("range");
        const read = () =>
            page.evaluate(() => {
                const thumbs = [...document.querySelectorAll(".slider-thumb")];
                const focused = document.activeElement;
                const c = getComputedStyle(focused);
                const r0 = focused.getBoundingClientRect();
                const r = r0.width / 2 + parseFloat(c.outlineOffset) + parseFloat(c.outlineWidth) / 2;
                return {
                    focus: thumbs.indexOf(focused),
                    r,
                    points: thumbs.map((t) => {
                        const b = t.getBoundingClientRect();
                        const k = r * Math.SQRT1_2;
                        return [b.x + b.width / 2 - k, b.y + b.height / 2 - k];
                    }),
                };
            });
        await page.keyboard.press("Tab");
        await page.waitForTimeout(360);
        const a = await read();
        const pa = await pixels(page, a.points);
        await page.keyboard.press("Tab");
        await page.waitForTimeout(360);
        const b = await read();
        const pb = await pixels(page, b.points);
        const steps = [dist(pa[0], pb[0]), dist(pa[1], pb[1])];
        return {
            pass: a.focus === 0 && b.focus === 1 && steps[0] >= 40 && steps[1] >= 40,
            reading: { focus: [a.focus, b.focus], ringRadius: [a.r, b.r], firstFocused: pa, secondFocused: pb, stepAtEachEnd: steps },
        };
    },

    // LabeledSlider passes the Slider's defaults on: the expanded view is on, and a held
    // labeled slider floats.
    async labeled({ page, open }) {
        await open("labeled", { v: 40 });
        const thumb = await rect(page, ".slider-thumb");
        const expand = await page.evaluate(() => document.querySelector(".glass-slider")?.getAttribute("data-expand"));
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.mouse.down();
        await page.waitForTimeout(320);
        const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
        await page.mouse.up();
        return { pass: expand != null && floating, reading: { dataExpand: expand ?? null, floatsWhileHeld: floating } };
    },

    // The slider stays on its slot while in use, whatever moves the page: the track's place
    // against the root's (the body's, while it floats) holds when a step grows the block
    // above it, and on every frame while a wrapper slides up 40 px under a resting mouse.
    async follow({ page, open }) {
        const off = () =>
            page.evaluate(() => {
                const t = document.querySelector(".slider-track").getBoundingClientRect();
                const r = document.querySelector(".glass-slider").getBoundingClientRect();
                return { dx: Math.round((t.x - r.x) * 10) / 10, dy: Math.round((t.y - r.y) * 10) / 10, y: r.y };
            });
        const out = {};
        await open("shift", { v: 50 });
        const s0 = await off();
        await page.keyboard.press("Tab");
        await page.waitForTimeout(360);
        await page.keyboard.press("PageUp");
        await page.waitForTimeout(500);
        const s1 = await off();
        const floated = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
        out.shift = { rootMoved: Math.round((s1.y - s0.y) * 10) / 10, drift: [s1.dx - s0.dx, s1.dy - s0.dy], floating: floated };
        await open("mover", { v: 50 });
        const m0 = await off();
        const thumb = await rect(page, ".slider-thumb");
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.waitForTimeout(400);
        const expr = "(() => { const t = document.querySelector('.slider-track').getBoundingClientRect(); const r = document.querySelector('.glass-slider').getBoundingClientRect(); return [t.x - r.x, t.y - r.y, r.y].join(','); })()";
        const sampler = sampleFrames(page, 800, expr);
        await page.evaluate(() => window.__move());
        const frames = (await sampler).map((f) => f.v.split(",").map(Number));
        const worst = Math.max(...frames.map(([dx, dy]) => Math.hypot(dx - m0.dx, dy - m0.dy)));
        const last = frames.at(-1);
        out.mover = {
            rootMoved: Math.round((last[2] - m0.y) * 10) / 10,
            worstFrameDrift: Math.round(worst * 10) / 10,
            endDrift: Math.round(Math.hypot(last[0] - m0.dx, last[1] - m0.dy) * 10) / 10,
            frames: frames.length,
        };
        const pass =
            Math.abs(out.shift.rootMoved) >= 5 &&
            Math.hypot(...out.shift.drift) <= 0.5 &&
            Math.abs(out.mover.rootMoved) >= 30 &&
            out.mover.worstFrameDrift <= 3 &&
            out.mover.endDrift <= 0.5;
        return { pass, reading: out };
    },

    // Floating and landing change nothing on their own frame: inside a dimmed group, a
    // grey-filtered group with a coloured fill and a masked group, the fill's pixel is the
    // same at rest, under a resting mouse and after it leaves; while a group fades, the
    // slider's opacity is the group's on every frame.
    async composite({ page, open }) {
        const out = {};
        for (const fx of ["dim", "gray", "masked"]) {
            await open(fx, { v: 60 });
            const t = await rect(page, ".slider-track");
            const thumb = await rect(page, ".slider-thumb");
            // The fill for the dimmed and the filtered group; the masked group's empty track,
            // where its mask has faded.
            const at = [t.x + t.w * (fx === "masked" ? 0.85 : 0.25), t.y + t.h / 2];
            const [rest] = await pixels(page, [at]);
            await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
            await page.waitForTimeout(420);
            const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            const [hover] = await pixels(page, [at]);
            await page.mouse.move(5, 5);
            await page.waitForTimeout(520);
            const [after] = await pixels(page, [at]);
            out[fx] = { rest, hover, after, floating, step: Math.max(dist(rest, hover), dist(rest, after)) };
        }
        await open("fade", { v: 60 });
        await page.keyboard.press("Tab");
        await page.waitForTimeout(360);
        const expr = "(() => { const b = document.querySelector('.slider-body'); const g = getComputedStyle(document.getElementById('group')).opacity; const own = b && b.matches(':popover-open') ? getComputedStyle(b).opacity : g; return [g, own].join(','); })()";
        const sampler = sampleFrames(page, 520, expr);
        await page.evaluate(() => window.__fade());
        const frames = (await sampler).map((f) => f.v.split(",").map(Number));
        const floatingFade = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
        out.fade = {
            floating: floatingFade,
            groupEnd: frames.at(-1)[0],
            worstGap: Math.round(Math.max(...frames.map(([g, own]) => Math.abs(g - own))) * 1000) / 1000,
        };
        const pass =
            ["dim", "gray", "masked"].every((fx) => out[fx].step <= 12) && out.fade.groupEnd < 0.35 && out.fade.worstGap <= 0.05;
        return { pass, reading: out };
    },

    // Round 3. Inside glass's own scroll ports (FadingScroll, a default Configurator, the
    // card's scroll host) and atlas's Filters body, a held slider floats and grows as it
    // does anywhere; a slider in a port's feathered foot floats and keeps its feather.
    async masks({ page, open }) {
        const out = {};
        for (const fx of ["fading", "fadingover", "configurator", "cardscroll", "atlas"]) {
            await open(fx, { v: 50 });
            const r = {};
            const t = await rect(page, "#mid .slider-track");
            const thumb = await rect(page, "#mid .slider-thumb");
            const past = [t.x + t.w + 5, t.y + t.h / 2];
            const [rest] = await pixels(page, [past]);
            await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
            await page.mouse.down();
            await page.waitForTimeout(320);
            r.floating = await page.evaluate(() => document.querySelector("#mid .slider-body")?.matches(":popover-open") ?? false);
            r.held = await page.evaluate(() => document.querySelector("#mid")?.hasAttribute("data-held") ?? false);
            const [held] = await pixels(page, [past]);
            await page.mouse.up();
            r.grow = dist(rest, held);
            await page.mouse.move(5, 5);
            await page.waitForTimeout(500);
            if (await page.$("#foot")) {
                // The foot's band 8 px above the port's edge, inside the feather.
                await page.evaluate(() => {
                    const port = document.getElementById("port");
                    const band = document.querySelector("#foot .slider-track").getBoundingClientRect();
                    port.scrollTop += band.top + band.height / 2 - (port.getBoundingClientRect().bottom - 8);
                });
                await page.waitForTimeout(300);
                const ft = await rect(page, "#foot .slider-track");
                const fth = await rect(page, "#foot .slider-thumb");
                const at = [ft.x + ft.w * 0.25, ft.y + ft.h / 2];
                const [frest] = await pixels(page, [at]);
                await page.mouse.move(fth.x + fth.w / 2, fth.y + fth.h / 2);
                await page.waitForTimeout(420);
                const floating = await page.evaluate(() => document.querySelector("#foot .slider-body")?.matches(":popover-open") ?? false);
                const [fhover] = await pixels(page, [at]);
                r.foot = { floating, rest: frest, hover: fhover, step: dist(frest, fhover) };
            }
            out[fx] = r;
        }
        const pass = Object.values(out).every((r) => r.floating && r.grow >= 8 && (!r.foot || (r.foot.floating && r.foot.step <= 12)));
        return { pass, reading: out };
    },

    // A sticky bar over a slider in use keeps its own presses: a press on the bar over the
    // slider's box, and one over the grown margin past its end, reach the bar's button.
    async cover({ page, open }) {
        // A key, then the thumb's focus: WebKit's Tab passes over buttons by default.
        const tabTo = async () => {
            await page.keyboard.press("Shift");
            await page.evaluate(() => document.querySelector(".slider-thumb").focus());
            await page.waitForTimeout(320);
        };
        await open("cover", { v: 50 });
        await tabTo();
        const t0 = await rect(page, ".slider-track");
        await page.evaluate((dy) => scrollBy(0, dy), t0.y - 24);
        await page.waitForTimeout(300);
        const t = await rect(page, ".slider-track");
        const mid = [t.x + t.w / 2, t.y + t.h / 2];
        const past = [t.x + t.w + 5, t.y + t.h / 2];
        const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
        const hit = await page.evaluate(([x, y]) => {
            const e = document.elementFromPoint(x, y);
            return e?.id || String(e?.className || e?.tagName);
        }, mid);
        const [paint] = await pixels(page, [mid]);
        await page.mouse.click(...past);
        await tabTo();
        await page.mouse.click(...mid);
        await page.waitForTimeout(100);
        const r = await page.evaluate(() => ({ clicked: window.__clicked.join(","), value: document.querySelector(".slider-thumb").getAttribute("aria-valuenow") }));
        return { pass: hit === "barbtn" && r.clicked === "bar,bar" && r.value === "50", reading: { floating, hit, paintAtCentre: paint, ...r } };
    },

    // The floating band stays on its slot through a scroll, read from the composited frames
    // (Chromium's screencast): at 1440 a 1,400 px/s wheel scroll with the slider tabbed to,
    // idle and with a busy main thread; at 390 a touch swipe begun on the slider. The gap
    // from a 6 px mark in the page (its last row) to the band's centre is read on every
    // frame. WebKit has
    // no screencast in Playwright: it reads the same gap per animation frame, which shows
    // the page's thread only.
    async scroll({ page, open, width }) {
        await open("cast", { v: 50 });
        const t = await rect(page, ".slider-track");
        const col = Math.round(t.x + t.w * 0.9);
        const browserName = page.context().browser().browserType().name();
        if (browserName !== "chromium") {
            await page.keyboard.press("Shift");
            await page.evaluate(() => document.querySelector(".slider-thumb").focus());
            await page.waitForTimeout(320);
            const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            const expr = "(() => { const m = document.querySelector('.mark').getBoundingClientRect(); const b = document.querySelector('.slider-track').getBoundingClientRect(); return Math.round((b.top + b.height / 2 - m.top) * 10) / 10; })()";
            const sampler = sampleFrames(page, 900, expr);
            for (let i = 0; i < 12; i++) {
                await page.mouse.wheel(0, 60);
                await page.waitForTimeout(16);
            }
            const gaps = (await sampler).map((f) => f.v);
            const spread = Math.max(...gaps) - Math.min(...gaps);
            return { pass: spread <= 1, reading: { kind: "animation frames (the page's thread)", floating, spread, frames: gaps.length, scrollY: await page.evaluate(() => scrollY) } };
        }
        const cdp = await page.context().newCDPSession(page);
        const decoder = await page.context().newPage();
        const run = async (gesture, busy) => {
            await page.evaluate(() => scrollTo(0, 0));
            if (gesture.gestureSourceType === "mouse") {
                // A key, then the thumb's focus, so a second run does not Tab away from it.
                await page.keyboard.press("Shift");
                await page.evaluate(() => document.querySelector(".slider-thumb").focus());
                await page.waitForTimeout(320);
            }
            const floating = await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false);
            if (busy) await page.evaluate(() => (window.__busy = setInterval(() => { const t0 = performance.now(); while (performance.now() - t0 < 24); }, 32)));
            const frames = [];
            const onFrame = async (f) => {
                frames.push(f.data);
                try { await cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }); } catch {}
            };
            cdp.on("Page.screencastFrame", onFrame);
            await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
            await page.waitForTimeout(150);
            await cdp.send("Input.synthesizeScrollGesture", gesture);
            await page.waitForTimeout(400);
            await cdp.send("Page.stopScreencast");
            cdp.off("Page.screencastFrame", onFrame);
            if (busy) await page.evaluate(() => clearInterval(window.__busy));
            const gaps = [];
            for (const data of frames) {
                const g = await decoder.evaluate(({ png, col }) => new Promise((ok) => {
                    const img = new Image();
                    img.onload = () => {
                        const c = document.createElement("canvas");
                        c.width = img.width;
                        c.height = img.height;
                        const x = c.getContext("2d");
                        x.drawImage(img, 0, 0);
                        const d = x.getImageData(col, 0, 1, img.height).data;
                        let mark = -1, top = -1, bottom = -1;
                        for (let y = 0; y < img.height; y++) {
                            const [r, g, b] = [d[y * 4], d[y * 4 + 1], d[y * 4 + 2]];
                            if (g > 120 && r < 60 && b < 60) mark = y;
                            if (b > 150 && r < 80 && g < 80) { if (top < 0) top = y; bottom = y; }
                        }
                        ok(mark >= 0 && top >= 0 ? (top + bottom) / 2 - mark : null);
                    };
                    img.src = "data:image/png;base64," + png;
                }), { png: data, col });
                if (g !== null) gaps.push(g);
            }
            return { floating, frames: frames.length, read: gaps.length, min: Math.min(...gaps), max: Math.max(...gaps), spread: Math.max(...gaps) - Math.min(...gaps), gaps };
        };
        const out = {};
        try {
            if (width === "1440") {
                out.wheel = await run({ x: 700, y: 500, yDistance: -1400, speed: 1400, gestureSourceType: "mouse" }, false);
                out.busy = await run({ x: 700, y: 500, yDistance: -1400, speed: 1400, gestureSourceType: "mouse" }, true);
            } else {
                out.swipe = await run({ x: Math.round(t.x + t.w * 0.7), y: Math.round(t.y + t.h / 2), yDistance: -300, speed: 800, gestureSourceType: "touch" }, false);
            }
        } finally {
            await decoder.close();
        }
        const pass = Object.values(out).every((r) => r.read >= 5 && r.spread <= 2);
        return { pass, reading: out };
    },

    // Under Reduce Motion the ring is cut again when the slider's size changes in use: a
    // wrapper narrowed from 320 to 180 px under Tab draws its ring round the new size.
    async ringcut({ page, open }) {
        await open("narrow", { v: 50 });
        await page.keyboard.press("Tab");
        await page.waitForTimeout(320);
        await page.evaluate(() => window.__narrow());
        await page.waitForTimeout(320);
        const r = await page.evaluate(() => {
            const shell = document.querySelector(".slider-shell");
            const ring = shell?.style.getPropertyValue("--slider-ring") ?? "";
            const hs = [...ring.matchAll(/H([\d.]+)/g)].map((m) => Number(m[1]));
            return {
                floating: document.querySelector(".slider-body")?.matches(":popover-open") ?? false,
                shellW: shell?.offsetWidth ?? null,
                shellH: shell?.offsetHeight ?? null,
                ringRight: hs.length ? Math.max(...hs) : null,
            };
        });
        const t = await rect(page, ".slider-track");
        const [end, away] = await pixels(page, [[t.x + t.w + 4, t.y + t.h / 2], [t.x + t.w + 40, t.y + t.h / 2]]);
        const fits = r.ringRight !== null && Math.abs(r.ringRight + r.shellH / 2 - r.shellW) <= 1;
        return { pass: r.floating && fits && dist(end, away) >= 8, reading: { ...r, endPixel: end, pagePixel: away } };
    },

    // A root padded along its track floats in place: the track's box is the same on every
    // frame of a float and a landing.
    async padded({ page, open }) {
        await open("padded", { v: 50 });
        const t0 = await rect(page, ".slider-track");
        const thumb = await rect(page, ".slider-thumb");
        const expr = "(() => { const r = document.querySelector('.slider-track').getBoundingClientRect(); const open = document.querySelector('.slider-body')?.matches(':popover-open') ? 1 : 0; return [r.x, r.width, open].join(','); })()";
        const sampler = sampleFrames(page, 1000, expr);
        await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
        await page.waitForTimeout(450);
        await page.mouse.move(5, 5);
        const frames = (await sampler).map((f) => f.v.split(",").map(Number));
        const worst = Math.max(...frames.map(([x, w]) => Math.abs(x - t0.x) + Math.abs(w - t0.w)));
        const floated = frames.some(([, , o]) => o === 1);
        return { pass: floated && worst <= 0.5, reading: { floated, worstFrameMove: Math.round(worst * 10) / 10, rest: { x: t0.x, w: t0.w } } };
    },

    // Forced colours (Chromium's emulation): a slider in use inside a masked port draws its
    // ground as the system's field with its edge, and nothing else round it, so the clear
    // room a masked body takes is never drawn.
    async forced({ page, open }) {
        if (page.context().browser().browserType().name() !== "chromium") return { pass: null, reading: "Playwright emulates forced colours in Chromium only" };
        await page.emulateMedia({ forcedColors: "active" });
        const out = {};
        for (const fx of ["fading", "single"]) {
            await open(fx, { v: 50 });
            const sel = fx === "fading" ? "#mid" : ".glass-slider";
            const t = await rect(page, `${sel} .slider-track`);
            const thumb = await rect(page, `${sel} .slider-thumb`);
            const around = [[t.x - 30, t.y + t.h / 2], [t.x + t.w / 2, t.y - 30], [t.x + t.w / 2, t.y + t.h + 30]];
            const rest = await pixels(page, around);
            await page.mouse.move(thumb.x + thumb.w / 2, thumb.y + thumb.h / 2);
            await page.mouse.down();
            await page.waitForTimeout(320);
            const held = await pixels(page, around);
            const edge = await pixels(page, [[t.x + t.w + 7.5, t.y + t.h / 2]]);
            const state = await page.evaluate((sel) => ({
                floating: document.querySelector(`${sel} .slider-body`)?.matches(":popover-open") ?? false,
                masked: document.querySelector(`${sel} .slider-body`)?.hasAttribute("data-masked") ?? false,
            }), sel);
            await page.mouse.up();
            out[fx] = { ...state, step: Math.max(...rest.map((p, i) => dist(p, held[i]))), edge: edge[0], page: rest[0] };
        }
        const pass = Object.values(out).every((r) => r.floating && r.step <= 4) && out.fading.masked;
        return { pass, reading: out };
    },

    // The cost of a slider left in use on an idle page (Chromium's metrics over 2 s, the
    // slider tabbed to): the frame loop reads, and lays out and restyles nothing.
    async idle({ page, open }) {
        if (page.context().browser().browserType().name() !== "chromium") return { pass: null, reading: "Chromium's performance metrics only" };
        await open("single", { v: 50 });
        await page.keyboard.press("Tab");
        await page.waitForTimeout(500);
        const cdp = await page.context().newCDPSession(page);
        await cdp.send("Performance.enable");
        const read = async () => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map((m) => [m.name, m.value]));
        const a = await read();
        await page.waitForTimeout(2000);
        const b = await read();
        const r = {
            scriptMsPerSecond: Math.round(((b.ScriptDuration - a.ScriptDuration) * 1000) / 2 * 10) / 10,
            layouts: b.LayoutCount - a.LayoutCount,
            restyles: b.RecalcStyleCount - a.RecalcStyleCount,
            floating: await page.evaluate(() => document.querySelector(".slider-body")?.matches(":popover-open") ?? false),
        };
        return { pass: r.layouts === 0 && r.restyles === 0, reading: r };
    },
};

cells.counts.forms = [["1440", DESKTOP]];
// A resting mouse is a fine pointer's: at 390 the coarse root is 44 px tall and the hover
// ground lies inside it, so there is no grown band outside the root to move onto.
cells.fold.forms = [["1440", DESKTOP]];
cells.swipe.forms = [["390", PHONE]];
cells.tap.forms = [["390", PHONE]];
cells.reduced.reduced = "only";
cells.readout.reduced = true;
cells.travel.reduced = true;
cells.pressfade.reduced = true;
cells.pressfade.forms = [["1440", DESKTOP]];
for (const k of ["float_forms", "reduced_only", "swipe_phone", "tap_phone"]) delete cells[k];
cells.ringcut.reduced = "only";
cells.forced.forms = [["1440", DESKTOP]];
cells.idle.forms = [["1440", DESKTOP]];
// The round-3 cells also read the round-2 cure's page (`r2`), where the critic found them red.
// A state the run names beyond these (the landing's head, `land`) reads them too: round 1 of
// the landing ran `--states head`, which these five cells skipped.
for (const k of ["masks", "cover", "scroll", "ringcut", "padded"])
    cells[k].states = ["base", "r2", "cure", ...states.filter((st) => !["base", "r2", "cure"].includes(st))];

// ── run ─────────────────────────────────────────────────────────────────────────
const server = await serve();
const port = server.address().port;
// WEBKIT_EXE (the landing, round 2): a second WebKit build's Playwright.app, for a cell build
// 2311 cannot read.
const browser = await engine.launch({ headless: true, ...(process.env.WEBKIT_EXE && engine === webkit ? { executablePath: process.env.WEBKIT_EXE } : {}) });
const results = [];
try {
    for (const [name, cell] of Object.entries(cells)) {
        if (onlyCells.length && !onlyCells.includes(name)) continue;
        const forms = cell.forms ?? [["1440", DESKTOP], ["390", PHONE]];
        for (const [width, contextOptions] of forms) {
            for (const theme of themes) {
                for (const reduced of cell.reduced === "only" ? [true] : cell.reduced ? [false, true] : [false]) {
                    for (const state of (cell.states ?? states).filter((st) => flag("states", null) === null || states.includes(st))) {
                        const context = await browser.newContext({
                            ...contextOptions,
                            colorScheme: theme,
                            reducedMotion: reduced ? "reduce" : "no-preference",
                        });
                        const page = await context.newPage();
                        const errors = [];
                        page.on("pageerror", (e) => errors.push(String(e)));
                        const open = async (fx, extra = {}) => {
                            const q = new URLSearchParams({ fx, ...extra });
                            if (theme === "dark") q.set("dark", "");
                            await page.goto(`http://127.0.0.1:${port}/${state}/harness.html?${q}`);
                            await page.waitForSelector("body[data-ready]");
                            await page.waitForTimeout(150);
                        };
                        let row;
                        try {
                            const r = await cell({ page, open, engineName, theme, width, reduced, state });
                            row = { cell: name, engine: engineName, state, theme, width, reduced, ...r, errors };
                        } catch (e) {
                            row = { cell: name, engine: engineName, state, theme, width, reduced, pass: false, error: String(e).slice(0, 400), errors };
                        } finally {
                            await context.close();
                        }
                        results.push(row);
                        // Written as each row comes, so a run the guard stops keeps what it read.
                        await mkdir(dirname(join(here, out)), { recursive: true });
                        await writeFile(join(here, out), JSON.stringify(results, null, 2));
                        console.log(
                            `${row.pass ? "GREEN" : "RED  "} ${name} ${engineName} ${state} ${theme} ${width}${reduced ? " reduced" : ""} ${JSON.stringify(row.reading ?? row.error)}`,
                        );
                    }
                }
            }
        }
    }
} finally {
    await browser.close();
    server.close();
}
await mkdir(dirname(join(here, out)), { recursive: true });
await writeFile(join(here, out), JSON.stringify(results, null, 2));
