// probe.mjs, the round-3 build seat: rows 52a, 52b and 146, one built page per label.
// Built on the round-2 critic's probe (record/critic-r2/probe.mjs): its chev, punch,
// chip-pick and range-ring cells, extended, and three new cells for 52a's lines.
//
//   node probe.mjs <chromium|webkit|firefox> <port> <out.json> <label,label> <cell,cell> [variant]
//
// One browser per run, a new context per cell, each context and the browser closed in
// finally. Viewports: 1440 x 900 with a mouse; 360, 390, 430 with isMobile and hasTouch
// (Chromium and WebKit; Firefox has no isMobile). Light and dark; Reduce Motion where a
// cell is a motion; forced colours where a cell is a ring. variant "no-timeline" launches
// Firefox with scroll-driven animations turned off by pref (row 51's engine).
import { chromium, webkit, firefox } from "playwright";
import { writeFileSync } from "node:fs";
import { PNG } from "pngjs";

const [engine, port, out, labelsArg, cellsArg, variant] = process.argv.slice(2);
const LABELS = labelsArg.split(",");
const CELLS = cellsArg.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const IPHONE_UA =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";

function ctxOpts({ vp, scheme = "light", motion = "no-preference", forced = false, hybrid = false }) {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (forced) base.forcedColors = "active";
    if (hybrid) return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, hasTouch: true };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    const width = Number(vp);
    if (engine === "firefox") return { ...base, viewport: { width, height: 844 }, deviceScaleFactor: 2 };
    return { ...base, viewport: { width, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: IPHONE_UA };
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
async function shot(page, x, y, w, h) {
    const png = PNG.sync.read(await page.screenshot({ clip: { x, y, width: w, height: h }, animations: "disabled" }));
    return { png, k: png.width / w, x, y, w, h };
}
const px = (s, cx, cy) => {
    const i = Math.min(s.png.width - 1, Math.max(0, Math.round((cx - s.x) * s.k)));
    const j = Math.min(s.png.height - 1, Math.max(0, Math.round((cy - s.y) * s.k)));
    const o = (j * s.png.width + i) * 4;
    return [s.png.data[o], s.png.data[o + 1], s.png.data[o + 2]];
};

// Sample one computed property of a selector on every frame for ms, started now.
async function armSampler(page, sel, prop, ms) {
    await page.evaluate(
        ({ sel, prop, ms }) => {
            const out = [];
            window.__samples = out;
            const t0 = performance.now();
            const tick = () => {
                const el = document.querySelector(sel);
                if (el) out.push([Math.round(performance.now() - t0), getComputedStyle(el)[prop]]);
                if (performance.now() - t0 < ms) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        },
        { sel, prop, ms },
    );
}

const deg = (v) => (v === "none" || v == null ? 0 : parseFloat(v));

// Sample several computed properties of several selectors on every frame for ms.
async function armMulti(page, specs, ms) {
    await page.evaluate(
        ({ specs, ms }) => {
            const out = [];
            window.__samples = out;
            const t0 = performance.now();
            const tick = () => {
                const row = [Math.round(performance.now() - t0)];
                for (const [sel, prop] of specs) {
                    const el = document.querySelector(sel);
                    row.push(el ? getComputedStyle(el)[prop] : null);
                }
                out.push(row);
                if (performance.now() - t0 < ms) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        },
        { specs, ms },
    );
}
const nums = (v) => (v == null || v === "none" ? [] : (String(v).match(/-?\d*\.?\d+(e-?\d+)?/g) ?? []).map(Number));
// The transition duration the element runs for one property, from its computed lists.
const legOf = (page, sel, prop) =>
    page.evaluate(
        ({ sel, prop }) => {
            const cs = getComputedStyle(document.querySelector(sel));
            const props = cs.transitionProperty.split(",").map((x) => x.trim());
            const durs = cs.transitionDuration.split(",").map((x) => x.trim());
            const fns = cs.transitionTimingFunction.split(/,(?![^(]*\))/).map((x) => x.trim());
            const i = props.indexOf(prop);
            return i < 0 ? null : { dur: durs[i % durs.length], fn: fns[i % fns.length].slice(0, 24) };
        },
        { sel, prop },
    );
// One channel's path from its first to its last value: the crossing of the target, the
// peak past it, the dip behind the start, and the last frame that still moved.
function path(samples, pick) {
    const v = samples.map((r) => pick(r));
    const t = samples.map((r) => r[0]);
    const a = v[0];
    const b = v.at(-1);
    const span = b - a;
    if (Math.abs(span) < 1e-6) return { from: a, to: b, moved: false };
    const rel = v.map((x) => (x - a) / span);
    const cross = rel.findIndex((x) => x >= 0.999);
    const peak = Math.max(...rel);
    const low = Math.min(...rel);
    let last = 0;
    for (let i = 1; i < v.length; i++) if (Math.abs(v[i] - v[i - 1]) > Math.abs(span) * 1e-4) last = t[i];
    return {
        from: Math.round(a * 1e4) / 1e4,
        to: Math.round(b * 1e4) / 1e4,
        crossMs: cross < 0 ? null : t[cross],
        overshootPct: Math.round((peak - 1) * 1000) / 10,
        peakMs: t[rel.indexOf(peak)],
        dipPct: Math.round(-low * 1000) / 10,
        lastMoveMs: last,
    };
}

const cells = {
    // Row 52a (and row 178): a Select and an Accordion caret turn 0 to 180 with no dip and
    // no frame past 180.
    async chev(page, m) {
        await open(page, "s=chev");
        await sleep(300);
        const trace = async (trigSel, chevSel) => {
            await armSampler(page, chevSel, "rotate", 900);
            await page.click(trigSel);
            await sleep(1000);
            const s = await page.evaluate(() => window.__samples);
            const v = s.map(([, r]) => deg(r));
            const settle = s.find(([, r]) => Math.abs(deg(r) - 180) < 0.5)?.[0] ?? null;
            return { min: Math.min(...v), max: Math.max(...v), last: v.at(-1), reach180ms: settle };
        };
        const out = {};
        out.select = await trace('[data-k="sel"]', '[data-k="sel"] [data-slot="disclosure-chevron"]');
        await page.keyboard.press("Escape");
        await sleep(500);
        await page.evaluate(() => {
            const t = document.querySelector('[data-k="acc-trig"]');
            const c = t?.querySelector('[data-slot="disclosure-chevron"]') ?? t?.querySelector("svg");
            c?.setAttribute("data-cr", "acc-chev");
        });
        out.accordion = await trace('[data-k="acc-trig"]', '[data-cr="acc-chev"]');
        const ok = (t) => (m.motion === "reduce" ? t.max <= 180.01 && t.min >= -0.01 : t.min >= -0.01 && t.max <= 180.01 && t.last === 180);
        out.verdict = ok(out.select) && ok(out.accordion) ? "GREEN" : "RED";
        return out;
    },

    // Row 52a: the selectable chip's pop on a pick, every frame, and the leg's clock.
    async punch(page, m) {
        await open(page, "s=punch");
        await sleep(400);
        const leg = await legOf(page, '[data-k="chip"]', "scale");
        await armMulti(page, [['[data-k="chip"]', "scale"]], 1100);
        await page.click('[data-k="chip"]');
        await sleep(1200);
        const s = await page.evaluate(() => window.__samples);
        const p = path(s, (r) => (r[1] === "none" ? 1 : parseFloat(r[1])));
        return { leg, scale: p, verdict: verdictLoud(p, leg, m) };
    },

    // Row 52a: the cartoon cast's travel and spread when its press ramp goes to 1.
    async cast(page, m) {
        await open(page, "s=cast");
        await sleep(400);
        const legT = await legOf(page, '[data-k="cast"]', "translate");
        const legS = await legOf(page, '[data-k="cast"]', "scale");
        await armMulti(page, [['[data-k="cast"]', "translate"], ['[data-k="cast"]', "scale"]], 1100);
        await page.evaluate(() => window.__cr.press());
        await sleep(1200);
        const s = await page.evaluate(() => window.__samples);
        const tr = path(s, (r) => nums(r[1])[1] ?? 0);
        const sc = path(s, (r) => (r[2] === "none" ? 1 : parseFloat(r[2])));
        return { legT, legS, travel: tr, spread: sc, verdict: m.motion === "reduce" ? (tr.moved === false && sc.moved === false ? "GREEN" : "RED") : verdictLoud(tr, legT, m) === "GREEN" && verdictLoud(sc, legS, m) === "GREEN" ? "GREEN" : "RED" };
    },

    // Row 52a: the cel entrance and its cast. Its legs stay inside the keyframe stops and
    // the entrance ends on its own short clock.
    async cel(page, m) {
        await open(page, "s=cel");
        await sleep(300);
        await armMulti(page, [['[data-k="cel"]', "scale"], ['[data-k="cel"]', "translate"], ['[data-k="cel-cast"]', "scale"], ['[data-k="cel"]', "animationTimingFunction"], ['[data-k="cel"]', "animationDuration"]], 700);
        await page.evaluate(() => window.__cr.cel());
        await sleep(800);
        const s = (await page.evaluate(() => window.__samples)).filter((r) => r[1] != null);
        const sx = s.map((r) => (r[1] === "none" ? 1 : nums(r[1])[0]));
        const sy = s.map((r) => (r[1] === "none" ? 1 : nums(r[1])[1] ?? nums(r[1])[0]));
        const cs = s.map((r) => (r[3] === "none" || r[3] == null ? 1 : nums(r[3])[0]));
        let lastMove = 0;
        for (let i = 1; i < s.length; i++) if (sx[i] !== sx[i - 1] || sy[i] !== sy[i - 1] || cs[i] !== cs[i - 1]) lastMove = s[i][0];
        const w = 0.618;
        const stops = { sxLow: 1 - 0.12 * w, sxPunch: 1 + 0.1 * w, syHigh: 1 + 0.06 * w, syPunch: 1 - 0.05 * w };
        const r4 = (x) => Math.round(x * 1e4) / 1e4;
        const out = {
            fn: s[0]?.[4],
            dur: s[0]?.[5],
            sx: [r4(Math.min(...sx)), r4(Math.max(...sx))],
            sy: [r4(Math.min(...sy)), r4(Math.max(...sy))],
            cast: [r4(Math.min(...cs)), r4(Math.max(...cs))],
            stops: Object.fromEntries(Object.entries(stops).map(([k, v]) => [k, r4(v)])),
            lastMoveMs: lastMove,
            frames: s.length,
        };
        if (m.motion === "reduce") out.verdict = out.sx[0] === 1 && out.sx[1] === 1 ? "GREEN" : "RED";
        else {
            const inside = out.sx[1] <= stops.sxPunch + 1e-3 && out.sx[0] >= stops.sxLow - 1e-3 && out.sy[1] <= stops.syHigh + 1e-3 && out.sy[0] >= stops.syPunch - 1e-3 && out.cast[1] <= 1.0005;
            out.verdict = inside && lastMove <= 320 ? "GREEN" : "RED";
        }
        return out;
    },

    // Row 52a: the slider's release, held 300 ms by a mouse and let go; the fill's
    // transform on every frame after the release.
    async "slider-rel"(page, m) {
        await open(page, "s=range");
        await sleep(400);
        const box = await page.evaluate(() => {
            const t = document.querySelector('[data-k="single"] [role="slider"]').getBoundingClientRect();
            return { x: t.x + t.width / 2, y: t.y + t.height / 2 };
        });
        const sel = '[data-k="single"] .slider-range';
        await page.mouse.move(box.x, box.y);
        await page.mouse.down();
        await sleep(300);
        const held = await page.evaluate((sel) => getComputedStyle(document.querySelector(sel)).transform, sel);
        await armMulti(page, [[sel, "transform"]], 1100);
        await page.mouse.up();
        await page.mouse.move(5, 5);
        await sleep(1200);
        const leg = await legOf(page, sel, "transform");
        const s = await page.evaluate(() => window.__samples);
        const sy = path(s, (r) => (r[1] === "none" ? 1 : nums(r[1])[3]));
        const sx = path(s, (r) => (r[1] === "none" ? 1 : nums(r[1])[0]));
        return { held: nums(held).slice(0, 4), leg, scaleY: sy, scaleX: sx, verdict: verdictLoud(sy, leg, m) };
    },

    // Row 52b: a press picks the first chip; its fill, rim and label on every frame.
    async "chip-pick"(page) {
        await open(page, "s=chip-pick");
        await sleep(500);
        const sel = '[data-k="wake"]';
        await armMulti(page, [[sel, "borderTopColor"], [sel, "backgroundColor"], [sel, "color"]], 700);
        await page.click(sel);
        await sleep(900);
        const s = await page.evaluate(() => window.__samples);
        const alpha = (c) => {
            const m = String(c).match(/\/\s*([\d.]+)\)/) ?? String(c).match(/rgba\([^)]*,\s*([\d.]+)\)/);
            return m ? Number(m[1]) : 1;
        };
        const runs = (k, read) => {
            const vals = s.map((r) => r[k]);
            const v = vals.map(read);
            const key = (x) => x.map((y) => y.toFixed(4)).join(" ");
            const total = v[0].reduce((acc, x, i) => acc + Math.abs(v.at(-1)[i] - x), 0);
            let maxStep = 0;
            for (let i = 1; i < v.length; i++) maxStep = Math.max(maxStep, v[i].reduce((acc, x, j) => acc + Math.abs(x - v[i - 1][j]), 0));
            const distinct = new Set(v.map(key)).size;
            const firstMove = v.findIndex((x) => key(x) !== key(v[0]));
            const settled = v.findIndex((x) => key(x) === key(v.at(-1)));
            const spanMs = firstMove < 0 ? 0 : s[settled][0] - s[firstMove - 1][0];
            const state = total === 0 ? "still" : distinct >= 4 && spanMs >= 120 ? "tween" : "jump";
            return { state, distinct, spanMs, first: vals[0], last: vals.at(-1), maxStepShare: total > 0 ? Math.round((maxStep / total) * 100) / 100 : null };
        };
        const rim = runs(1, (c) => [alpha(c)]);
        const fill = runs(2, (c) => [alpha(c)]);
        const ink = runs(3, (c) => nums(c).slice(0, 3));
        const jumps = [["rim", rim], ["fill", fill], ["label", ink]].filter(([, r]) => r.state === "jump").map(([n]) => n);
        return { rim, fill, ink, frames: s.length, jumps, verdict: jumps.length ? "RED" : "GREEN" };
    },

    // Row 52b's third cut paints every control surface's rim from a registered colour:
    // the resting rims it must leave alone, the Select trigger's and a toggle item's,
    // before and after a pick.
    async "rest-rim"(page) {
        const read = (sel) => page.evaluate((q) => { const el = document.querySelector(q); return el ? getComputedStyle(el).borderTopColor : null; }, sel);
        await open(page, "s=chev");
        await sleep(300);
        const select = await read('[data-k="sel"]');
        await open(page, "s=chip-pick");
        await sleep(300);
        const item = await read('[data-k="wake"]');
        await page.click('[data-k="wake"]');
        await page.mouse.move(0, 0);
        await sleep(600);
        const picked = await read('[data-k="wake"]');
        const other = await read('[data-k="wake"] ~ button');
        return { select, item, picked, other, verdict: "READ" };
    },

    // Row 146 with row 210's press half: the focused end's ring around the whole thumb
    // against its own unfocused ground (keyboard focus by Tab); then what a mouse press and
    // release (a tap at 390) leaves on each end of the range and on a single thumb, and
    // after a drag that carries one end past the other; and that a key after a press brings
    // the ring back.
    async "range-ring"(page, m) {
        await open(page, "s=range");
        await sleep(500);
        const geoOf = (sel, i) =>
            page.evaluate(
                ({ sel, i }) => {
                    const t = document.querySelectorAll(`${sel} [role="slider"]`)[i].getBoundingClientRect();
                    return { x: t.x, y: t.y, w: t.width, h: t.height, cx: t.x + t.width / 2, cy: t.y + t.height / 2 };
                },
                { sel, i },
            );
        const geo = await geoOf('[data-k="range"]', 0);
        const pad = 10;
        const clip = [geo.x - pad, geo.y - pad, geo.w + 2 * pad, geo.h + 2 * pad];
        const state = (root) =>
            page.evaluate((root) => {
                const a = document.activeElement;
                const host = document.querySelector(`[data-k="${root}"]`);
                const thumbs = [...host.querySelectorAll('[role="slider"]')];
                const track = host.querySelector(".slider-track");
                const cs = getComputedStyle(a);
                return {
                    end: thumbs.indexOf(a),
                    fv: a.matches(":focus-visible"),
                    thumbOutline: `${cs.outlineStyle} ${cs.outlineColor}`.slice(0, 60),
                    thumbShadow: cs.boxShadow.slice(0, 40),
                    trackShadow: getComputedStyle(track).boxShadow.slice(0, 50),
                    trackOutline: getComputedStyle(track).outlineStyle,
                    values: thumbs.map((t) => Number(t.getAttribute("aria-valuenow"))),
                };
            }, root);
        const ringAngles = (before, after, cx, cy, r, floor) => {
            const out = [];
            for (let a = 0; a < 360; a += 5) {
                const x = cx + r * Math.cos((a * Math.PI) / 180);
                const y = cy + r * Math.sin((a * Math.PI) / 180);
                out.push([a, contrast(px(before, x, y), px(after, x, y))]);
            }
            return { n: out.filter(([, c]) => c >= floor).length, vals: out };
        };
        const r = geo.w / 2 + 3;
        const press = async (g) => {
            if (m.vp === "1440") {
                await page.mouse.move(g.cx, g.cy);
                await page.mouse.down();
                await sleep(80);
                await page.mouse.up();
                await page.mouse.move(5, 5);
            } else await page.touchscreen.tap(g.cx, g.cy);
            await sleep(400);
        };
        await page.locator('[data-k="before"]').focus();
        await page.mouse.move(5, 5);
        await sleep(150);
        const before = await shot(page, ...clip);
        const out = { rest: await state("range"), restSingle: await state("single") };
        if (m.vp === "1440") {
            await page.keyboard.press("Tab");
            await sleep(300);
            out.tab = await state("range");
            const after = await shot(page, ...clip);
            const ring = ringAngles(before, after, geo.cx, geo.cy, r, 3);
            const vals = ring.vals.map(([, c]) => c).sort((p, q) => p - q);
            out.arc = { min: vals[0], median: vals[Math.floor(vals.length / 2)], under3: ring.vals.filter(([, c]) => c < 3).map(([a]) => a) };
            await page.locator('[data-k="before"]').focus();
            await sleep(150);
        }
        // a press on the near end, with the page's last focus a script's
        await press(geo);
        out.pressed = await state("range");
        out.pressed.ringAngles = ringAngles(before, await shot(page, ...clip), geo.cx, geo.cy, r, 1.5).n;
        // a key after the press: the ring is owed again
        await page.keyboard.press("ArrowRight");
        await sleep(300);
        out.key = await state("range");
        // the far end, then the single thumb
        await press(await geoOf('[data-k="range"]', 1));
        out.pressedFar = await state("range");
        await press(await geoOf('[data-k="single"]', 0));
        out.single = await state("single");
        // a drag that carries the near end past the far one: reka moves focus to the
        // other thumb mid-drag (1440, a mouse)
        if (m.vp === "1440") {
            const g0 = await geoOf('[data-k="range"]', 0);
            const g1 = await geoOf('[data-k="range"]', 1);
            await page.mouse.move(g0.cx, g0.cy);
            await page.mouse.down();
            for (let i = 1; i <= 12; i++) {
                await page.mouse.move(g0.cx + ((g1.cx + 40 - g0.cx) * i) / 12, g0.cy);
                await sleep(16);
            }
            await page.mouse.up();
            await page.mouse.move(5, 5);
            await sleep(400);
            out.cross = await state("range");
        }
        const quiet = (st, root) => st && st.end >= 0 && !st.fv && !st.thumbOutline.startsWith("solid") && (root === "single" || st.trackOutline === "none");
        const noTrackRing = (st, rest) => (m.forced ? st.trackOutline === "none" : st.trackShadow === rest.trackShadow);
        const presses = [out.pressed, out.pressedFar, out.cross].filter(Boolean);
        const pressOk = presses.every((st) => quiet(st, "range") && noTrackRing(st, out.rest)) && quiet(out.single, "single") && noTrackRing(out.single, out.restSingle) && out.pressed.ringAngles === 0;
        const keyRing = out.key.fv && out.key.thumbOutline.startsWith("solid") && (m.forced ? out.key.trackOutline === "solid" : out.key.trackShadow !== out.rest.trackShadow);
        out.pressRing = !pressOk;
        out.keyRing = keyRing;
        out.verdict = pressOk && keyRing ? "GREEN" : "RED";
        return out;
    },
};

function verdictLoud(p, leg, m) {
    if (m.motion === "reduce") return "READ";
    if (!p || p.moved === false) return "NO-MOTION";
    const onClock = leg && Math.abs(parseFloat(leg.dur) - 0.67) < 0.011;
    return onClock && p.overshootPct <= 4.5 && p.dipPct <= 0.5 ? "GREEN" : "RED";
}

const PLAN = {
    chev: [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "light", motion: "reduce" }],
    punch: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    cast: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    cel: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    "slider-rel": [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    "chip-pick": [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "dark" }],
    "rest-rim": [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "dark" }],
    "range-ring": [{ vp: "1440", scheme: "light" }, { vp: "1440", scheme: "dark" }, { vp: "1440", forced: true }, { vp: "390", scheme: "light" }, { vp: "390", scheme: "dark" }],
};

const browser = await { chromium, webkit, firefox }[engine].launch({ headless: true });
const results = [];
try {
    for (const label of LABELS) {
        LABEL = label;
        for (const cell of CELLS) {
            for (const m of PLAN[cell]) {
                const ctx = await browser.newContext(ctxOpts(m));
                const page = await ctx.newPage();
                const errors = [];
                page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
                const row = { label, cell, engine, ...m };
                const t0 = Date.now();
                try {
                    Object.assign(row, await cells[cell](page, m));
                } catch (e) {
                    row.verdict = "ERROR";
                    row.error = String(e).slice(0, 300);
                } finally {
                    row.ms = Date.now() - t0;
                    row.errors = errors.slice(0, 3);
                    await ctx.close();
                }
                results.push(row);
                const { label: _l, cell: _c, engine: _e, errors: _er, ms: _ms, ...rest } = row;
                console.log(`${engine} ${label} ${cell} ${JSON.stringify(m)} :: ${JSON.stringify(rest).slice(0, 700)}`);
            }
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
