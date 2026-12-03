// probe.mjs, round 2: the ports rows' witnesses, read off one built page per build.
//
//   node probe.mjs <engine> <port> <out.json> <label:cell,cell;label:cell...> [variant]
//
// <port> serves every build under /<label>/ (serve.mjs). One browser per run, a new
// context per cell, each context and the browser closed in finally. variant
// "no-scroll-timeline" launches Chromium with scroll timelines disabled (row 51's
// engine). Viewports: 1440 x 900 with a mouse; 390 x 844 (and 360, 430 where a cell
// reads overflow) with isMobile and hasTouch; light and dark; Reduce Motion where a
// cell is a motion. Each row's verdict is GREEN when the row's claim holds on that build.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [engine, port, out, spec, variant] = process.argv.slice(2);
if (!engine || !port || !out || !spec) {
    console.error("usage: node probe.mjs <chromium|webkit> <port> <out.json> <label:cells;...> [variant]");
    process.exit(2);
}
const PLAN = spec.split(";").map((p) => {
    const [label, cells] = p.split(":");
    return { label, cells: cells.split(",") };
});
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function contextOptions(vp, scheme, motion, forced) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (forced) base.forcedColors = "active";
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    const width = Number(vp);
    return { ...base, viewport: { width, height: width === 844 ? 390 : 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA };
}

let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?pt=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
}

const lin = (c) => {
    c /= 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100;
};
// One page pixel (CSS coordinates) off a screenshot of a small clip around it.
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

async function chipReading(page, sel) {
    const geo = await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        const r = el.getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(el);
        const t = range.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
            box: [r.left, r.top, r.width, r.height],
            text: [t.left, t.top, t.width, t.height],
            bg: cs.backgroundColor,
            border: cs.borderTopColor,
            borderW: cs.borderTopWidth,
        };
    }, sel);
    const [x, y, w, h] = geo.box;
    const png = PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: h } }));
    const k = png.width / w;
    const px = (i, j) => {
        const o = (j * png.width + i) * 4;
        return [png.data[o], png.data[o + 1], png.data[o + 2]];
    };
    const counts = new Map();
    const inset = Math.round(Math.min(w, h) * 0.3 * k);
    const [tx, ty, tw, th] = geo.text;
    for (let j = Math.round(4 * k); j < png.height - Math.round(4 * k); j++)
        for (let i = inset; i < png.width - inset; i++) {
            const gx = x + i / k;
            const gy = y + j / k;
            if (gx >= tx - 1 && gx <= tx + tw + 1 && gy >= ty - 1 && gy <= ty + th + 1) continue;
            const key = px(i, j).map((v) => v >> 2).join(",");
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
    const [fillKey] = [...counts.entries()].sort((a, b) => b[1] - a[1])[0] ?? ["0,0,0"];
    const fill = fillKey.split(",").map((v) => Number(v) * 4 + 2);
    let best = 1;
    for (let j = Math.max(0, Math.round((ty - y) * k)); j < Math.min(png.height, Math.round((ty - y + th) * k)); j++)
        for (let i = Math.max(0, Math.round((tx - x) * k)); i < Math.min(png.width, Math.round((tx - x + tw) * k)); i++)
            best = Math.max(best, contrast(px(i, j), fill));
    return { fill, contrast: best, bg: geo.bg, border: geo.border, borderW: geo.borderW };
}

const readRotate = () => {
    const el = document.querySelector('[data-k="sel"] svg');
    return el ? getComputedStyle(el).rotate : null;
};

// Each cell returns its readings and a verdict for the row it witnesses.
const cells = {
    // ── row 44 ──
    async "chevron-popover"(page) {
        await open(page, "s=chevron&host=popover");
        await page.waitForSelector('[data-k="sel"] svg');
        await sleep(900);
        const rotate = await page.evaluate(readRotate);
        return { rotate, verdict: rotate === "none" || rotate === "0deg" ? "GREEN" : "RED" };
    },
    async "chevron-sheet"(page) {
        await open(page, "s=chevron&host=sheet");
        await page.waitForSelector('[data-k="sel"] svg');
        await sleep(1300);
        const rotate = await page.evaluate(readRotate);
        return { rotate, verdict: rotate === "none" || rotate === "0deg" ? "GREEN" : "RED" };
    },
    // ── row 52a: the caret turns 0 to 180 with no dip and no frame past its rest ──
    async "chevron-open"(page, { vp, motion }) {
        await open(page, "s=chevron&host=none");
        await page.waitForSelector('[data-k="sel"] svg');
        await sleep(500);
        await page.evaluate(() => {
            window.__rot = [];
            const el = document.querySelector('[data-k="sel"] svg');
            const faces = [...el.querySelectorAll("[data-face]")];
            const t0 = performance.now();
            const tick = () => {
                window.__rot.push({
                    t: Math.round(performance.now() - t0),
                    rotate: getComputedStyle(el).rotate,
                    faces: faces.map((f) => Number(getComputedStyle(f).opacity)),
                });
                if (performance.now() - t0 < 1000) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });
        const b = await page.locator('[data-k="sel"]').boundingBox();
        if (vp !== "1440") await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
        else await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
        await sleep(1100);
        const frames = await page.evaluate(() => window.__rot);
        const deg = (r) => (r === "none" ? 0 : parseFloat(r));
        const angles = frames.map((f) => deg(f.rotate));
        const last = angles[angles.length - 1];
        const peak = Math.max(...angles);
        const dip = Math.min(...angles);
        const moving = angles.filter((a) => a > 0.5 && a < 179.5).length;
        if (motion === "reduce") {
            const face = frames.map((f) => f.faces[1]);
            const steps = face.slice(1).map((v, i) => Math.abs(v - face[i]));
            const maxStep = Math.max(0, ...steps);
            const green = peak === 0 && face[face.length - 1] === 1 && maxStep < 1;
            return { frames: frames.length, peak, turnedFaceEnd: face[face.length - 1], maxStep: Math.round(maxStep * 100) / 100, verdict: green ? "GREEN" : "RED" };
        }
        const green = Math.abs(last - 180) < 0.5 && peak <= 180.5 && dip >= -0.5 && moving >= 2;
        return {
            frames: frames.length,
            peak: Math.round(peak * 10) / 10,
            dip: Math.round(dip * 10) / 10,
            last,
            movingFrames: moving,
            path: angles.filter((_, i) => i % 2 === 0).slice(0, 24).map((a) => Math.round(a)),
            verdict: green ? "GREEN" : "RED",
        };
    },
    // ── row 45 ──
    async floors(page, { vp }) {
        await open(page, "s=floors");
        await sleep(300);
        const box = await page.evaluate(() => {
            const h = (sel) => Math.round(document.querySelector(sel).getBoundingClientRect().height * 10) / 10;
            return { trigger: h('[data-slot="select-trigger"]'), field: h('[data-slot="command-input"]'), coarse: matchMedia("(pointer: coarse)").matches };
        });
        // At 1440 the floor adds nothing: the trigger keeps its h-8 and the field stays under
        // 44 (32 on 11.1.x, where the dense token sets it; 38 inside rc.3's own rim).
        const green = vp === "1440" ? box.trigger === 32 && box.field < 44 : box.trigger >= 44 && box.field >= 44;
        return { ...box, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 52b (a new default) and row 59 ──
    async chip(page) {
        await open(page, "s=chip");
        await sleep(500);
        const on = await chipReading(page, '[data-k="on"]');
        const off = await chipReading(page, '[data-k="off"]');
        // the 11.2.0 default: a 20% fill with a 55% rim; the label keeps 4.5:1
        const green = /20%|0\.2\b/.test(on.bg) || on.bg.includes("0.2)");
        return { on, off, verdict: on.contrast >= 4.5 ? "GREEN" : "RED", is20: green };
    },
    // ── row 47: under a half-scale ancestor the pill is its tab's layout size, and the
    //    first placement lands with no glide ──
    async indicator(page) {
        await open(page, "s=indicator");
        await sleep(1000);
        const r = await page.evaluate(() => {
            const read = (k) => {
                const root = document.querySelector(`[data-k="${k}"]`);
                const ind = root.querySelector(".segmented-indicator");
                const sel = root.querySelector('[aria-checked="true"], [aria-selected="true"], [data-state="on"], [aria-pressed="true"]');
                return { ind: ind.offsetWidth, tab: sel ? sel.offsetWidth : null, indX: ind.style.translate, tabX: sel ? sel.offsetLeft : null };
            };
            return { plain: read("plain"), half: read("half"), frames: window.__pt.marks.frames.slice(0, 8) };
        });
        const okHalf = r.half.tab != null && Math.abs(r.half.ind - r.half.tab) <= 1;
        const firstW = r.frames.length ? parseFloat(r.frames[0].w) : NaN;
        const lastW = r.frames.length ? parseFloat(r.frames[r.frames.length - 1].w) : NaN;
        const landsFirst = Math.abs(firstW - lastW) <= 1;
        return { ...r, okHalf, landsFirst, verdict: okHalf && landsFirst ? "GREEN" : "RED" };
    },
    // ── row 48: a force-mounted closed region plays nothing on mount ──
    async disclosure(page) {
        await open(page, "s=disclosure");
        await page.evaluate(() => {
            window.__anim = [];
            document.addEventListener("animationstart", (e) => window.__anim.push({ name: e.animationName, k: e.target.getAttribute?.("data-k") }), true);
        });
        await page.evaluate(() => window.__ptMount());
        await sleep(50);
        const atMount = await page.evaluate(() => {
            const el = document.querySelector('[data-k="region"]');
            return el ? { state: el.getAttribute("data-state"), name: getComputedStyle(el).animationName, running: el.getAnimations().map((a) => a.animationName ?? a.constructor.name) } : null;
        });
        await sleep(800);
        const started = await page.evaluate(() => window.__anim.filter((a) => a.k === "region"));
        const green = atMount && atMount.name === "none" && started.length === 0;
        return { atMount, started, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 51: with no scroll timeline the run's start corner rests, uncut, at scroll 0 ──
    async "dock-cap"(page) {
        await open(page, "s=dock-cap");
        await sleep(1200);
        const read = (to) =>
            page.evaluate(async (to) => {
                const run = document.querySelector('[data-k="dock"] .dock-run.is-active');
                run.scrollLeft = to === "end" ? run.scrollWidth : 0;
                await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                const cs = getComputedStyle(run);
                return { at: to, scrollLeft: Math.round(run.scrollLeft), start: cs.borderStartStartRadius, end: cs.borderStartEndRadius };
            }, to);
        const meta = await page.evaluate(() => ({
            timeline: CSS.supports("animation-timeline: --dock-run"),
            fits: document.querySelector('[data-k="dock"]').hasAttribute("data-run-fits"),
        }));
        const start = await read("start");
        const endPos = await read("end");
        // a flush edge rests uncut, as an engine with scroll timelines paints it: the
        // leading corner at scroll 0 and the trailing corner at the end
        const green = parseFloat(start.start) === 0 && parseFloat(endPos.end) === 0;
        return { ...meta, start, endPos, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 53: a static plate's edge is the dock's own hairline ──
    async "dock-static"(page) {
        await open(page, "s=dock-static");
        await sleep(900);
        const r = await page.evaluate(() => {
            const edge = (k) => getComputedStyle(document.querySelector(`[data-k="${k}"] .dock-plate`)).borderTopColor;
            const tok = (k) => getComputedStyle(document.querySelector(`[data-k="${k}"]`)).color;
            return { staticEdge: edge("static"), liveEdge: edge("live"), dock: tok("tok-dock"), floating: tok("tok-floating") };
        });
        return { ...r, verdict: r.staticEdge === r.dock ? "GREEN" : r.staticEdge === r.floating ? "RED" : "OTHER" };
    },
    // ── row 54: the run mark never travels into a pager; a capsule a host sets in a dock
    //    keeps its fill whole ──
    async "dock-pager"(page) {
        await open(page, "s=dock-pager&n=5");
        await sleep(1200);
        const r = await page.evaluate(() => {
            const pager = document.querySelector('[data-k="pager"]').getBoundingClientRect();
            const marks = [...document.querySelectorAll('[data-k="dock"] .dock-run-mark')].map((m) => {
                const b = m.getBoundingClientRect();
                return { x: b.x, w: b.width, op: getComputedStyle(m).opacity, inPager: b.x >= pager.x - 1 && b.right <= pager.right + 1 && b.width > 0 };
            });
            const chip = document.querySelector('[data-k="dock-chip"]');
            const dots = [...document.querySelectorAll('[data-k="pager"] .pager-dot')].map((d) => Math.round(d.getBoundingClientRect().width * 10) / 10);
            return { marks, chipClip: getComputedStyle(chip).backgroundClip, pagerW: Math.round(pager.width * 10) / 10, dots };
        });
        const markInPager = r.marks.some((m) => m.inPager && m.op !== "0");
        const green = !markInPager && r.chipClip !== "content-box";
        return { ...r, markInPager, verdict: green ? "GREEN" : "RED" };
    },
    // ── rows 54 and 176: a long pager in a narrow row: its box inside the row, no page
    //    scroll, each target centred on its pip ──
    async "pager-row"(page, { vp }) {
        const width = vp === "1440" ? 300 : Number(vp) - 80;
        await open(page, `s=pager-row&n=12&w=${width}&ring=1`);
        await sleep(900);
        const r = await page.evaluate(() => {
            const row = document.querySelector('[data-k="row"]').getBoundingClientRect();
            const pager = document.querySelector('[data-k="pager"]');
            const pb = pager.getBoundingClientRect();
            const dots = [...pager.querySelectorAll(".pager-dot")].map((d) => d.getBoundingClientRect());
            const pips = [...pager.querySelectorAll(".goo-dot")].map((d) => d.getBoundingClientRect());
            const drift = dots.map((d, i) => Math.abs(d.x + d.width / 2 - (pips[i].x + pips[i].width / 2)));
            const de = document.documentElement;
            return {
                rowRight: Math.round(row.right),
                pagerRight: Math.round(pb.right),
                pagerW: Math.round(pb.width),
                pipsSpan: [Math.round(pips[0].x), Math.round(pips[pips.length - 1].right)],
                dotW: Math.round(dots[0].width * 10) / 10,
                maxDrift: Math.round(Math.max(...drift) * 10) / 10,
                pageScroll: de.scrollWidth - de.clientWidth,
            };
        });
        const inside = r.pagerRight <= r.rowRight + 0.5 && r.pipsSpan[1] <= r.rowRight + 0.5;
        const green = inside && r.pageScroll === 0 && r.maxDrift <= 0.5;
        return { ...r, inside, verdict: green ? "GREEN" : "RED" };
    },
    // ── rows 54 and 57: a pager its host sizes narrower than its cells keeps each target
    //    on its pip, its pips inside its box, and its end dots whole ──
    async "pager-sized"(page, { vp }) {
        const width = vp === "1440" ? 200 : 260;
        const out = {};
        for (const end of ["0", "1"]) {
            await open(page, `s=pager-sized&n=12&w=${width}&end=${end}`);
            await sleep(900);
            const g = await page.evaluate(() => {
                const pager = document.querySelector('[data-k="pager"]');
                const pb = pager.getBoundingClientRect();
                const dots = [...pager.querySelectorAll(".pager-dot")].map((d) => d.getBoundingClientRect());
                const pips = [...pager.querySelectorAll(".goo-dot")].map((d) => d.getBoundingClientRect());
                const drift = dots.map((d, i) => Math.abs(d.x + d.width / 2 - (pips[i].x + pips[i].width / 2)));
                const body = pager.querySelector(".goo-body").getBoundingClientRect();
                const act = pager.querySelector(".pager-dot[data-active]").getBoundingClientRect();
                return {
                    rail: [Math.round(pb.left), Math.round(pb.right)],
                    pips: [Math.round(pips[0].left + pips[0].width / 2 - 6), Math.round(pips[pips.length - 1].left + pips[pips.length - 1].width / 2 + 6)],
                    maxDrift: Math.round(Math.max(...drift) * 10) / 10,
                    cell: Math.round(dots[0].width * 10) / 10,
                    worm: [Math.round((body.x + body.width / 2) * 10) / 10, Math.round((act.x + act.width / 2) * 10) / 10],
                    cx: act.x + act.width / 2,
                    cy: act.y + act.height / 2,
                };
            });
            const R = 9;
            const at = await pixels(page, g.cx - R, g.cy - R, 2 * R, 2 * R);
            const bg = at(g.cx - R + 0.5, g.cy - R + 0.5);
            let left = 0, right = 0;
            for (let yy = -5; yy <= 5; yy += 0.5)
                for (let xx = 0.5; xx <= 5.5; xx += 0.5) {
                    if (contrast(at(g.cx - xx, g.cy + yy), bg) > 1.5) left++;
                    if (contrast(at(g.cx + xx, g.cy + yy), bg) > 1.5) right++;
                }
            delete g.cx;
            delete g.cy;
            out[end === "0" ? "first" : "last"] = { ...g, left, right, balance: Math.round((Math.min(left, right) / Math.max(1, left, right)) * 100) / 100 };
        }
        const ok = (o) => o.rail[1] - o.rail[0] <= width + 0.5 && o.pips[0] >= o.rail[0] - 0.5 && o.pips[1] <= o.rail[1] + 0.5 && o.maxDrift <= 0.5 && o.balance >= 0.8 && Math.abs(o.worm[0] - o.worm[1]) <= 1;
        return { width, ...out, verdict: ok(out.first) && ok(out.last) ? "GREEN" : "RED" };
    },
    // ── row 57: a ring-off pager's active end dot is a whole disc ──
    async "pager-bare"(page) {
        const out = {};
        for (const end of ["0", "1"]) {
            await open(page, `s=pager-bare&n=5&end=${end}`);
            await sleep(900);
            const g = await page.evaluate(() => {
                const pager = document.querySelector('[data-k="pager"]');
                const dot = pager.querySelector('.pager-dot[data-active]');
                const b = dot.getBoundingClientRect();
                return { cx: b.x + b.width / 2, cy: b.y + b.height / 2, contain: getComputedStyle(pager.querySelector(".pager-worm-layer")).contain };
            });
            const R = 9;
            const at = await pixels(page, g.cx - R, g.cy - R, 2 * R, 2 * R);
            const bg = at(g.cx - R + 0.5, g.cy - R + 0.5);
            let left = 0, right = 0;
            for (let yy = -6; yy <= 6; yy += 0.5)
                for (let xx = 0.5; xx <= 6.5; xx += 0.5) {
                    if (contrast(at(g.cx - xx, g.cy + yy), bg) > 1.5) left++;
                    if (contrast(at(g.cx + xx, g.cy + yy), bg) > 1.5) right++;
                }
            out[end === "0" ? "first" : "last"] = { left, right, contain: g.contain, balance: Math.round((Math.min(left, right) / Math.max(1, left, right)) * 100) / 100 };
        }
        const green = out.first.balance >= 0.85 && out.last.balance >= 0.85;
        return { ...out, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 60: a compact door takes a press 5px past its painted edge on a coarse
    //    pointer, and the page and the run gain no scroll width ──
    async "dock-compact"(page, { vp }) {
        await open(page, "s=dock-compact");
        await sleep(1000);
        const r = await page.evaluate(() => {
            const door = document.querySelector('[data-k="door"]');
            const b = door.getBoundingClientRect();
            const hit = document.elementFromPoint(b.left - 3, b.top + b.height / 2);
            const hitBelow = document.elementFromPoint(b.left + b.width / 2, b.bottom + 4);
            const run = document.querySelector('[data-k="dock"] .dock-run.is-active');
            const de = document.documentElement;
            return {
                door: [Math.round(b.width * 10) / 10, Math.round(b.height * 10) / 10],
                sideHit: !!hit?.closest('[data-k="door"]'),
                belowHit: !!hitBelow?.closest('[data-k="door"]'),
                run: run ? [run.scrollWidth, run.clientWidth] : null,
                page: [de.scrollWidth, de.clientWidth],
                coarse: matchMedia("(pointer: coarse)").matches,
            };
        });
        const small = r.door[0] < 44 || r.door[1] < 44;
        const green = vp === "1440" ? true : !small || r.sideHit || r.belowHit;
        return { ...r, small, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 60: the slop adds no scroll width to a run that scrolls, and the first
    //    and last doors' slop is read against the run's own box ──
    async "dock-compact-run"(page) {
        await open(page, "s=dock-compact-run");
        await sleep(1000);
        const read = () =>
            page.evaluate(() => {
                const run = document.querySelector('[data-k="dock"] .dock-run.is-active') ?? document.querySelector('[data-k="dock"] .dock-run');
                const door = document.querySelector('[data-k="first"]');
                const after = getComputedStyle(door, "::after");
                const de = document.documentElement;
                return {
                    run: run ? [run.scrollWidth, run.clientWidth] : null,
                    page: de.scrollWidth - de.clientWidth,
                    door: [Math.round(door.getBoundingClientRect().width * 10) / 10, Math.round(door.getBoundingClientRect().height * 10) / 10],
                    slop: [after.width, after.height],
                };
            });
        const withSlop = await read();
        await page.addStyleTag({ content: ".dock-icon-button--compact::after { display: none !important; }" });
        await sleep(200);
        const without = await read();
        const added = withSlop.run && without.run ? withSlop.run[0] - without.run[0] : null;
        return { withSlop, without, added, verdict: added === 0 && withSlop.page === without.page ? "GREEN" : "RED" };
    },
    // ── row 54: a long pager in a dock seat at a phone's width: the pager inside the
    //    dock's plate, the page with no added scroll ──
    async "pager-dock"(page) {
        await open(page, "s=pager-dock&n=12");
        await sleep(1200);
        const r = await page.evaluate(() => {
            const plate = (document.querySelector('[data-k="dock"] .dock-plate') ?? document.querySelector('[data-k="dock"]')).getBoundingClientRect();
            const pager = document.querySelector('[data-k="pager"]').getBoundingClientRect();
            const dots = [...document.querySelectorAll('[data-k="pager"] .pager-dot')].map((d) => d.getBoundingClientRect());
            const pips = [...document.querySelectorAll('[data-k="pager"] .goo-dot')].map((d) => d.getBoundingClientRect());
            const drift = dots.map((d, i) => Math.abs(d.x + d.width / 2 - (pips[i].x + pips[i].width / 2)));
            const de = document.documentElement;
            return {
                plate: [Math.round(plate.left), Math.round(plate.right)],
                pager: [Math.round(pager.left), Math.round(pager.right)],
                dotW: Math.round(dots[0].width * 10) / 10,
                maxDrift: Math.round(Math.max(...drift) * 10) / 10,
                page: de.scrollWidth - de.clientWidth,
                vw: de.clientWidth,
            };
        });
        const inside = r.pager[0] >= r.plate[0] - 0.5 && r.pager[1] <= r.plate[1] + 0.5 && r.plate[1] <= r.vw + 0.5;
        return { ...r, inside, verdict: inside && r.page === 0 && r.maxDrift <= 0.5 ? "GREEN" : "RED" };
    },
    // ── row 61 ──
    async aurora(page) {
        await open(page, "s=aurora");
        await sleep(800);
        const r = await page.evaluate(() => {
            const g = document.querySelector(".aurora-placeholder[data-aurora-ground-active]") ?? document.querySelector(".aurora-placeholder");
            const cs = getComputedStyle(g);
            return { image: cs.backgroundImage.slice(0, 90), layers: (cs.backgroundImage.match(/radial-gradient/g) ?? []).length, color: cs.backgroundColor, varLen: (g.style.getPropertyValue("--aurora-ground-image") || "").length };
        });
        return { ...r, verdict: r.layers > 0 ? "GREEN" : "RED" };
    },
    // ── row 62 ──
    async paper(page) {
        await open(page, "s=paper");
        await sleep(400);
        const r = await page.evaluate(() => {
            const bg = (k) => getComputedStyle(document.querySelector(`[data-k="${k}"]`)).backgroundImage;
            return { own: bg("grid-own").slice(0, 120), root: bg("grid-root").slice(0, 120), differ: bg("grid-own") !== bg("grid-root"), painted: bg("grid-root") !== "none" };
        });
        return { ...r, verdict: r.differ && r.painted ? "GREEN" : "RED" };
    },
    // ── row 146: the focused end of a range rings, a single thumb does not, and under
    //    forced colours the ring is a system colour ──
    async "range-ring"(page, { forced }) {
        await open(page, "s=range-ring");
        await sleep(500);
        await page.locator('[data-k="before"]').focus();
        const read = () =>
            page.evaluate(() => {
                const thumbs = [...document.querySelectorAll('[data-k="range"] [role="slider"]')];
                const one = document.querySelector('[data-k="single"] [role="slider"]');
                const o = (el) => {
                    const cs = getComputedStyle(el);
                    return { style: cs.outlineStyle, width: cs.outlineWidth, color: cs.outlineColor, offset: cs.outlineOffset };
                };
                const a = document.activeElement;
                return { focused: thumbs.indexOf(a) >= 0 ? thumbs.indexOf(a) : a === one ? "single" : a?.tagName, ends: thumbs.map(o), single: o(one) };
            });
        await page.keyboard.press("Tab");
        await sleep(150);
        const first = await read();
        let contrast0 = null;
        if (!forced) {
            const box = await page.evaluate(() => {
                const t = document.querySelectorAll('[data-k="range"] [role="slider"]')[0].getBoundingClientRect();
                return { cx: t.x + t.width / 2, top: t.y };
            });
            const at = await pixels(page, box.cx - 12, box.top - 14, 24, 28);
            const ring = at(box.cx, box.top - 3);
            const ground = at(box.cx, box.top - 10);
            contrast0 = { ring, ground, ratio: contrast(ring, ground) };
        }
        await page.keyboard.press("Tab");
        await sleep(150);
        const second = await read();
        await page.keyboard.press("Tab");
        await sleep(150);
        const third = await read();
        const ringed = (o) => o.style !== "none" && parseFloat(o.width) > 0;
        const green =
            first.focused === 0 && ringed(first.ends[0]) && !ringed(first.ends[1]) &&
            second.focused === 1 && ringed(second.ends[1]) && !ringed(second.ends[0]) &&
            third.focused === "single" && !ringed(third.single) &&
            (forced || contrast0.ratio >= 3);
        return { first, second, third, contrast0, verdict: green ? "GREEN" : "RED" };
    },
    async "command-ring"(page, { forced }) {
        await open(page, "s=command-ring");
        await sleep(500);
        await page.locator('[data-k="before"]').focus();
        await page.keyboard.press("Tab");
        await sleep(150);
        const r = await page.evaluate(() => {
            const input = document.querySelector('[data-slot="command-input"]');
            const wrap = document.querySelector('[data-slot="command-input-wrapper"]');
            const plate = document.querySelector('[data-k="cmd"]').getBoundingClientRect();
            const w = wrap.getBoundingClientRect();
            const after = getComputedStyle(wrap, "::after");
            return {
                focused: document.activeElement === input,
                focusVisible: input.matches(":focus-visible"),
                after: { content: after.content, style: after.outlineStyle, width: after.outlineWidth, color: after.outlineColor, inset: [after.top, after.left] },
                input: getComputedStyle(input).outlineStyle,
                wrap: [w.x, w.y, w.width, w.height],
                plate: [plate.x, plate.y, plate.width, plate.height],
            };
        });
        let ratio = null;
        if (!forced && r.after.style !== "none") {
            const [x, y, wd] = r.wrap;
            const at = await pixels(page, x + wd / 2 - 10, y, 20, 20);
            const ring = at(x + wd / 2, y + 5);
            const ground = at(x + wd / 2, y + 1.5);
            ratio = { ring, ground, ratio: contrast(ring, ground) };
        }
        const shown = r.focused && r.after.style !== "none" && parseFloat(r.after.width) > 0;
        const inside = r.wrap[1] >= r.plate[1] - 0.5;
        const green = shown && inside && (forced || (ratio && ratio.ratio >= 3));
        return { ...r, ratio, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 146 in the dialog: the palette's row draws the field's ring inside the plate ──
    async "palette-ring"(page, { forced }) {
        await open(page, "s=palette-ring");
        await sleep(400);
        await page.locator('[data-k="before"]').focus();
        await page.keyboard.press("Enter");
        await sleep(1000);
        const r = await page.evaluate(() => {
            const input = document.querySelector('[data-slot="command-input"]');
            const wrap = document.querySelector('[data-slot="command-input-wrapper"]');
            const plate = document.querySelector(".command-dialog__content").getBoundingClientRect();
            const w = wrap.getBoundingClientRect();
            const after = getComputedStyle(wrap, "::after");
            return {
                register: wrap.dataset.register ?? null,
                focused: document.activeElement === input,
                focusVisible: input.matches(":focus-visible"),
                after: { content: after.content, style: after.outlineStyle, width: after.outlineWidth, color: after.outlineColor, inset: [after.top, after.left] },
                wrapOutline: getComputedStyle(wrap).outlineStyle,
                wrap: [w.x, w.y, w.width, w.height],
                plate: [plate.x, plate.y, plate.width, plate.height],
            };
        });
        let ratio = null;
        if (!forced && r.after.style !== "none") {
            const [x, y, wd] = r.wrap;
            const at = await pixels(page, x + wd / 2 - 10, y, 20, 20);
            const ring = at(x + wd / 2, y + 5);
            const outer = at(x + wd / 2, y + 1.5);
            const inner = at(x + wd / 2, y + 8.5);
            ratio = { ring, outer, inner, outerRatio: contrast(ring, outer), innerRatio: contrast(ring, inner) };
            ratio.ratio = Math.min(ratio.outerRatio, ratio.innerRatio);
        }
        const shown = r.focused && r.after.style !== "none" && parseFloat(r.after.width) > 0;
        const inside = r.wrap[1] >= r.plate[1] - 0.5 && r.wrap[0] >= r.plate[0] - 0.5;
        const green = shown && inside && (forced || (ratio && ratio.ratio >= 3));
        return { ...r, ratio, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 176: the Carousel's dots are 44px targets on a coarse pointer, inside the page ──
    async carousel(page, { vp }) {
        await open(page, "s=carousel");
        await sleep(900);
        const r = await page.evaluate(() => {
            const dots = [...document.querySelectorAll('[data-k="pager"] .pager-dot')].map((d) => {
                const b = d.getBoundingClientRect();
                return [Math.round(b.width * 10) / 10, Math.round(b.height * 10) / 10];
            });
            const p = document.querySelector('[data-k="pager"]').getBoundingClientRect();
            const de = document.documentElement;
            return { dots, pager: [Math.round(p.x), Math.round(p.right)], page: de.scrollWidth - de.clientWidth, vw: de.clientWidth };
        });
        const min = vp === "1440" ? 24 : 44;
        const green = r.dots.every(([w, h]) => w >= min - 0.5 && h >= min - 0.5) && r.page === 0 && r.pager[0] >= 0 && r.pager[1] <= r.vw;
        return { ...r, verdict: green ? "GREEN" : "RED" };
    },
    // ── row 64 (a): a dock whose popover closes with the pointer resting on it stays open ──
    async "dock-rest"(page) {
        await open(page, "s=dock-rest");
        await sleep(800);
        const dock = await page.locator('[data-k="dock"]').boundingBox();
        await page.mouse.move(dock.x + dock.width / 2, dock.y + dock.height / 2, { steps: 4 });
        await sleep(900);
        const t = await page.locator('[data-k="pop-trigger"]').boundingBox();
        await page.mouse.move(t.x + t.width / 2, t.y + t.height / 2, { steps: 3 });
        await page.mouse.click(t.x + t.width / 2, t.y + t.height / 2);
        await sleep(700);
        const opened = await page.evaluate(() => !!document.querySelector('[data-k="pop-body"]'));
        const before = await page.evaluate(() => document.querySelector('[data-k="dock"]').className);
        await page.evaluate(() => window.__ptClose());
        const t0 = Date.now();
        const states = [];
        while (Date.now() - t0 < 8500) {
            await sleep(500);
            states.push(await page.evaluate(() => document.querySelector('[data-k="dock"]').classList.contains("expanded")));
        }
        const pointerInside = await page.evaluate(() => document.querySelector('[data-k="dock"]').matches(":hover"));
        const folded = states.indexOf(false);
        return { opened, before, pointerInside, states: states.map((v) => (v ? 1 : 0)).join(""), foldedAtMs: folded < 0 ? null : (folded + 1) * 500, verdict: folded < 0 ? "GREEN" : "RED" };
    },
    // ── row 64 (b): the hover note's keyboard path ──
    async "hover-note"(page) {
        await open(page, "s=hover-note");
        await sleep(400);
        await page.locator('[data-k="before"]').focus();
        const where = () => page.evaluate(() => ({ k: document.activeElement?.getAttribute("data-k") ?? document.activeElement?.tagName, note: !!document.querySelector('[data-k="note-link"]') }));
        const path = [];
        for (const key of ["Tab", "Tab", "Tab", "Shift+Tab", "Shift+Tab"]) {
            await page.keyboard.press(key);
            await sleep(450);
            path.push({ key, ...(await where()) });
        }
        const reached = path.some((p) => p.k === "note-link");
        return { path, reached, verdict: reached ? "GREEN" : "RED" };
    },
    // ── row 64 (c): what a glass Sheet samples ──
    async "sheet-sample"(page) {
        await open(page, "s=sheet-sample");
        await sleep(1300);
        const r = await page.evaluate(() => {
            const sheet = document.querySelector('[data-slot="sheet-content"]');
            const all = [sheet, ...sheet.querySelectorAll("*")];
            const out = [];
            for (const el of all) {
                for (const pseudo of [null, "::before", "::after"]) {
                    const cs = getComputedStyle(el, pseudo);
                    const bf = cs.backdropFilter || cs.webkitBackdropFilter;
                    if (bf && bf !== "none" && (pseudo == null || cs.content !== "none")) out.push({ el: (el.getAttribute("data-slot") || el.className || el.tagName).toString().slice(0, 50), pseudo, bf: bf.slice(0, 60) });
                }
            }
            const halo = [...document.querySelectorAll("body *")].filter((e) => !sheet.contains(e) && e !== sheet).flatMap((e) => [null, "::before", "::after"].map((ps) => [e, ps, getComputedStyle(e, ps)])).filter(([, ps, cs]) => { const bf = cs.backdropFilter || cs.webkitBackdropFilter; return bf && bf !== "none" && (ps == null || cs.content !== "none"); }).map(([e, ps, cs]) => ({ el: (e.getAttribute("data-slot") || e.className || e.tagName).toString().slice(0, 50), ps, bf: (cs.backdropFilter || cs.webkitBackdropFilter).slice(0, 50) }));
            const box = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; };
            const haloEl = document.querySelector(".glass-graded-halo, [data-slot='glass-graded-halo']");
            return { samplers: out, halo, sheetBox: box(sheet), haloBox: box(haloEl), haloOpacity: haloEl ? getComputedStyle(haloEl).opacity : null, radius: getComputedStyle(sheet).borderTopLeftRadius };
        });
        return { ...r, verdict: "READ" };
    },
    // ── row 64 (d): the selected pill against its track, 3:1 ──
    async "tab-pill"(page) {
        await open(page, "s=tab-pill");
        await sleep(900);
        const g = await page.evaluate(() => {
            const ind = document.querySelector(".segmented-indicator").getBoundingClientRect();
            const strip = ind.width && document.querySelector(".segmented-indicator").parentElement.getBoundingClientRect();
            return { ind: [ind.x, ind.y, ind.width, ind.height], strip: [strip.x, strip.y, strip.width, strip.height] };
        });
        const [sx, sy, sw, sh] = g.strip;
        const at = await pixels(page, sx, sy, sw, sh);
        const [ix, iy, iw, ih] = g.ind;
        const pill = at(ix + 4, iy + ih / 2);
        const pill2 = at(ix + iw * 0.12, iy + ih * 0.3);
        const trackX = ix > sx + 12 ? sx + 6 : ix + iw + 6;
        const track = at(trackX, iy + ih / 2);
        return { pill, pill2, track, ratio: contrast(pill, track), ratio2: contrast(pill2, track), verdict: contrast(pill, track) >= 3 ? "GREEN" : "RED" };
    },
};

// The sizes and modes each cell runs at.
const RUNS = {
    "chevron-popover": { vps: ["1440", "390"], motions: ["no-preference"] },
    "chevron-sheet": { vps: ["1440", "390"], motions: ["no-preference"] },
    "chevron-open": { vps: ["1440", "390"], motions: ["no-preference", "reduce"] },
    floors: { vps: ["1440", "390"] },
    chip: { vps: ["1440"] },
    indicator: { vps: ["1440", "390"] },
    disclosure: { vps: ["1440", "390"], motions: ["no-preference", "reduce"] },
    "dock-cap": { vps: ["1440"], schemes: ["light"] },
    "dock-static": { vps: ["1440"] },
    "dock-pager": { vps: ["1440", "390"] },
    "pager-row": { vps: ["1440", "360", "390", "430"], schemes: ["light"] },
    "pager-bare": { vps: ["1440", "390"] },
    "pager-sized": { vps: ["1440", "390"] },
    "dock-compact": { vps: ["1440", "390"], schemes: ["light"] },
    "dock-compact-run": { vps: ["1440", "360", "390", "430"], schemes: ["light"] },
    "pager-dock": { vps: ["1440", "360", "390", "430"], schemes: ["light"] },
    aurora: { vps: ["1440"] },
    paper: { vps: ["1440"] },
    "range-ring": { vps: ["1440"], forced: true },
    "command-ring": { vps: ["1440"], forced: true },
    "palette-ring": { vps: ["1440"], forced: true },
    carousel: { vps: ["1440", "360", "390", "430", "844"], schemes: ["light"] },
    "dock-rest": { vps: ["1440"], schemes: ["light"] },
    "hover-note": { vps: ["1440"], schemes: ["light"] },
    "sheet-sample": { vps: ["1440", "390"] },
    "tab-pill": { vps: ["1440"] },
};

const launchArgs = variant === "no-scroll-timeline" ? ["--disable-blink-features=ScrollTimeline,CSSScrollTimeline,ViewTimeline"] : [];
const browser = await (engine === "webkit" ? webkit : chromium).launch({ headless: true, args: launchArgs });
const results = [];
try {
    for (const { label, cells: list } of PLAN) {
        LABEL = label;
        for (const cell of list) {
            const plan = RUNS[cell];
            const modes = [];
            for (const vp of plan.vps)
                for (const scheme of plan.schemes ?? ["light", "dark"])
                    for (const motion of plan.motions ?? ["no-preference"]) modes.push({ vp, scheme, motion, forced: false });
            if (plan.forced) modes.push({ vp: "1440", scheme: "light", motion: "no-preference", forced: true });
            for (const m of modes) {
                const ctx = await browser.newContext(contextOptions(m.vp, m.scheme, m.motion, m.forced));
                const page = await ctx.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                const row = { label, cell, engine, variant: variant ?? null, ...m };
                const t0 = Date.now();
                try {
                    Object.assign(row, await cells[cell](page, m));
                    if (m.forced) row.forcedMatches = await page.evaluate(() => matchMedia("(forced-colors: active)").matches);
                } catch (e) {
                    row.verdict = "ERROR";
                    row.error = String(e).slice(0, 300);
                } finally {
                    row.ms = Date.now() - t0;
                    row.errors = errors.slice(0, 3);
                    await ctx.close();
                }
                results.push(row);
                console.log(`${engine} ${label} ${cell} ${m.vp} ${m.scheme} ${m.motion}${m.forced ? " forced" : ""}: ${row.verdict}${row.error ? " " + row.error : ""}`);
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
