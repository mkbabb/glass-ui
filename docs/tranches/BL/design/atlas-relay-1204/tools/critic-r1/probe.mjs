// probe.mjs <engine> <port> <out.json> <labels> [scenes]: the critic's cells for the relay triage,
// one browser for the run and a new context per cell, both closed in finally.
//   dock   (1440 x 900): atlas's figure dock (the build seat's page), paths pad, handle and seat,
//          in light, in dark, and under Reduce Motion. Per frame: the dock's box and Table's and
//          Enlarge's; the largest move, the largest one-frame step, the width first and last.
//   scroll (1440 x 900): an open dock whose run overflows, Table and Enlarge in #persistent,
//          cockpit or house, the page set off by 0, 0.3 or 0.5 px. The run rests where its
//          snap puts it after a scroll, so a seat peeks at the clip's leading edge. Read: the
//          room between Enlarge and the run's clip, the hit at points across that seam
//          (elementFromPoint and a real pointer), and Enlarge's ring reach under a key's focus.
//   sheet  (390 x 844, touch): atlas's detail sheet seated above a 72 px bar, closed by its
//          close button, Escape, a mouse drag, a touch drag (Chromium, CDP) and the close button
//          under Reduce Motion. Per frame: the plate's box and opacity.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");

const [engine, port, out, labelsArg, scenesArg] = process.argv.slice(2);
const labels = labelsArg.split(",");
const scenes = (scenesArg ?? "dock,scroll,sheet").split(",");
const base = `http://127.0.0.1:${port}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const DOCK_CELLS = [];
for (const v of [{ name: "cockpit-tray1", q: "tray=1" }, { name: "cockpit-tray2", q: "tray=2" }, { name: "house-tray1", q: "tray=1&preset=none" }])
    for (const path of ["pad", "handle", "seat"]) DOCK_CELLS.push({ v, path, mode: "light" });
for (const path of ["pad", "handle"]) DOCK_CELLS.push({ v: { name: "cockpit-tray1", q: "tray=1" }, path, mode: "dark" });
for (const path of ["pad", "handle", "seat"]) DOCK_CELLS.push({ v: { name: "cockpit-tray1", q: "tray=1" }, path, mode: "reduce" });
DOCK_CELLS.push({ v: { name: "cockpit-tray2", q: "tray=2" }, path: "pad", mode: "reduce" });
DOCK_CELLS.push({ v: { name: "house-tray1", q: "tray=1&preset=none" }, path: "pad", mode: "reduce" });

const ctxOpts = (mode, extra = {}) => ({
    deviceScaleFactor: 1,
    colorScheme: mode === "dark" ? "dark" : "light",
    reducedMotion: mode === "reduce" ? "reduce" : "no-preference",
    ...extra,
});

async function ready(page) {
    await page.waitForFunction(() => window.__cReady === true || !!window.__cError, null, { timeout: 30000 });
    const err = await page.evaluate(() => window.__cError ?? null);
    if (err) throw new Error(`page error: ${err}`);
}

function sumDock(rec) {
    const f = rec.frames.filter((x) => x.dock && x.table && x.enlarge);
    if (!f.length) return { error: "no frames" };
    const first = f[0];
    const last = f[f.length - 1];
    const dx = (k) => Math.max(...f.map((x) => Math.abs(x[k][0] - first[k][0])));
    let step = 0;
    for (let i = 1; i < f.length; i++) step = Math.max(step, Math.abs(f[i].enlarge[0] - f[i - 1].enlarge[0]));
    return {
        opened: f.some((x) => x.folded === false),
        openAt: f.find((x) => x.folded === false)?.t ?? null,
        enlargeMoved: +dx("enlarge").toFixed(2),
        tableMoved: +dx("table").toFixed(2),
        maxStep: +step.toFixed(2),
        width: [first.dock[2], last.dock[2]],
        widthMax: Math.max(...f.map((x) => x.dock[2])),
        frames: f.length,
    };
}

function sumSheet(rec, vh) {
    const f = rec.frames;
    const lastPresent = f.map((x) => x.present).lastIndexOf(true);
    if (lastPresent < 0) return { error: "never present" };
    const end = f[lastPresent];
    let still = 1;
    for (let i = lastPresent - 1; i >= 0; i--) {
        if (!f[i].present || Math.abs(f[i].plate[1] - end.plate[1]) > 0.5 || Math.abs(f[i].plate[3] - end.plate[3]) > 0.5) break;
        still++;
    }
    const onScreen = Math.max(0, vh - end.plate[1]);
    return {
        lastBox: end.plate,
        lastOpacity: end.opacity,
        visibleWhenRemoved: +onScreen.toFixed(2),
        stillFrames: still,
        stillMs: +(end.t - f[lastPresent - still + 1].t).toFixed(1),
        stillOnScreen: onScreen > 0.5 && (end.opacity ?? 1) > 0.02,
        goneAt: lastPresent < f.length - 1 ? f[lastPresent + 1].t : null,
        frames: f.length,
    };
}

const result = { engine, when: new Date().toISOString(), cells: [] };
const log = (cell) => { result.cells.push(cell); console.log(JSON.stringify(cell)); };
let browser;
try {
    browser = await pw[engine].launch({ headless: true });
    for (const label of labels) {
        if (scenes.includes("dock")) {
            for (const { v, path, mode } of DOCK_CELLS) {
                const ctx = await browser.newContext(ctxOpts(mode, { viewport: { width: 1440, height: 900 } }));
                try {
                    const page = await ctx.newPage();
                    await page.goto(`${base}/${label}/?c=1&s=dock&${v.q}`);
                    await ready(page);
                    await page.mouse.move(100, 100);
                    await sleep(300);
                    const at = await page.evaluate((p) => {
                        const r = (s) => document.querySelector(s).getBoundingClientRect();
                        const e = r('[data-c="enlarge"]');
                        const m = r('[data-c="more"]');
                        const d = r(".glass-dock");
                        const y = d.top + d.height / 2;
                        if (p === "pad") return { x: e.right + 2, y };
                        if (p === "handle") return { x: m.left + m.width / 2, y };
                        return { x: e.left + e.width / 2, y };
                    }, path);
                    await page.evaluate(() => window.__c.rec.start());
                    await page.mouse.move(at.x, at.y, { steps: 6 });
                    await sleep(1600);
                    const rec = await page.evaluate(() => window.__c.rec.stop());
                    log({ label, scene: "dock", variant: v.name, path, mode, ...sumDock(rec) });
                } catch (e) {
                    log({ label, scene: "dock", variant: v.name, path, mode, error: String(e) });
                } finally {
                    await ctx.close();
                }
            }
        }
        if (scenes.includes("scroll")) {
            for (const preset of ["cockpit", "house"]) {
                for (const dx of [0, 0.3, 0.5]) {
                    const ctx = await browser.newContext(ctxOpts("light", { viewport: { width: 1440, height: 900 } }));
                    try {
                        const page = await ctx.newPage();
                        await page.goto(`${base}/${label}/?c=1&s=scroll&dx=${dx}${preset === "house" ? "&preset=none" : ""}`);
                        await ready(page);
                        await page.mouse.move(700, 600);
                        // Scroll the run one and a half pitches, let the snap settle.
                        await page.evaluate(() => {
                            const run = document.querySelector(".glass-dock .dock-layers > .dock-run");
                            run.scrollBy({ left: 70, behavior: "instant" });
                        });
                        await sleep(900);
                        const geo = await page.evaluate(() => {
                            const run = document.querySelector(".glass-dock .dock-layers > .dock-run");
                            const layers = document.querySelector(".glass-dock .dock-controls > .dock-layers");
                            const e = document.querySelector('[data-c="enlarge"]').getBoundingClientRect();
                            const r = run.getBoundingClientRect();
                            const d = document.querySelector(".glass-dock").getBoundingClientRect();
                            const seats = [...run.querySelectorAll("[data-c^=seat]")].map((s) => [s.dataset.c, s.getBoundingClientRect()]);
                            const peek = seats.find(([, b]) => b.left < r.left && b.right > r.left);
                            const pr = getComputedStyle(document.querySelector(".dock-persistent"));
                            const lr = getComputedStyle(layers);
                            const y = d.top + d.height / 2;
                            const who = (x) => {
                                const el = document.elementFromPoint(x, y);
                                if (!el) return null;
                                const c = el.closest("[data-c]");
                                if (c) return c.dataset.c;
                                return el.classList.contains("dock-run") ? "run" : el.className.toString().split(" ")[0] || el.tagName;
                            };
                            const xs = [-1.5, -1, -0.75, -0.5, -0.25, -0.05, 0.05, 0.25, 0.5, 1, 1.5, 2.5];
                            return {
                                scrollLeft: run.scrollLeft,
                                fits: document.querySelector(".glass-dock").hasAttribute("data-run-fits"),
                                enlargeRight: e.right,
                                runLeft: r.left,
                                room: +(r.left - e.right).toFixed(3),
                                layersMargin: lr.marginInlineStart,
                                gap: getComputedStyle(document.querySelector(".glass-dock")).getPropertyValue("--dock-layer-gap"),
                                peek: peek ? { seat: peek[0], left: peek[1].left, visible: +(peek[1].right - r.left).toFixed(2) } : null,
                                persistentPaint: { position: pr.position, z: pr.zIndex },
                                layersPaint: { position: lr.position, z: lr.zIndex },
                                hits: xs.map((o) => [o, who(e.right + o)]),
                                y,
                            };
                        });
                        // A real pointer at the whole-pixel columns either side of Enlarge's edge.
                        await page.evaluate(() => {
                            window.__over = [];
                            document.addEventListener("pointerover", (ev) => {
                                const c = ev.target.closest?.("[data-c]");
                                window.__over.push(c ? c.dataset.c : ev.target.classList?.contains("dock-run") ? "run" : ev.target.className?.toString().split(" ")[0] || ev.target.tagName);
                            });
                        });
                        const pointer = [];
                        for (const col of [Math.floor(geo.enlargeRight) - 2, Math.floor(geo.enlargeRight) - 1, Math.floor(geo.enlargeRight), Math.ceil(geo.enlargeRight), Math.ceil(geo.enlargeRight) + 1]) {
                            await page.mouse.move(700, 600);
                            await sleep(50);
                            await page.evaluate(() => (window.__over = []));
                            await page.mouse.move(col, Math.round(geo.y));
                            await sleep(80);
                            const over = await page.evaluate(() => window.__over.slice(-1)[0] ?? null);
                            pointer.push([col, over]);
                        }
                        // Enlarge's ring under a key's focus.
                        let ring = null;
                        for (let i = 0; i < 8; i++) {
                            await page.keyboard.press("Tab");
                            const onIt = await page.evaluate(() => !!document.activeElement?.closest?.('[data-c="enlarge"]'));
                            if (onIt) {
                                ring = await page.evaluate(() => {
                                    const a = document.activeElement;
                                    const cs = getComputedStyle(a);
                                    return { tag: a.tagName, outlineWidth: cs.outlineWidth, outlineOffset: cs.outlineOffset, outlineStyle: cs.outlineStyle, focusVisible: a.matches(":focus-visible") };
                                });
                                break;
                            }
                        }
                        log({ label, scene: "scroll", preset, dx, ...geo, pointer, ring });
                    } catch (e) {
                        log({ label, scene: "scroll", preset, dx, error: String(e) });
                    } finally {
                        await ctx.close();
                    }
                }
            }
        }
        if (scenes.includes("sheet")) {
            const closes = [["x", "light"], ["esc", "light"], ["drag", "light"], ["x", "reduce"], ["drag", "reduce"]];
            if (engine === "chromium") closes.push(["touchdrag", "light"]);
            for (const [how, mode] of closes) {
                const ctx = await browser.newContext(ctxOpts(mode, { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: engine === "chromium" }));
                try {
                    const page = await ctx.newPage();
                    await page.goto(`${base}/${label}/?c=1&s=sheet`);
                    await ready(page);
                    await page.tap("#open");
                    await page.waitForSelector('[data-slot="sheet-content"]');
                    await sleep(1400);
                    const rest = await page.evaluate(() => {
                        const r = document.querySelector('[data-slot="sheet-content"]').getBoundingClientRect();
                        return [r.left, r.top, r.width, r.height];
                    });
                    // Film the plate's opacity too (Reduce Motion fades it in place).
                    await page.evaluate(() => {
                        const f0 = window.__c.rec.start;
                        window.__c.rec.start();
                        const tick = () => {
                            const p = document.querySelector('[data-slot="sheet-content"]');
                            (window.__op ??= []).push(p ? +getComputedStyle(p).opacity : null);
                            if (window.__opOn) requestAnimationFrame(tick);
                        };
                        window.__op = [];
                        window.__opOn = true;
                        requestAnimationFrame(tick);
                        void f0;
                    });
                    if (how === "x") await page.tap('[data-slot="dialog-close"]');
                    else if (how === "esc") await page.keyboard.press("Escape");
                    else {
                        const g = await page.evaluate(() => {
                            const r = document.querySelector('[data-slot="sheet-detent-handle"]').getBoundingClientRect();
                            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
                        });
                        if (how === "touchdrag") {
                            const cdp = await ctx.newCDPSession(page);
                            const pt = (y) => [{ x: g.x, y, id: 1 }];
                            await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: pt(g.y) });
                            for (let i = 1; i <= 6; i++) {
                                await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: pt(g.y + i * 50) });
                                await sleep(16);
                            }
                            await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                        } else {
                            await page.mouse.move(g.x, g.y);
                            await page.mouse.down();
                            for (let i = 1; i <= 6; i++) {
                                await page.mouse.move(g.x, g.y + i * 50);
                                await sleep(16);
                            }
                            await page.mouse.up();
                        }
                    }
                    await sleep(1600);
                    const rec = await page.evaluate(() => {
                        window.__opOn = false;
                        const r = window.__c.rec.stop();
                        const op = window.__op;
                        r.frames.forEach((f, i) => (f.opacity = op[i] ?? null));
                        return r;
                    });
                    log({ label, scene: "sheet", close: how, mode, rest, ...sumSheet(rec, 844) });
                } catch (e) {
                    log({ label, scene: "sheet", close: how, mode, error: String(e) });
                } finally {
                    await ctx.close();
                }
            }
        }
    }
} finally {
    await browser?.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
