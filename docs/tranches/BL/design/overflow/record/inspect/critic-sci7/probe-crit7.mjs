// probe-crit7.mjs <engine> <out.json> <name>=<url> ...
// The eighth critic's probe, on Crit7.vue (/crit7.html). For each cell size and build:
//   - paint past the layer's edge (g-paint-static, -comp, -anim, g-chip-room): the band's or
//     Chip's box, what a point 4 px past the layer's edge hits (and 4 px inside it), and the
//     pixels past the edge in a picture of the cell from the page's own headless render
//     (animations allowed, so the running Web Animation is in the picture);
//   - g-paint-flush: the running animation in a flush column, the range, and a script's
//     scrollLeft = 50 read back;
//   - g-focus: focus moved to the far button (Tab in Chromium, focus() in WebKit), how much
//     of it shows inside the wrapper and what a point on its centre hits;
//   - g-io: an IntersectionObserver on the box in the closed layer and on the box past the
//     open layer's edge;
//   - g-open: the closed layer opened and then closed by its trigger, the wrapper's height in
//     every frame, and in every frame whether a point on the body below the wrapper's edge hits
//     the body;
//   - g-sticky: its scroller at 150 px, the sticky row's top and what a point on it hits.
// One browser per run, a context per cell and build, each closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const { PNG } = require("pngjs");
const [engineName, out, ...specs] = process.argv.slice(2);
const builds = specs.map((s) => { const i = s.indexOf("="); return { name: s.slice(0, i), url: s.slice(i + 1) }; });
const engine = engineName === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = [
    { name: "390t", viewport: { width: 390, height: 844 }, touch: true },
    { name: "1440", viewport: { width: 1440, height: 900 }, touch: false },
];
const rec = { engine: engineName, rows: [] };
const row = (r) => { rec.rows.push(r); console.log(JSON.stringify(r)); };

const bring = (page, id, y = 120) => page.evaluate(([id, y]) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - y, behavior: "instant" });
}, [id, y]);

const frames = (page, n = 3) => page.evaluate((n) => new Promise((res) => { let k = 0; const f = () => (++k >= n ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);

async function paint(page, id, probeSel, kind) {
    await bring(page, id);
    if (kind === "anim") {
        await page.evaluate(([id, sel]) => {
            const el = document.querySelector(`[data-testid="${id}"] ${sel}`);
            el.animate([{ transform: "translateX(10px)" }, { transform: "translateX(10px)" }], { duration: 100000, iterations: Infinity });
        }, [id, probeSel]);
        await sleep(300);
    }
    await frames(page);
    const geo = await page.evaluate(([id, sel]) => {
        const r1 = (v) => Math.round(v * 10) / 10;
        const box = document.querySelector(`[data-testid="${id}"]`);
        const layer = box.querySelector(".configurator-layer").getBoundingClientRect();
        const wr = box.querySelector(".configurator-layer-region > div");
        const w = wr.getBoundingClientRect();
        const el = box.querySelector(sel);
        const b = el.getBoundingClientRect();
        const br = box.getBoundingClientRect();
        const y = b.top + b.height / 2;
        const name = (e) => (!e ? "none" : el === e || el.contains(e) ? "the part" : box === e ? "the column" : e.closest(".configurator-layer") ? "the layer" : e.tagName.toLowerCase());
        const cs = getComputedStyle(wr);
        return {
            wrap: `${cs.overflowX}/${cs.overflowY} min ${cs.minWidth}`,
            layerR: r1(layer.right - br.left), wrapR: r1(w.right - br.left),
            partL: r1(b.left - br.left), partR: r1(b.right - br.left), partW: r1(b.width),
            past4: name(document.elementFromPoint(layer.right + 4, y)),
            inside4: name(document.elementFromPoint(layer.right - 4, y)),
            cont: `${box.scrollWidth}/${box.clientWidth}`,
            yTop: r1(b.top - br.top), yBot: r1(b.bottom - br.top), lr: r1(layer.right - br.left),
        };
    }, [id, probeSel]);
    // Pixels in the strip from 1 to 6 px past the layer's edge, over the part's rows.
    const buf = await page.locator(`[data-testid="${id}"]`).screenshot({ animations: "allow" });
    const png = PNG.sync.read(buf);
    const bw = await page.evaluate((id) => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect().width, id);
    const sx = png.width / bw;
    const px = (x, y) => { const i = (png.width * y + x) << 2; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
    const Y0 = Math.max(0, Math.round((geo.yTop + 4) * sx)), Y1 = Math.min(png.height, Math.round((geo.yBot - 4) * sx));
    const X0 = Math.round((geo.lr + 1) * sx), X1 = Math.round((geo.lr + 6) * sx);
    let ink = 0, red = 0, total = 0;
    for (let y = Y0; y < Y1; y++) for (let x = X0; x < X1; x++) {
        const [r, g, b] = px(x, y);
        total++;
        if (765 - (r + g + b) > 40) ink++;
        if (r > 140 && g < 90 && b < 90) red++;
    }
    const { yTop, yBot, lr, ...rest } = geo;
    return { ...rest, inkPast: `${ink}/${total}`, redPast: red };
}

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const b of builds) {
            const touch = cell.touch && engineName === "chromium";
            const context = await browser.newContext({ viewport: cell.viewport, hasTouch: cell.touch, isMobile: touch, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
            try {
                const page = await context.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e)));
                await page.goto(b.url + "/crit7.html", { waitUntil: "load" });
                await page.evaluate(() => document.fonts.ready);
                await sleep(900);
                const base = { cell: cell.name, build: b.name };

                for (const [id, sel, kind] of [
                    ["g-paint-static", '[data-probe="band"]', "static"],
                    ["g-paint-comp", '[data-probe="band"]', "static"],
                    ["g-paint-anim", '[data-probe="band"]', "anim"],
                    ["g-chip-room", '[data-mode="selectable"]', "static"],
                ]) row({ ...base, case: id, ...(await paint(page, id, sel, kind)) });

                // The running animation, flush: the range, and a script's scrollLeft read back.
                await bring(page, "g-paint-flush");
                await page.evaluate(() => {
                    const el = document.querySelector('[data-testid="g-paint-flush"] [data-probe="band"]');
                    el.animate([{ transform: "translateX(10px)" }, { transform: "translateX(10px)" }], { duration: 100000, iterations: Infinity });
                });
                await sleep(300);
                row({ ...base, case: "g-paint-flush", ...(await page.evaluate(async () => {
                    const box = document.querySelector('[data-testid="g-paint-flush"]');
                    const cont = `${box.scrollWidth}/${box.clientWidth}`;
                    box.scrollLeft = 50;
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    const after = box.scrollLeft;
                    box.scrollLeft = 0;
                    return { cont, scrollLeftAfter50: after };
                })) });

                // Focus past the edge.
                await bring(page, "g-focus");
                await page.evaluate(() => document.querySelector('[data-testid="g-focus"] [data-probe="near"]').focus());
                if (engineName === "chromium") await page.keyboard.press("Tab");
                const tabbed = await page.evaluate(() => document.activeElement?.dataset?.probe ?? document.activeElement?.tagName);
                if (engineName !== "chromium" || tabbed !== "far") await page.evaluate(() => document.querySelector('[data-testid="g-focus"] [data-probe="far"]').focus());
                await sleep(400);
                row({ ...base, case: "g-focus", tabbed, ...(await page.evaluate(() => {
                    const r1 = (v) => Math.round(v * 10) / 10;
                    const box = document.querySelector('[data-testid="g-focus"]');
                    const wr = box.querySelector(".configurator-layer-region > div");
                    const w = wr.getBoundingClientRect();
                    const far = box.querySelector('[data-probe="far"]');
                    const f = far.getBoundingClientRect();
                    const body = box.querySelector(".configurator-layer-body").getBoundingClientRect();
                    const layer = box.querySelector(".configurator-layer").getBoundingClientRect();
                    const shown = Math.max(0, Math.min(f.right, w.right, box.getBoundingClientRect().right) - Math.max(f.left, w.left));
                    const hit = document.elementFromPoint(f.left + f.width / 2, f.top + f.height / 2);
                    const cs = getComputedStyle(far);
                    return {
                        active: document.activeElement === far,
                        focusVisible: far.matches(":focus-visible"),
                        outline: `${cs.outlineStyle} ${cs.outlineWidth}`,
                        farW: r1(f.width), farShown: r1(shown),
                        hitFar: hit === far || far.contains(hit),
                        colScroll: box.scrollLeft, wrapScroll: wr.scrollLeft,
                        bodyOffset: r1(body.left - layer.left),
                    };
                })) });

                // IntersectionObserver.
                await bring(page, "g-io");
                row({ ...base, case: "g-io", ...(await page.evaluate(() => new Promise((res) => {
                    const box = document.querySelector('[data-testid="g-io"]');
                    const targets = { closed: box.querySelector('[data-probe="io-closed"]'), past: box.querySelector('[data-probe="io-past"]') };
                    const last = {};
                    const io = new IntersectionObserver((es) => { for (const e of es) last[e.target.dataset.probe] = e; }, { threshold: [0, 0.01, 0.5, 1] });
                    for (const t of Object.values(targets)) io.observe(t);
                    setTimeout(() => {
                        io.disconnect();
                        const r1 = (v) => Math.round(v * 100) / 100;
                        const f = (e) => (!e ? "no entry" : `${e.isIntersecting ? "intersecting" : "not"} ratio ${r1(e.intersectionRatio)} rect ${r1(e.intersectionRect.width)}x${r1(e.intersectionRect.height)}`);
                        res({ closed: f(last["io-closed"]), past: f(last["io-past"]) });
                    }, 600);
                }))) });

                // Open, then close, read every frame.
                await bring(page, "g-open");
                for (const step of ["open", "close"]) {
                    const sampler = page.evaluate(() => new Promise((res) => {
                        const box = document.querySelector('[data-testid="g-open"]');
                        const wr = box.querySelector(".configurator-layer-region > div");
                        const body = box.querySelector(".configurator-layer-body");
                        const hs = [];
                        let leaks = 0, leakFrames = 0;
                        const t0 = performance.now();
                        const f = () => {
                            const w = wr.getBoundingClientRect(), bd = body.getBoundingClientRect();
                            hs.push(Math.round(w.height * 10) / 10);
                            if (bd.bottom > w.bottom + 6) {
                                leakFrames++;
                                const e = document.elementFromPoint(bd.left + 20, w.bottom + 4);
                                if (e && body.contains(e)) leaks++;
                            }
                            if (performance.now() - t0 < 1400) requestAnimationFrame(f);
                            else res({ hs, leaks, leakFrames });
                        };
                        requestAnimationFrame(f);
                    }));
                    await sleep(50);
                    await page.locator('[data-testid="g-open"] [data-slot="configurator-layer-trigger"]').click();
                    const s = await sampler;
                    let maxStep = 0, steps = 0;
                    for (let i = 1; i < s.hs.length; i++) { const d = Math.abs(s.hs[i] - s.hs[i - 1]); if (d > 0.05) steps++; maxStep = Math.max(maxStep, d); }
                    const dur = await page.evaluate(() => getComputedStyle(document.querySelector('[data-testid="g-open"] .configurator-layer-region')).transitionDuration);
                    row({ ...base, case: `g-open ${step}`, frames: s.hs.length, first: s.hs[0], last: s.hs.at(-1), movingFrames: steps, maxStep: Math.round(maxStep * 10) / 10, belowWrapFrames: s.leakFrames, hitsBodyBelowWrap: s.leaks, transition: dur });
                    await sleep(300);
                }

                // Sticky.
                await bring(page, "g-sticky");
                row({ ...base, case: "g-sticky", ...(await page.evaluate(async () => {
                    const r1 = (v) => Math.round(v * 10) / 10;
                    const box = document.querySelector('[data-testid="g-sticky"]');
                    box.scrollTop = 150;
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                    const s = box.querySelector('[data-probe="sticky"]');
                    const sr = s.getBoundingClientRect(), br = box.getBoundingClientRect();
                    const hit = document.elementFromPoint(sr.left + 20, sr.top + sr.height / 2);
                    return { scrollTop: box.scrollTop, stickyTop: r1(sr.top - br.top), hitSticky: hit === s || s.contains(hit) };
                })) });

                if (errors.length) row({ ...base, case: "errors", errors });
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(rec, null, 1));
}
