// probe-crit6.mjs <engine> <out.json> <name>=<url> ...
// The seventh critic's probe (2026-11-28, on v10), on Crit6.vue (/crit6.html). For each cell:
// the container's extent, the layer, body and wrapper, and what each cell is about (the Chip's
// box, the sticky row after a scroll, the focused button, the shrink-to-fit widths, the
// right-to-left strip). Chromium's 390 cell swipes by CDP touch; elsewhere a 150 px wheel.
// One browser per run, a context per cell and build, each closed in finally.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { chromium, webkit } = require("playwright");
const [engineName, out, ...specs] = process.argv.slice(2);
const builds = specs.map((s) => { const i = s.indexOf("="); return { name: s.slice(0, i), url: s.slice(i + 1) }; });
const engine = engineName === "webkit" ? webkit : chromium;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const CELLS = [
    { name: "390t", viewport: { width: 390, height: 844 }, touch: true },
    { name: "1440", viewport: { width: 1440, height: 900 }, touch: false },
];
const IDS = ["k-chip-p0", "k-chip-pad", "k-sticky", "k-focus", "k-mincontent", "k-table", "k-float", "k-abs", "k-rtl", "k-pany", "k-none", "k-shake"];
const rec = { engine: engineName, rows: [] };
const row = (r) => { rec.rows.push(r); console.log(JSON.stringify(r)); };

const state = (page, id) => page.evaluate((id) => {
    const r1 = (v) => Math.round(v * 10) / 10;
    const box = document.querySelector(`[data-testid="${id}"]`);
    const w = (el) => r1(el.getBoundingClientRect().width);
    const o = { cont: `${box.scrollWidth}/${box.clientWidth}`, sl: Math.round(box.scrollLeft) };
    o.layers = [...box.querySelectorAll(".configurator-layer")].map(w);
    o.bodies = [...box.querySelectorAll(".configurator-layer-body")].map(w);
    o.wraps = [...box.querySelectorAll(".configurator-layer-region > div")].map((el) => {
        const cs = getComputedStyle(el);
        return `${cs.overflowX}/${cs.overflowY} min ${cs.minWidth} sl ${el.scrollLeft} h ${r1(el.getBoundingClientRect().height)}`;
    });
    const chip = box.querySelector(".glass-chip");
    if (chip) {
        const c = chip.getBoundingClientRect(), b = box.getBoundingClientRect();
        o.chip = { w: r1(c.width), layoutW: chip.offsetWidth, scale: getComputedStyle(chip).scale, pastRight: r1(c.right - b.right), pastLeft: r1(b.left - c.left) };
    }
    const cut = (el) => `${el.clientWidth}/${el.scrollWidth}`;
    o.parts = [...box.querySelectorAll(".configurator-row .truncate"), ...box.querySelectorAll('[data-probe="trunc"]')].slice(0, 4).map(cut);
    const dd = box.querySelector('[data-probe="dd"]');
    if (dd) { const r = dd.getBoundingClientRect(); o.dd = `${r1(r.width)}x${r1(r.height)}`; }
    const s = box.querySelector(".segmented-tabs");
    if (s) {
        const sr = s.getBoundingClientRect();
        const a = s.querySelector(".segmented-tab[data-active]")?.getBoundingClientRect();
        const inside = a ? Math.max(0, Math.min(a.right, sr.right) - Math.max(a.left, sr.left)) : 0;
        o.strip = { w: w(s), cw: s.clientWidth, sw: s.scrollWidth, flag: s.hasAttribute("data-overflow"), ox: getComputedStyle(s).overflowX, sl: Math.round(s.scrollLeft), activeShown: a ? Math.round((inside / a.width) * 100) : null };
    }
    for (const sel of ["table", "td", "[style*='float']", "[style*='absolute']"]) {
        const el = box.querySelector(sel);
        if (el) o[sel.replace(/\W/g, "") || sel] = w(el);
    }
    return o;
}, id);

async function place(page, sel, y = 300) {
    return page.evaluate(([sel, y]) => {
        const el = document.querySelector(sel);
        const r0 = el.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + r0.top - y, behavior: "instant" });
        const r = el.getBoundingClientRect();
        return { x: r.left + Math.min(r.width, 180) / 2, y: r.top + r.height / 2 };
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
    await sleep(700);
}

const scrolls = (page, id) => page.evaluate((id) => {
    const box = document.querySelector(`[data-testid="${id}"]`);
    const s = box.querySelector(".segmented-tabs");
    const wr = box.querySelector(".configurator-layer-region > div");
    return { col: Math.round(box.scrollLeft), strip: s ? Math.round(s.scrollLeft) : null, wrap: Math.round(wr.scrollLeft), pageY: Math.round(window.scrollY) };
}, id);

// A sideways gesture begun on `target` inside cell `id`.
async function sideways(page, cdp, id, target, touch, dx = -150) {
    await place(page, `[data-testid="${id}"] ${target}`);
    // The centre of the part of the target that shows: inside the cell and inside its strip.
    // Of several matches, the one that shows most.
    const { x, y } = await page.evaluate(([id, target]) => {
        const box = document.querySelector(`[data-testid="${id}"]`);
        const shown = (el) => {
            const r = el.getBoundingClientRect();
            let l = r.left, rt = r.right;
            for (const c of [box, el.closest(".segmented-tabs")]) {
                if (!c) continue;
                const cr = c.getBoundingClientRect();
                l = Math.max(l, cr.left); rt = Math.min(rt, cr.right);
            }
            return rt - l;
        };
        const el = [...box.querySelectorAll(target)].sort((a, b) => shown(b) - shown(a))[0];
        const r = el.getBoundingClientRect();
        let l = r.left, rt = r.right;
        for (const c of [box, el.closest(".segmented-tabs")]) {
            if (!c) continue;
            const cr = c.getBoundingClientRect();
            l = Math.max(l, cr.left); rt = Math.min(rt, cr.right);
        }
        return { x: (l + rt) / 2, y: r.top + r.height / 2 };
    }, [id, target]);
    const before = await scrolls(page, id);
    if (touch) await swipe(cdp, x - dx / 4, y, x + (dx * 3) / 4, y);
    else { await page.mouse.move(x, y); await page.mouse.wheel(-dx, 0); await sleep(700); }
    const after = await scrolls(page, id);
    return { col: after.col - before.col, strip: after.strip === null ? null : after.strip - before.strip, wrap: after.wrap - before.wrap };
}

// A vertical swipe (touch) begun on `target`: how far the page moved.
async function vertical(page, cdp, id, target) {
    const { x, y } = await place(page, `[data-testid="${id}"] ${target}`, 500);
    const before = await scrolls(page, id);
    await swipe(cdp, x, y, x, y - 240);
    const after = await scrolls(page, id);
    return { pageY: after.pageY - before.pageY, col: after.col - before.col };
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
                await page.goto(b.url + "/crit6.html", { waitUntil: "load" });
                await page.evaluate(() => document.fonts.ready);
                await sleep(900);
                for (const id of IDS) row({ cell: cell.name, build: b.name, case: id, ...(await state(page, id)) });
                // The sticky row, with its scroller 150 px down.
                row({ cell: cell.name, build: b.name, case: "k-sticky scrolled", ...(await page.evaluate(() => {
                    const box = document.querySelector('[data-testid="k-sticky"]');
                    const st = box.querySelector('[data-probe="sticky"]');
                    const r1 = (v) => Math.round(v * 10) / 10;
                    const at0 = r1(st.getBoundingClientRect().top - box.getBoundingClientRect().top);
                    box.scrollTo({ top: 150, behavior: "instant" });
                    const top = r1(st.getBoundingClientRect().top - box.getBoundingClientRect().top);
                    const st2 = box.scrollTop;
                    box.scrollTo({ top: 0, behavior: "instant" });
                    return { stickyTopAtRest: at0, scrollTop: st2, stickyTopScrolled: top, position: getComputedStyle(st).position };
                })) });
                // The far button, focused from script, then by Tab from the near one.
                const focusRead = () => page.evaluate(() => {
                    const box = document.querySelector('[data-testid="k-focus"]');
                    const wr = box.querySelector(".configurator-layer-region > div");
                    const body = box.querySelector(".configurator-layer-body");
                    const layer = box.querySelector(".configurator-layer");
                    const far = box.querySelector('[data-probe="far"]');
                    const r1 = (v) => Math.round(v * 10) / 10;
                    const fr = far.getBoundingClientRect(), br = box.getBoundingClientRect();
                    return { active: document.activeElement === far, colSL: Math.round(box.scrollLeft), wrapSL: Math.round(wr.scrollLeft), bodyShift: r1(body.getBoundingClientRect().left - layer.getBoundingClientRect().left), farShown: fr.right <= br.right + 0.5 && fr.left >= br.left - 0.5 };
                });
                const resetFocus = () => page.evaluate(() => {
                    const box = document.querySelector('[data-testid="k-focus"]');
                    document.activeElement?.blur();
                    box.scrollTo({ left: 0, behavior: "instant" });
                    box.querySelector(".configurator-layer-region > div").scrollLeft = 0;
                });
                await place(page, '[data-testid="k-focus"]');
                await page.evaluate(() => document.querySelector('[data-testid="k-focus"] [data-probe="far"]').focus());
                await sleep(600);
                row({ cell: cell.name, build: b.name, case: "k-focus by script", ...(await focusRead()) });
                await resetFocus();
                await page.evaluate(() => document.querySelector('[data-testid="k-focus"] [data-probe="near"]').focus());
                await page.keyboard.press("Tab");
                await sleep(600);
                row({ cell: cell.name, build: b.name, case: "k-focus by Tab", ...(await focusRead()) });
                await resetFocus();
                // The well shaken as keyframes.js's `shake` preset moves it (its keyframes,
                // over 1000 ms), the scroller read in every frame.
                await place(page, '[data-testid="k-shake"]');
                row({ cell: cell.name, build: b.name, case: "k-shake frames", ...(await page.evaluate(() => new Promise((done) => {
                    const port = document.querySelector('[data-testid="k-shake"]');
                    const well = port.querySelector('[data-probe="well"]');
                    const layer = port.querySelector(".configurator-layer");
                    const kf = [
                        { offset: 0, transform: "translateX(0)" }, { offset: 0.08, transform: "translateX(-10px)" },
                        { offset: 0.25, transform: "translateX(10px)" }, { offset: 0.41, transform: "translateX(-10px)" },
                        { offset: 0.58, transform: "translateX(10px)" }, { offset: 0.75, transform: "translateX(-5px)" },
                        { offset: 0.92, transform: "translateX(5px)" }, { offset: 1, transform: "translateX(0)" },
                    ];
                    const anim = well.animate(kf, { duration: 1000 });
                    const range = [], past = [];
                    const tick = () => {
                        range.push(port.scrollWidth - port.clientWidth);
                        past.push(Math.round((well.getBoundingClientRect().right - layer.getBoundingClientRect().right) * 10) / 10);
                        if (anim.playState !== "finished") requestAnimationFrame(tick);
                        else done({ frames: range.length, maxRange: Math.max(...range), framesWithRange: range.filter((r) => r > 0).length, maxPastLayer: Math.max(...past), endRange: port.scrollWidth - port.clientWidth, sl: port.scrollLeft });
                    };
                    requestAnimationFrame(tick);
                }))) });
                // Gestures.
                const cdp = touch ? await context.newCDPSession(page) : null;
                const g = {};
                g.chipP0 = await sideways(page, cdp, "k-chip-p0", ".configurator-layer-header", touch);
                g.chipPad = await sideways(page, cdp, "k-chip-pad", ".configurator-layer-header", touch);
                g.rtlBox = await sideways(page, cdp, "k-rtl", ".configurator-layer-body > div", touch, 150);
                g.rtlStrip = await sideways(page, cdp, "k-rtl", ".segmented-tab:not([data-active])", touch, -150);
                if (touch) {
                    g.panyV = await vertical(page, cdp, "k-pany", '[data-probe="row"]');
                    g.noneV = await vertical(page, cdp, "k-none", '[data-probe="row"]');
                }
                row({ cell: cell.name, build: b.name, case: "gestures", by: touch ? "touch" : "wheel", ...g });
                row({ cell: cell.name, build: b.name, case: "errors", errors });
            } finally {
                await context.close();
            }
        }
    }
} finally {
    await browser.close();
}
writeFileSync(out, JSON.stringify(rec, null, 1));
