// probe.mjs (the slider lane's round 2, from the round-1 critic's probe):
//   node probe.mjs <chromium|webkit> <port> <out.json> <label,label...> <cell,cell...>
// One browser per run, a new context per cell, each context and the browser closed in a
// finally. Cells:
//   ends   390 coarse: which thumb a press at each thumb's centre hits, for ranges whose
//          ends sit close or far, and at the top and the bottom of the travel; which end
//          a press 12 px outward of each thumb takes; that nothing past the box is a
//          thumb; in Chromium, a touch drag from the lower thumb's centre
//   vjs    390 coarse, with and without value.js's delegated install: two taps, then (in
//          Chromium) a touch drag
//   place  1440 mouse and 390 coarse: each thumb's box against its root, at rest
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelArg, cellArg] = process.argv.slice(2);
const LABELS = labelArg.split(",");
const CELLS = cellArg.split(",");
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const r2 = (n) => Math.round(n * 100) / 100;

function ctxOpts(vp, scheme = "light") {
    if (vp === "1440") return { colorScheme: scheme, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    return { colorScheme: scheme, viewport: { width: Number(vp), height: 844 }, deviceScaleFactor: 3, isMobile: engine === "chromium", hasTouch: true, userAgent: IPHONE_UA };
}
let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?sl=1&${q}`, { waitUntil: "load", timeout: 30000 });
    await page.waitForFunction(() => window.__slReady === true, null, { timeout: 20000 });
    await sleep(400);
}
const thumbs = (page, name) =>
    page.evaluate((n) => {
        const root = document.querySelector(`[data-name="${n}"]`);
        const rr = root.getBoundingClientRect();
        return {
            root: { x: rr.left, y: rr.top, w: rr.width, h: rr.height },
            thumbs: [...root.querySelectorAll(".slider-thumb")].map((t) => {
                const r = t.getBoundingClientRect();
                return { x: r.left, y: r.top, w: r.width, h: r.height, now: Number(t.getAttribute("aria-valuenow")) };
            }),
        };
    }, name);
const hitIndex = (page, name, x, y) =>
    page.evaluate(
        ([n, x, y]) => {
            const root = document.querySelector(`[data-name="${n}"]`);
            const all = [...root.querySelectorAll(".slider-thumb")];
            const el = document.elementFromPoint(x, y);
            const t = el?.closest(".slider-thumb");
            return t ? all.indexOf(t) : el ? `not a thumb: ${el.className || el.tagName}` : null;
        },
        [name, x, y],
    );
const model = (page, name) =>
    page.evaluate((n) => [...document.querySelectorAll(`[data-name="${n}"] [role="slider"]`)].map((t) => Number(t.getAttribute("aria-valuenow"))), name);
const logOf = (page, name) => page.evaluate((n) => JSON.parse(JSON.stringify(window.__sl[n] ?? null)), name);

async function cdpTouch(cdp, [x, y], path, stepMs = 20) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (const [dx, dy] of path) {
        await sleep(stepMs);
        await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + dx, y: y + dy }] });
    }
    await sleep(stepMs);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}
async function tap(page, cdp, x, y) {
    if (cdp) await cdpTouch(cdp, [x, y], [], 30);
    else await page.touchscreen.tap(x, y);
}

const CELL = {
    async ends(browser) {
        const res = {};
        for (const scheme of ["light", "dark"]) {
            const ctx = await browser.newContext(ctxOpts("390", scheme));
            try {
                const page = await ctx.newPage();
                await open(page, `s=ends${scheme === "dark" ? "&dark=1" : ""}`);
                for (const n of ["e0", "e1", "e2", "e3", "e4", "e5"]) {
                    const g = await thumbs(page, n);
                    const [a, b] = g.thumbs;
                    const ca = [a.x + a.w / 2, a.y + a.h / 2];
                    const cb = [b.x + b.w / 2, b.y + b.h / 2];
                    const r = g.root;
                    res[`${scheme}:${n}`] = {
                        root: g.root,
                        thumbW: r2(a.w),
                        gap: r2(cb[0] - ca[0]),
                        hitAtLowerCentre: await hitIndex(page, n, ...ca),
                        hitAtUpperCentre: await hitIndex(page, n, ...cb),
                        hitAtLowerOuterEdge: await hitIndex(page, n, a.x + 2, ca[1]),
                        hitLowerOut12: await hitIndex(page, n, ca[0] - 12, ca[1]),
                        hitUpperOut12: await hitIndex(page, n, cb[0] + 12, cb[1]),
                        hitLowerOut12Up20: await hitIndex(page, n, ca[0] - 12, ca[1] - 20),
                        hitUpperOut12Down20: await hitIndex(page, n, cb[0] + 12, cb[1] + 20),
                        hitMidway: await hitIndex(page, n, (ca[0] + cb[0]) / 2, ca[1]),
                        hitPastStart: await hitIndex(page, n, r.x - 1, ca[1]),
                        hitPastEnd: await hitIndex(page, n, r.x + r.w + 1, ca[1]),
                    };
                }
                res[`${scheme}:page`] = await page.evaluate(() => ({
                    scrollW: document.scrollingElement.scrollWidth,
                    clientW: document.scrollingElement.clientWidth,
                }));
            } finally {
                await ctx.close();
            }
        }
        if (engine === "chromium") {
            for (const n of ["e0", "e1", "e2", "e3", "e4"]) {
                const ctx = await browser.newContext(ctxOpts("390"));
                try {
                    const page = await ctx.newPage();
                    await open(page, "s=ends");
                    await page.evaluate((n) => document.querySelector(`[data-name="${n}"]`).scrollIntoView({ block: "center" }), n);
                    await sleep(200);
                    const cdp = await ctx.newCDPSession(page);
                    const g = await thumbs(page, n);
                    const a = g.thumbs[0];
                    const before = await model(page, n);
                    const path = [];
                    for (let i = 1; i <= 10; i++) path.push([-6 * i, 0]);
                    await cdpTouch(cdp, [a.x + a.w / 2, a.y + a.h / 2], path);
                    await sleep(300);
                    res[`drag-left-from-lower:${n}`] = { before, after: await model(page, n) };
                } finally {
                    await ctx.close();
                }
            }
        }
        return res;
    },
    async vjs(browser) {
        const res = {};
        for (const vjs of ["0", "1"]) {
            const ctx = await browser.newContext(ctxOpts("390"));
            try {
                const page = await ctx.newPage();
                await open(page, `s=vjs&vjs=${vjs}`);
                const cdp = engine === "chromium" ? await ctx.newCDPSession(page) : null;
                const steps = [];
                const g = await thumbs(page, "v0");
                const y = g.root.y + g.root.h / 2;
                const at = (f) => g.root.x + g.root.w * f;
                await tap(page, cdp, at(0.25), y);
                await sleep(400);
                steps.push({ step: "tap 25%", model: await model(page, "v0") });
                await tap(page, cdp, at(0.75), y);
                await sleep(400);
                steps.push({ step: "tap 75%", model: await model(page, "v0") });
                if (cdp) {
                    const path = [];
                    for (let i = 1; i <= 10; i++) path.push([-8 * i, 0]);
                    await cdpTouch(cdp, [at(0.5), y], path);
                    await sleep(400);
                    steps.push({ step: "drag 50% left 80px", model: await model(page, "v0") });
                }
                steps.push({ log: await logOf(page, "v0") });
                const g1 = await thumbs(page, "v1");
                await tap(page, cdp, g1.root.x + g1.root.w * 0.5, g1.root.y + g1.root.h / 2);
                await sleep(400);
                steps.push({ step: "range: tap 50%", model: await model(page, "v1") });
                await tap(page, cdp, g1.root.x + g1.root.w * 0.9, g1.root.y + g1.root.h / 2);
                await sleep(400);
                steps.push({ step: "range: tap 90%", model: await model(page, "v1") });
                res[`vjs=${vjs}`] = steps;
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
    async place(browser) {
        const res = {};
        for (const vp of ["1440", "390"]) {
            const ctx = await browser.newContext(ctxOpts(vp));
            try {
                const page = await ctx.newPage();
                await open(page, "s=place");
                await sleep(300);
                const all = await page.evaluate(() =>
                    [...document.querySelectorAll(".glass-slider[data-name]")].map((root) => {
                        const rr = root.getBoundingClientRect();
                        const t = root.querySelector(".slider-thumb");
                        const tr = t.getBoundingClientRect();
                        const fill = root.querySelector(".slider-range")?.getBoundingClientRect();
                        return {
                            name: root.dataset.name,
                            dir: root.getAttribute("dir"),
                            root: [rr.width, rr.height].map((n) => Math.round(n * 100) / 100),
                            thumb: [tr.left - rr.left, tr.top - rr.top, tr.width, tr.height].map((n) => Math.round(n * 100) / 100),
                            fill: fill ? [fill.left - rr.left, fill.right - rr.left, fill.top - rr.top, fill.bottom - rr.top].map((n) => Math.round(n * 100) / 100) : null,
                        };
                    }),
                );
                res[vp] = all;
            } finally {
                await ctx.close();
            }
        }
        return res;
    },
};

const browserType = engine === "webkit" ? webkit : chromium;
const browser = await browserType.launch({ headless: true });
const result = { engine, version: browser.version(), at: new Date().toISOString(), cells: {} };
try {
    for (const label of LABELS) {
        LABEL = label;
        for (const cell of CELLS) {
            const key = `${label} ${cell}`;
            try {
                result.cells[key] = await CELL[cell](browser);
            } catch (err) {
                result.cells[key] = { error: String(err).slice(0, 400) };
            }
            console.log(`${key}: done`);
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(result, null, 1));
}
