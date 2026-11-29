// probe-v11.mjs <engine> <out.json> <name>=<url> ...
// v11's probe, on V11.vue (/v11.html). For each build, two passes: as built, and with
// `overflow-clip-margin: 4px` (the focus ring's reach: a 2 px outline 2 px out) added to every
// layer's wrapper. Each pass reads:
//   - every cell's container extent, layer width and wrapper style;
//   - the field focused in a flush scroller (the range) and in a scroller with room beside the
//     layer (the ring's pixels in the 3 px past the layer's edge, against pixels further out);
//   - the selected Chip in a flush scroller (its box, the range) and a sideways gesture on it;
//   - keyframes' rail: the well shaken as keyframes.js's `shake` preset moves it (its
//     keyframes, over 1000 ms), the port read in every frame, with a sideways gesture begun
//     on the well 150 ms in (a CDP touch swipe in Chromium's 390 cell, a 60 px wheel elsewhere);
//   - the closed layer: its region and wrapper, the range, what a point on its box hits; then
//     opened by its trigger: the range, the wrapper's scrollLeft after a script sets it to 121
//     and after the box's scrollIntoView, and what a point on the box past the layer hits.
// One browser per run, a context per pass, cell and build, each closed in finally.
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
const PASSES = ["as built", "clip margin 4px"];
const IDS = ["v-ring-flush", "v-ring-room", "v-chip-flush", "v-rail", "v-closed"];
const rec = { engine: engineName, rows: [] };
const row = (r) => { rec.rows.push(r); console.log(JSON.stringify(r)); };

const state = (page, id) => page.evaluate((id) => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const box = document.querySelector(`[data-testid="${id}"]`);
    const port = id === "v-rail" ? box.querySelector(".fading-scroll") : box;
    const wr = box.querySelector(".configurator-layer-region > div");
    const cs = getComputedStyle(wr);
    const region = box.querySelector(".configurator-layer-region");
    return {
        cont: `${port.scrollWidth}/${port.clientWidth}`,
        contOverflowX: getComputedStyle(port).overflowX,
        layer: r1(box.querySelector(".configurator-layer").getBoundingClientRect().width),
        wrap: `${cs.overflowX}/${cs.overflowY} min ${cs.minWidth} margin ${cs.overflowClipMargin || "(none)"} display ${cs.display}`,
        region: r1(region.getBoundingClientRect().height),
        wrapH: r1(wr.getBoundingClientRect().height),
    };
}, id);

async function place(page, sel, y = 300) {
    return page.evaluate(([sel, y]) => {
        const el = document.querySelector(sel);
        const r0 = el.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r0.top - y, behavior: "instant" });
        const r = el.getBoundingClientRect();
        return { x: r.left + Math.min(r.width, 160) / 2, y: r.top + r.height / 2 };
    }, [sel, y]);
}

async function swipe(cdp, x0, y0, x1, y1, n = 12, gap = 16) {
    const t = (type, x, y) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] });
    await t("touchStart", x0, y0);
    for (let i = 1; i <= n; i++) {
        await t("touchMove", x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n);
        await sleep(gap);
    }
    await t("touchEnd");
}

// Pixels in the strip `x0..x1` (CSS px, from the cell's left) against the strip `r0..r1`,
// over the rows `y0..y1` (from the cell's top), in a picture of the cell from the page's own
// headless render. A pixel counts when its RGB differs from the reference strip's mean by
// more than 40 in sum.
async function inkPast(page, id, x0, x1, r0, r1, y0, y1) {
    const buf = await page.locator(`[data-testid="${id}"]`).screenshot({ animations: "disabled" });
    const png = PNG.sync.read(buf);
    const sx = png.width / (await page.evaluate((id) => document.querySelector(`[data-testid="${id}"]`).getBoundingClientRect().width, id));
    const px = (x, y) => { const i = (png.width * y + x) << 2; return [png.data[i], png.data[i + 1], png.data[i + 2]]; };
    const Y0 = Math.max(0, Math.round(y0 * sx)), Y1 = Math.min(png.height, Math.round(y1 * sx));
    let ref = [0, 0, 0], n = 0;
    for (let y = Y0; y < Y1; y++) for (let x = Math.round(r0 * sx); x < Math.round(r1 * sx); x++) { const p = px(x, y); ref = ref.map((v, k) => v + p[k]); n++; }
    ref = ref.map((v) => v / n);
    let ink = 0, total = 0;
    for (let y = Y0; y < Y1; y++) for (let x = Math.round(x0 * sx); x < Math.round(x1 * sx); x++) {
        const p = px(x, y);
        total++;
        if (Math.abs(p[0] - ref[0]) + Math.abs(p[1] - ref[1]) + Math.abs(p[2] - ref[2]) > 40) ink++;
    }
    return { ink, of: total };
}

const browser = await engine.launch({ headless: true });
try {
    for (const cell of CELLS) {
        for (const pass of PASSES) {
            for (const b of builds) {
                const touch = cell.touch && engineName === "chromium";
                const context = await browser.newContext({ viewport: cell.viewport, hasTouch: cell.touch, isMobile: touch, deviceScaleFactor: 2, colorScheme: "light", reducedMotion: "no-preference" });
                try {
                    const page = await context.newPage();
                    const errors = [];
                    page.on("pageerror", (e) => errors.push(String(e)));
                    await page.goto(b.url + "/v11.html", { waitUntil: "load" });
                    if (pass !== "as built") await page.addStyleTag({ content: ".configurator-layer-region > div { overflow-clip-margin: 4px; }" });
                    await page.evaluate(() => document.fonts.ready);
                    await sleep(900);
                    const base = { cell: cell.name, pass, build: b.name };
                    for (const id of IDS) row({ ...base, case: id, ...(await state(page, id)) });

                    // The field, focused, in the flush scroller and in the one with room.
                    for (const id of ["v-ring-flush", "v-ring-room"]) {
                        await place(page, `[data-testid="${id}"]`);
                        const f = await page.evaluate((id) => {
                            const r1 = (v) => Math.round(v * 10) / 10;
                            const box = document.querySelector(`[data-testid="${id}"]`);
                            const field = box.querySelector('[data-probe="field"]');
                            field.focus();
                            const cs = getComputedStyle(field);
                            const br = box.getBoundingClientRect(), fr = field.getBoundingClientRect();
                            const lr = box.querySelector(".configurator-layer").getBoundingClientRect();
                            return {
                                focusVisible: field.matches(":focus-visible"),
                                outline: `${cs.outlineStyle} ${cs.outlineWidth} offset ${cs.outlineOffset}`,
                                fieldRightPastLayer: r1(fr.right - lr.right),
                                layerRight: r1(lr.right - br.left), fieldTop: r1(fr.top - br.top), fieldBottom: r1(fr.bottom - br.top),
                                cont: `${box.scrollWidth}/${box.clientWidth}`,
                            };
                        }, id);
                        await sleep(300);
                        if (id === "v-ring-room") {
                            f.ringPastLayer = await inkPast(page, id, f.layerRight + 0.5, f.layerRight + 3.5, f.layerRight + 8, f.layerRight + 14, f.fieldTop - 1, f.fieldBottom + 1);
                            await page.evaluate((id) => document.querySelector(`[data-testid="${id}"] [data-probe="field"]`).blur(), id);
                            await sleep(300);
                            f.blurredPastLayer = await inkPast(page, id, f.layerRight + 0.5, f.layerRight + 3.5, f.layerRight + 8, f.layerRight + 14, f.fieldTop - 1, f.fieldBottom + 1);
                        } else {
                            await page.evaluate((id) => document.querySelector(`[data-testid="${id}"] [data-probe="field"]`).blur(), id);
                        }
                        row({ ...base, case: `${id} focused`, ...f });
                    }

                    // The selected Chip, flush, and a sideways gesture on it.
                    const cdp = touch ? await context.newCDPSession(page) : null;
                    {
                        const id = "v-chip-flush";
                        const p = await place(page, `[data-testid="${id}"] .glass-chip`);
                        const chipRead = await page.evaluate((id) => {
                            const r1 = (v) => Math.round(v * 10) / 10;
                            const box = document.querySelector(`[data-testid="${id}"]`);
                            const c = box.querySelector(".glass-chip"), r = c.getBoundingClientRect(), b = box.getBoundingClientRect();
                            return { chipW: r1(r.width), chipLayoutW: c.offsetWidth, scale: getComputedStyle(c).scale, pastRight: r1(r.right - b.right), cont: `${box.scrollWidth}/${box.clientWidth}` };
                        }, id);
                        const sl0 = await page.evaluate((id) => document.querySelector(`[data-testid="${id}"]`).scrollLeft, id);
                        if (touch) { await swipe(cdp, p.x + 40, p.y, p.x - 110, p.y); await sleep(700); }
                        else { await page.mouse.move(p.x, p.y); await page.mouse.wheel(150, 0); await sleep(700); }
                        const sl1 = await page.evaluate((id) => document.querySelector(`[data-testid="${id}"]`).scrollLeft, id);
                        row({ ...base, case: `${id} chip`, ...chipRead, pan: Math.round(sl1 - sl0), by: touch ? "touch" : "wheel" });
                    }

                    // keyframes' rail: the well shaken, the port read in every frame, with a
                    // sideways gesture on the well 150 ms in.
                    for (const gesture of [false, true]) {
                        const p = await place(page, '[data-testid="v-rail"] [data-probe="well"]');
                        await page.evaluate(() => {
                            const rail = document.querySelector('[data-testid="v-rail"]');
                            const port = rail.querySelector(".fading-scroll");
                            port.scrollTo({ left: 0, behavior: "instant" });
                            const well = rail.querySelector('[data-probe="well"]');
                            const layer = rail.querySelector(".configurator-layer");
                            const kf = [
                                { offset: 0, transform: "translateX(0)" }, { offset: 0.08, transform: "translateX(-10px)" },
                                { offset: 0.25, transform: "translateX(10px)" }, { offset: 0.41, transform: "translateX(-10px)" },
                                { offset: 0.58, transform: "translateX(10px)" }, { offset: 0.75, transform: "translateX(-5px)" },
                                { offset: 0.92, transform: "translateX(5px)" }, { offset: 1, transform: "translateX(0)" },
                            ];
                            window.__shake = new Promise((done) => {
                                const anim = well.animate(kf, { duration: 1000 });
                                const range = [], past = [], sl = [];
                                const tick = () => {
                                    range.push(port.scrollWidth - port.clientWidth);
                                    sl.push(port.scrollLeft);
                                    past.push(Math.round((well.getBoundingClientRect().right - layer.getBoundingClientRect().right) * 10) / 10);
                                    if (anim.playState !== "finished") requestAnimationFrame(tick);
                                    else setTimeout(() => done({ frames: range.length, maxRange: Math.max(...range), framesWithRange: range.filter((r) => r > 0).length, maxPastLayer: Math.max(...past), maxScrollLeft: Math.round(Math.max(...sl)), endRange: port.scrollWidth - port.clientWidth, endScrollLeft: Math.round(port.scrollLeft) }), 700);
                                };
                                requestAnimationFrame(tick);
                            });
                        });
                        if (gesture) {
                            await sleep(150);
                            if (touch) await swipe(cdp, p.x + 40, p.y, p.x - 60, p.y, 8, 16);
                            else { await page.mouse.move(p.x, p.y); await page.mouse.wheel(60, 0); }
                        }
                        const shake = await page.evaluate(() => window.__shake);
                        row({ ...base, case: gesture ? `v-rail shake, gesture at 150 ms` : "v-rail shake", by: gesture ? (touch ? "touch" : "wheel") : null, ...shake });
                    }

                    // The closed layer, then opened by its trigger.
                    {
                        await place(page, '[data-testid="v-closed"]');
                        const closed = await page.evaluate(() => {
                            const r1 = (v) => Math.round(v * 10) / 10;
                            const box = document.querySelector('[data-testid="v-closed"]');
                            const target = box.querySelector('[data-probe="box"]');
                            const t = target.getBoundingClientRect();
                            const hit = document.elementFromPoint(t.left + 20, t.top + t.height / 2);
                            return { cont: `${box.scrollWidth}/${box.clientWidth}`, region: r1(box.querySelector(".configurator-layer-region").getBoundingClientRect().height), inert: box.querySelector(".configurator-layer-region").inert, hitsBox: !!hit && target.contains(hit), hit: hit ? (hit.getAttribute("data-probe") || hit.className || hit.tagName).toString().slice(0, 40) : null };
                        });
                        row({ ...base, case: "v-closed closed", ...closed });
                        await page.click('[data-testid="v-closed"] .configurator-layer-trigger');
                        await sleep(1200);
                        const opened = await page.evaluate(async () => {
                            const r1 = (v) => Math.round(v * 10) / 10;
                            const box = document.querySelector('[data-testid="v-closed"]');
                            const wr = box.querySelector(".configurator-layer-region > div");
                            const target = box.querySelector('[data-probe="box"]');
                            const lr = box.querySelector(".configurator-layer").getBoundingClientRect();
                            const t = target.getBoundingClientRect();
                            const o = { cont: `${box.scrollWidth}/${box.clientWidth}`, wrapSize: `${wr.scrollWidth}/${wr.clientWidth}`, region: r1(box.querySelector(".configurator-layer-region").getBoundingClientRect().height), boxPastLayer: r1(t.right - lr.right) };
                            const hitIn = document.elementFromPoint(t.left + 20, t.top + t.height / 2);
                            o.hitsBoxInside = !!hitIn && target.contains(hitIn);
                            wr.scrollLeft = 121;
                            o.wrapAfterScript = Math.round(wr.scrollLeft);
                            wr.scrollLeft = 0;
                            target.scrollIntoView({ block: "nearest", inline: "end", behavior: "instant" });
                            await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                            o.afterScrollIntoView = { wrap: Math.round(wr.scrollLeft), col: Math.round(box.scrollLeft), bodyShift: r1(box.querySelector(".configurator-layer-body").getBoundingClientRect().left - lr.left) };
                            wr.scrollLeft = 0;
                            box.scrollTo({ left: 0, behavior: "instant" });
                            return o;
                        });
                        row({ ...base, case: "v-closed opened", ...opened });
                    }
                    row({ ...base, case: "errors", errors });
                } finally {
                    await context.close();
                }
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rec, null, 1));
