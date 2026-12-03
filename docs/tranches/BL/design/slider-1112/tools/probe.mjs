// probe.mjs: the slider lane's witnesses, read off one built page per label.
//
//   node probe.mjs <chromium|webkit> <port> <out.json> <label,label...> <cell,cell...>
//
// <port> serves every build under /<label>/ (serve.mjs). One browser per run, a new
// context per cell, each context and the browser closed in finally.
// Viewports: 1440 x 900 with a mouse; 390 x 844 (360, 430 where a cell reads overflow)
// with isMobile and hasTouch. Chromium's swipes and drags by touch are CDP
// Input.dispatchTouchEvent sequences, real touch the compositor scrolls with. Playwright
// WebKit has taps only (touchscreen.tap); its touch-move cells are read through the
// slider's own gate with script pointer events, and say so in the cell.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
if (!engine || !port || !out || !labelArg || !cellArg) {
    console.error("usage: node probe.mjs <chromium|webkit> <port> <out.json> <labels> <cells>");
    process.exit(2);
}
const LABELS = labelArg.split(",");
const CELLS = cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (n) => Math.round(n * 100) / 100;

function ctxOpts(vp, { scheme = "light", motion = "no-preference" } = {}) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    const width = Number(vp);
    return { ...base, viewport: { width, height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: IPHONE_UA };
}

let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sl=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__slReady === true, null, { timeout: 20000 });
}

const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return r2((x + 0.05) / (y + 0.05));
};
async function pixels(page, x, y, w, h) {
    const png = PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: h } }));
    const k = png.width / w;
    return (px, py) => {
        const i = Math.min(png.width - 1, Math.max(0, Math.round((px - x) * k)));
        const j = Math.min(png.height - 1, Math.max(0, Math.round((py - y) * k)));
        const o = (j * png.width + i) * 4;
        return [png.data[o], png.data[o + 1], png.data[o + 2]];
    };
}

const rectOf = (page, sel) =>
    page.evaluate((sel) => {
        const r = document.querySelector(sel).getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
    }, sel);
const logOf = (page, name) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sl[n] ?? null)), name);
const modelOf = (page, name) =>
    page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), name);

// A touch gesture by CDP (Chromium): from [x, y] through `path` of [dx, dy] points.
async function cdpTouch(cdp, [x, y], path, stepMs = 16) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (const [dx, dy] of path) {
        await sleep(stepMs);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx, y: y + dy }] });
    }
    await sleep(stepMs);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
// The same gesture as script pointer events on the slider (WebKit's lane): the target is
// the element under [x, y]; the moves and the release go to the window, as a captured
// touch's do. It reads the gate's decision, never whether the page scrolls.
async function scriptTouch(page, [x, y], path) {
    return page.evaluate(
        async ({ x, y, path }) => {
            const target = document.elementFromPoint(x, y);
            const id = 77;
            const ev = (type, cx, cy) =>
                new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, pointerId: id, pointerType: "touch", isPrimary: true, clientX: cx, clientY: cy, button: type === "pointermove" ? -1 : 0, buttons: type === "pointerup" ? 0 : 1 });
            const errors = [];
            const onErr = (e) => errors.push(String(e.message ?? e));
            window.addEventListener("error", onErr);
            target.dispatchEvent(ev("pointerdown", x, y));
            let cx = x,
                cy = y;
            for (const [dx, dy] of path) {
                await new Promise((r) => requestAnimationFrame(r));
                cx = x + dx;
                cy = y + dy;
                target.dispatchEvent(ev("pointermove", cx, cy));
            }
            await new Promise((r) => requestAnimationFrame(r));
            target.dispatchEvent(ev("pointerup", cx, cy));
            window.removeEventListener("error", onErr);
            return { target: target.className, errors };
        },
        { x, y, path },
    );
}
const line = (dx, dy, n) => Array.from({ length: n }, (_, i) => [(dx * (i + 1)) / n, (dy * (i + 1)) / n]);

const CELL = {
    // Row 149: a vertical swipe from a slider at 390 scrolls the page and leaves the value.
    async swipe(browser) {
        const res = {};
        for (const target of ["track", "thumb"]) {
            const ctx = await browser.newContext(ctxOpts("390"));
            try {
                const page = await ctx.newPage();
                await open(page, "s=filters");
                const sel = target === "thumb" ? '[data-name="f0"] .slider-thumb' : '[data-name="f5"] .slider-track';
                const name = target === "thumb" ? "f0" : "f5";
                await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: "center" }), sel);
                await sleep(200);
                const r = await rectOf(page, sel);
                const at = target === "thumb" ? [r.x + r.w / 2, r.y + r.h / 2] : [r.x + r.w * 0.8, r.y + r.h / 2];
                const before = { scrollY: await page.evaluate(() => scrollY), model: await modelOf(page, name) };
                let via;
                if (engine === "chromium") {
                    const cdp = await ctx.newCDPSession(page);
                    await cdpTouch(cdp, at, line(3, -160, 12));
                    via = "cdp touch";
                } else {
                    via = { script: await scriptTouch(page, at, line(3, -160, 12)) };
                }
                await sleep(600);
                const after = { scrollY: await page.evaluate(() => scrollY), model: await modelOf(page, name), log: await logOf(page, name) };
                res[target] = {
                    via,
                    before,
                    after,
                    scrolled: r2(after.scrollY - before.scrollY),
                    valueKept: JSON.stringify(after.model) === JSON.stringify(before.model),
                    updates: after.log?.update.length ?? 0,
                };
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    // Row 149: a horizontal drag sets the value, from the 10 px point.
    async along(browser) {
        const ctx = await browser.newContext(ctxOpts("390"));
        try {
            const page = await ctx.newPage();
            await open(page, "s=filters");
            const sel = '[data-name="f5"] .slider-track';
            await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: "center" }), sel);
            await sleep(200);
            const r = await rectOf(page, sel);
            const thumb0 = await rectOf(page, '[data-name="f5"] .slider-thumb');
            const at = [thumb0.x + thumb0.w / 2, thumb0.y + thumb0.h / 2];
            const before = await modelOf(page, "f5");
            const sy0 = await page.evaluate(() => scrollY);
            // first 8 px along: no value yet; then on to 60 px
            const probe = [];
            if (engine === "chromium") {
                const cdp = await ctx.newCDPSession(page);
                await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: at[0], y: at[1] }] });
                for (const dx of [2, 4, 6, 8]) {
                    await sleep(16);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: at[0] + dx, y: at[1] }] });
                }
                await sleep(50);
                probe.push({ at: 8, model: await modelOf(page, "f5"), log: (await logOf(page, "f5"))?.update.length ?? 0 });
                for (let dx = 12; dx <= 60; dx += 4) {
                    await sleep(16);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: at[0] + dx, y: at[1] }] });
                }
                await sleep(50);
                probe.push({ at: 60, model: await modelOf(page, "f5") });
                await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
            } else {
                probe.push({ script: await scriptTouch(page, at, line(60, 0, 15)) });
            }
            await sleep(300);
            const after = await modelOf(page, "f5");
            const log = await logOf(page, "f5");
            const thumb1 = await rectOf(page, '[data-name="f5"] .slider-thumb');
            return {
                before,
                probe,
                after,
                changed: JSON.stringify(after) !== JSON.stringify(before),
                commits: log?.commit.length ?? 0,
                thumbMoved: r2(thumb1.x - thumb0.x),
                scrolled: r2((await page.evaluate(() => scrollY)) - sy0),
                trackW: r2(r.w),
            };
        } finally {
            await ctx.close();
        }
    },
    // Row 149: a tap sets the value once, at its release.
    async tap(browser) {
        const ctx = await browser.newContext(ctxOpts("390"));
        try {
            const page = await ctx.newPage();
            await open(page, "s=filters");
            const sel = '[data-name="f5"] .slider-track';
            await page.evaluate((sel) => document.querySelector(sel).scrollIntoView({ block: "center" }), sel);
            await sleep(200);
            const r = await rectOf(page, sel);
            const before = await modelOf(page, "f5");
            await page.touchscreen.tap(r.x + r.w * 0.2, r.y + r.h / 2);
            await sleep(300);
            const after = await modelOf(page, "f5");
            const log = await logOf(page, "f5");
            const t = await rectOf(page, '[data-name="f5"] .slider-thumb');
            return {
                before,
                after,
                updates: log?.update.length ?? 0,
                commits: log?.commit.length ?? 0,
                grab: log?.grab ?? 0,
                release: log?.release ?? 0,
                thumbCentreOff: r2(t.x + t.w / 2 - (r.x + r.w * 0.2)),
                focusVisible: await page.evaluate(() => document.activeElement?.matches?.(":focus-visible") ?? null),
            };
        } finally {
            await ctx.close();
        }
    },
    // Rows 149 (MB-38) and M-15: a Filters body adds no scrollable width at 360, 390, 430.
    async width(browser) {
        const res = {};
        for (const vp of ["360", "390", "430"]) {
            for (const q of ["s=filters", "s=filters&size=lg"]) {
                const ctx = await browser.newContext(ctxOpts(vp));
                try {
                    const page = await ctx.newPage();
                    await open(page, q);
                    res[`${vp} ${q}`] = await page.evaluate(() => ({
                        coarse: matchMedia("(pointer: coarse)").matches,
                        scrollW: document.documentElement.scrollWidth,
                        clientW: document.documentElement.clientWidth,
                        rootH: [...document.querySelectorAll(".glass-slider")].map((e) => Math.round(e.getBoundingClientRect().height * 100) / 100),
                    }));
                } finally {
                    await ctx.close();
                }
            }
        }
        return res;
    },
    // Row 152: the coarse floor sets the cross axis only, and a site's min-w-* is kept.
    async axis(browser) {
        const res = {};
        for (const vp of ["390", "1440"]) {
            const ctx = await browser.newContext(ctxOpts(vp));
            try {
                const page = await ctx.newPage();
                await open(page, "s=filters&minw=1");
                res[vp] = await page.evaluate(() => {
                    const el = document.querySelector('[data-name="f0"]');
                    const cs = getComputedStyle(el);
                    return {
                        coarse: matchMedia("(pointer: coarse)").matches,
                        minInline: cs.minInlineSize,
                        minBlock: cs.minBlockSize,
                        width: Math.round(el.getBoundingClientRect().width * 100) / 100,
                        height: Math.round(el.getBoundingClientRect().height * 100) / 100,
                    };
                });
            } finally {
                await ctx.close();
            }
        }
        // vertical: the floor sets inline size only
        const ctx = await browser.newContext(ctxOpts("390"));
        try {
            const page = await ctx.newPage();
            await open(page, "s=filters&vertical=1");
            res.vertical390 = await page.evaluate(() => {
                const el = document.querySelector('[data-name="f0"]');
                const cs = getComputedStyle(el);
                return { minInline: cs.minInlineSize, minBlock: cs.minBlockSize, width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height };
            });
        } finally {
            await ctx.close();
        }
        return res;
    },
    // Row 152: a selected full-width Chip in a padless 300 px scroller reads 300/300, pans 0.
    async chip(browser) {
        const res = {};
        for (const vp of ["390", "1440"]) {
            const ctx = await browser.newContext(ctxOpts(vp));
            try {
                const page = await ctx.newPage();
                await open(page, "s=chip");
                await sleep(800);
                res[vp] = await page.evaluate(() => {
                    const read = (id) => {
                        const sc = document.getElementById(id);
                        sc.scrollLeft = 1000;
                        const chip = sc.firstElementChild;
                        return { scrollW: sc.scrollWidth, clientW: sc.clientWidth, panned: sc.scrollLeft, chipW: Math.round(chip.getBoundingClientRect().width * 100) / 100, scale: getComputedStyle(chip).scale };
                    };
                    return { on: read("chip-scroller"), off: read("chip-scroller-off") };
                });
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    // Row 148: the thumb's left edge on its first painted frame equals its edge at rest.
    // M-15: each end of a range takes a target as wide as the floor inside the box
    async ends(browser) {
        const res = {};
        for (const vp of ["390", "1440"]) {
            const ctx = await browser.newContext(ctxOpts(vp));
            try {
                const page = await ctx.newPage();
                await open(page, "s=filters");
                for (const name of ["f1", "f4", "f6"]) {
                    res[`${vp} ${name}`] = await page.evaluate((name) => {
                        const root = document.querySelector(`[data-name="${name}"]`);
                        root.scrollIntoView({ block: "center" });
                        const rr = root.getBoundingClientRect();
                        const thumbs = [...root.querySelectorAll(".slider-thumb")];
                        const hits = thumbs.map((t) => {
                            const b = t.getBoundingClientRect();
                            const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
                            const at = (dx, dy) => document.elementFromPoint(cx + dx, cy + dy) === t;
                            const after = getComputedStyle(t, "::after");
                            return {
                                centre: Math.round(cx - rr.left),
                                along: [-20, -14, 14, 20].map((d) => at(d, 0)),
                                across: [-20, 20].map((d) => at(0, d)),
                                afterW: after.width, afterH: after.height, afterBg: after.backgroundColor,
                            };
                        });
                        return { rootH: Math.round(rr.height), rootW: Math.round(rr.width), hits };
                    }, name);
                }
                res[`${vp} page`] = await page.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth }));
            } finally {
                await ctx.close();
            }
        }
        return res;
    },

    // row 151: one height and concentric ends at 0, 50 and 100, per size, at rest
    async geometry(browser) {
        const res = {};
        const ctx = await browser.newContext(ctxOpts("1440"));
        try {
            const page = await ctx.newPage();
            for (const size of ["sm", "md", "lg"]) {
                await open(page, `s=mount&size=${size}`);
                for (const v of [0, 50, 100]) {
                    await page.evaluate((v) => window.__slGo(v), v);
                    await sleep(150);
                    res[`${size} v=${v}`] = await page.evaluate(() => {
                        const q = (s) => document.querySelector(`#mount ${s}`);
                        const box = (e) => e.getBoundingClientRect();
                        const [tr, rg, th] = [box(q(".slider-track")), box(q(".slider-range")), box(q(".slider-thumb"))];
                        const rad = (e) => parseFloat(getComputedStyle(e).borderTopLeftRadius);
                        const H = tr.height;
                        const r = (n) => Math.round(n * 100) / 100;
                        return {
                            H: r(H),
                            thumbH: r(th.height - H),
                            thumbW: r(th.width - H),
                            fillH: r(rg.height - H),
                            thumbCy: r(th.top + th.height / 2 - (tr.top + H / 2)),
                            // the fill's end cap centre against the thumb's centre
                            capToThumb: rg.width > 0 ? r(rg.right - H / 2 - (th.left + th.width / 2)) : null,
                            thumbInTrack: r(Math.min(th.left - tr.left, tr.right - th.right)),
                            radii: [rad(q(".slider-track")), rad(q(".slider-range")), rad(q(".slider-thumb"))].map((x) => r(x - H / 2)),
                        };
                    });
                }
            }
        } finally {
            await ctx.close();
        }
        return res;
    },

    async mount(browser) {
        const res = {};
        for (const hidden of ["0", "1"]) {
            for (const vp of ["1440", "390"]) {
                const ctx = await browser.newContext(ctxOpts(vp));
                try {
                    const page = await ctx.newPage();
                    await open(page, `s=mount&hidden=${hidden}`);
                    for (const v of [0, 50, 100]) {
                        await page.evaluate(() => (window.__slShifts = []));
                        await page.evaluate((v) => window.__slGo(v), v);
                        await sleep(100);
                        const frames = await page.evaluate(() => window.__slFrames);
                        const shifts = await page.evaluate(() => window.__slShifts);
                        const rest = frames[frames.length - 1];
                        // what each frame painted: the reads in the task after it
                        const painted = frames.filter((f) => f.phase % 1 === 0.5 && f.width > 0);
                        res[`${vp} hidden=${hidden} v=${v}`] = {
                            rest: r2(rest.left),
                            frames: frames.map((f) => `${f.phase}:${r2(f.left)}/${r2(f.width)}`),
                            firstPaintedOff: painted.length ? r2(painted[0].left - rest.left) : null,
                            maxPaintedOff: painted.length ? r2(Math.max(...painted.map((f) => Math.abs(f.left - rest.left)))) : null,
                            thumbShifts: shifts.filter((s) => s.thumbs > 0).length,
                        };
                    }
                } finally {
                    await ctx.close();
                }
            }
        }
        return res;
    },
    // Row 208: on a track press the thumb's centre lands on the press point.
    async press(browser) {
        const res = {};
        for (const vp of ["1440", "390"]) {
            for (const size of ["md", "lg", "sm"]) {
                const ctx = await browser.newContext(ctxOpts(vp));
                try {
                    const page = await ctx.newPage();
                    await open(page, `s=press&size=${size}`);
                    const r = await rectOf(page, '[data-name="p"] .slider-track');
                    const offs = [];
                    for (const f of [0.1, 0.35, 0.7, 0.92]) {
                        const x = r.x + r.w * f;
                        const y = r.y + r.h / 2;
                        if (vp === "1440") {
                            await page.mouse.move(x, y);
                            await page.mouse.down();
                            await sleep(80);
                            const t = await rectOf(page, '[data-name="p"] .slider-thumb');
                            offs.push({ f, held: r2(t.x + t.w / 2 - x) });
                            await page.mouse.up();
                        } else {
                            await page.touchscreen.tap(x, y);
                        }
                        await sleep(400);
                        const t = await rectOf(page, '[data-name="p"] .slider-thumb');
                        offs[offs.length - 1] && vp === "1440" ? (offs[offs.length - 1].rest = r2(t.x + t.w / 2 - x)) : offs.push({ f, rest: r2(t.x + t.w / 2 - x) });
                    }
                    res[`${vp} ${size}`] = offs;
                } finally {
                    await ctx.close();
                }
            }
        }
        return res;
    },
    // Row 150: on every held frame of a fast drag the fill's far end lies within 0.5 px of
    // the thumb's far edge less the 0.25 px tuck.
    async held(browser) {
        const res = {};
        for (const motion of ["no-preference", "reduce"]) {
            const ctx = await browser.newContext(ctxOpts("1440", { motion }));
            try {
                const page = await ctx.newPage();
                await open(page, "s=held");
                const t = await rectOf(page, '[data-name="p"] .slider-thumb');
                await page.evaluate(() => {
                    window.__slFrames = [];
                    const step = () => {
                        const range = document.querySelector('[data-name="p"] .slider-range').getBoundingClientRect();
                        const thumb = document.querySelector('[data-name="p"] .slider-thumb').getBoundingClientRect();
                        const root = document.querySelector('[data-name="p"]');
                        window.__slFrames.push({ held: root.hasAttribute("data-held") ? 1 : 0, fillEnd: range.right, fillH: range.height, thumbEnd: thumb.right, thumbH: thumb.height });
                        if (window.__slFrames.length < 400) requestAnimationFrame(step);
                    };
                    requestAnimationFrame(step);
                });
                const x0 = t.x + t.w / 2;
                const y0 = t.y + t.h / 2;
                await page.mouse.move(x0, y0);
                await page.mouse.down();
                for (let i = 1; i <= 20; i++) {
                    await page.mouse.move(x0 + i * 15, y0);
                    await sleep(8);
                }
                for (let i = 19; i >= 0; i--) {
                    await page.mouse.move(x0 + i * 15, y0);
                    await sleep(8);
                }
                await page.mouse.up();
                await sleep(500);
                const frames = await page.evaluate(() => window.__slFrames);
                const held = frames.filter((f) => f.held);
                const after = frames.filter((f, i) => !f.held && i > 0 && frames.slice(0, i).some((g) => g.held));
                const dev = (f) => f.fillEnd - (f.thumbEnd - 0.25);
                res[motion] = {
                    heldFrames: held.length,
                    maxEndOff: r2(Math.max(...held.map((f) => Math.abs(dev(f))))),
                    maxHeightOff: r2(Math.max(...held.map((f) => Math.abs(f.fillH - f.thumbH)))),
                    releaseMaxEndOff: after.length ? r2(Math.max(...after.map((f) => Math.abs(dev(f))))) : null,
                    releaseMaxHeightOff: after.length ? r2(Math.max(...after.map((f) => Math.abs(f.fillH - f.thumbH)))) : null,
                };
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    // Row 219: a press on a disabled slider changes nothing it tracks.
    async disabled(browser) {
        const res = {};
        for (const vp of ["1440", "390"]) {
            const ctx = await browser.newContext(ctxOpts(vp));
            try {
                const page = await ctx.newPage();
                await open(page, "s=disabled");
                const r = await rectOf(page, '[data-name="d"] .slider-track');
                const read = () =>
                    page.evaluate(() => {
                        const root = document.querySelector('[data-name="d"]');
                        const range = root.querySelector(".slider-range");
                        return {
                            held: root.hasAttribute("data-held"),
                            transform: getComputedStyle(range).transform,
                            carriers: root.querySelectorAll(".glass-grasp-carrier").length,
                            veil: document.querySelectorAll(".glass-focus-veil").length,
                            loupe: document.querySelectorAll(".glass-loupe").length,
                            value: [...root.querySelectorAll('[role="slider"]')].map((t) => t.getAttribute("aria-valuenow")),
                            updates: window.__sl.f0?.update.length ?? 0,
                        };
                    });
                const before = await read();
                let during;
                if (vp === "1440") {
                    await page.mouse.move(r.x + r.w * 0.3, r.y + r.h / 2);
                    await page.mouse.down();
                    await page.mouse.move(r.x + r.w * 0.6, r.y + r.h / 2, { steps: 6 });
                    await sleep(120);
                    during = await read();
                    await page.mouse.up();
                } else if (engine === "chromium") {
                    const cdp = await ctx.newCDPSession(page);
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: r.x + r.w * 0.3, y: r.y + r.h / 2 }] });
                    for (let i = 1; i <= 6; i++) {
                        await sleep(16);
                        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: r.x + r.w * 0.3 + i * 20, y: r.y + r.h / 2 }] });
                    }
                    await sleep(120);
                    during = await read();
                    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
                } else {
                    await page.touchscreen.tap(r.x + r.w * 0.3, r.y + r.h / 2);
                    during = await read();
                }
                await sleep(400);
                const after = await read();
                res[vp] = { before, during, after };
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    // Row 204: the loupe, opted in, held: crops for the eye, and what it mounts.
    async loupe(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(ctxOpts("1440", { scheme }));
            try {
                const page = await ctx.newPage();
                await open(page, `s=loupe${scheme === "dark" ? "&dark=1" : ""}`);
                const t = await rectOf(page, '[data-name="l"] .slider-thumb');
                await page.mouse.move(t.x + t.w / 2, t.y + t.h / 2);
                await page.mouse.down();
                await page.mouse.move(t.x + t.w / 2 + 60, t.y + t.h / 2, { steps: 6 });
                await sleep(700);
                const lens = await page.evaluate(() => {
                    const l = document.querySelector(".glass-loupe");
                    if (!l) return null;
                    const r = l.getBoundingClientRect();
                    const c = l.querySelector(".glass-loupe-clone").getBoundingClientRect();
                    const f = l.querySelector(".glass-loupe-fill").getBoundingClientRect();
                    return { lens: [r.left, r.top, r.width, r.height], clone: [c.left, c.top, c.width, c.height], fill: [f.left, f.top, f.width, f.height], opacity: getComputedStyle(l).opacity, scale: getComputedStyle(l).scale };
                });
                const root = await rectOf(page, '[data-name="l"]');
                const shot = `${out.replace(/\.json$/, "")}-${LABEL}-loupe-${scheme}.png`;
                await page.screenshot({ path: shot, clip: { x: Math.max(0, root.x - 20), y: Math.max(0, root.y - 90), width: Math.min(640, root.w + 40), height: 160 } });
                res[scheme] = { lens, shot };
                await page.mouse.up();
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    // Row 188: the empty track reads at 3:1 on a light warm ground.
    async track(browser) {
        const ctx = await browser.newContext(ctxOpts("1440"));
        try {
            const page = await ctx.newPage();
            await open(page, "s=track");
            await sleep(300);
            const out = {};
            for (const name of ["t0", "t1"]) {
                const r = await rectOf(page, `[data-name="${name}"] .slider-track`);
                const px = await pixels(page, r.x - 10, r.y - 10, r.w + 20, r.h + 20);
                // an empty stretch of track: t0 past its thumb at 0 (80 %); t1 at 15 % (before the range)
                const at = name === "t0" ? 0.8 : 0.15;
                const trackPx = px(r.x + r.w * at, r.y + r.h / 2);
                const ground = px(r.x + r.w * at, r.y - 6);
                out[name] = { trackPx, ground, ratio: contrast(trackPx, ground), bg: await page.evaluate((n) => getComputedStyle(document.querySelector(`[data-name="${n}"] .slider-track`)).backgroundColor, name) };
            }
            return out;
        } finally {
            await ctx.close();
        }
    },
};

const result = { engine, port, labels: LABELS, at: new Date().toISOString(), cells: {} };
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true });
try {
    result.version = browser.version();
    for (const label of LABELS) {
        LABEL = label;
        result.cells[label] = {};
        for (const c of CELLS) {
            try {
                result.cells[label][c] = await CELL[c](browser);
            } catch (e) {
                result.cells[label][c] = { error: String(e?.stack ?? e).slice(0, 600) };
            }
            writeFileSync(out, JSON.stringify(result, null, 1));
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(result, null, 1));
console.log("wrote", out);
