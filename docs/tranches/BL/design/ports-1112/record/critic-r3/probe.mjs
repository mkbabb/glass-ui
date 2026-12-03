// probe.mjs, the round-3 critic: rows 52a, 52b and 146 on the critic's own builds.
//   node probe.mjs <chromium|webkit> <port> <out.json> <label,label> <cell,cell>
// One headless browser per run, a new context per cell, each context and the browser
// closed in finally.
import { chromium, webkit } from "playwright";
import { writeFileSync } from "node:fs";

const [engine, port, out, labelsArg, cellsArg] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const ctxOpts = ({ vp, scheme = "light", motion = "no-preference" }) => {
    const base = { colorScheme: scheme, reducedMotion: motion };
    if (vp === "1440") return { ...base, viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
    return { ...base, viewport: { width: Number(vp), height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA };
};
let LABEL = "";
async function open(page, q) {
    await page.goto(`http://127.0.0.1:${port}/${LABEL}/?pt=1&${q}`, { waitUntil: "load" });
    await page.waitForFunction(() => window.__ptReady === true, null, { timeout: 20000 });
    await sleep(400);
}
async function arm(page, specs, ms) {
    await page.evaluate(({ specs, ms }) => {
        const out = []; window.__s = out; const t0 = performance.now();
        const tick = () => {
            const row = [Math.round(performance.now() - t0)];
            for (const [sel, prop] of specs) { const el = document.querySelector(sel); row.push(el ? getComputedStyle(el)[prop] : null); }
            out.push(row);
            if (performance.now() - t0 < ms) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, { specs, ms });
}
const take = (page) => page.evaluate(() => window.__s);
const nums = (v) => (v == null || v === "none" ? [] : (String(v).match(/-?\d*\.?\d+(e-?\d+)?/g) ?? []).map(Number));
const alpha = (c) => { const m = String(c).match(/\/\s*([\d.]+)\s*\)/) ?? String(c).match(/rgba\([^)]*,\s*([\d.]+)\)/); return m ? Number(m[1]) : 1; };
// A channel's motion: still, tween (4+ values over 120 ms or more) or jump.
function chan(s, k, read) {
    const v = s.map((r) => read(r[k]));
    const key = (x) => x.map((y) => y.toFixed(4)).join(" ");
    const distinct = new Set(v.map(key)).size;
    const first = v.findIndex((x) => key(x) !== key(v[0]));
    const settled = v.findIndex((x) => key(x) === key(v.at(-1)));
    const spanMs = first < 0 ? 0 : s[settled][0] - s[first - 1][0];
    const state = distinct === 1 ? "still" : distinct >= 4 && spanMs >= 120 ? "tween" : "jump";
    return { state, distinct, spanMs, from: s[0][k], to: s.at(-1)[k] };
}
// A scalar's path from its first to its last value.
function path(t, v) {
    const a = v[0], b = v.at(-1), span = b - a;
    if (Math.abs(span) < 1e-6) return { from: a, to: b, moved: Math.max(...v) - Math.min(...v) > 1e-4, max: Math.max(...v), min: Math.min(...v) };
    const rel = v.map((x) => (x - a) / span);
    const cross = rel.findIndex((x) => x >= 0.999);
    let last = 0; for (let i = 1; i < v.length; i++) if (Math.abs(v[i] - v[i - 1]) > Math.abs(span) * 1e-4) last = t[i];
    return { from: +a.toFixed(4), to: +b.toFixed(4), crossMs: cross < 0 ? null : t[cross], overPct: +((Math.max(...rel) - 1) * 100).toFixed(1), dipPct: +(-Math.min(...rel) * 100).toFixed(1), lastMoveMs: last };
}
const thumbs = (page, k) => page.$$eval(`[data-k="${k}"] .slider-thumb`, (els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }));
const state = (page, k) => page.evaluate((k) => {
    const a = document.activeElement;
    const th = [...document.querySelectorAll(`[data-k="${k}"] .slider-thumb`)];
    const tr = document.querySelector(`[data-k="${k}"] .slider-track`);
    const ring = (e) => { const cs = getComputedStyle(e); return cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0; };
    return {
        active: th.indexOf(a), fv: !!a && a.matches(":focus-visible"), endRing: th.map(ring),
        trackShadow: tr ? getComputedStyle(tr).boxShadow.slice(0, 60) : null, value: [...window.__cr.range.value],
        single: [...window.__cr.single.value],
    };
}, k);
async function press(page, xy, touch) {
    if (touch) { await page.touchscreen.tap(xy[0], xy[1]); return; }
    await page.mouse.move(xy[0], xy[1]); await page.mouse.down(); await page.mouse.up();
}

const cells = {
    async chev(page) {
        await open(page, "s=chev");
        const sel = '[data-k="sel"] [data-slot="disclosure-chevron"]';
        await arm(page, [[sel, "rotate"]], 800);
        await page.click('[data-k="sel"]');
        await sleep(900);
        const s = await take(page); const deg = (x) => (x === "none" || x == null ? 0 : parseFloat(x));
        const v = s.map((r) => deg(r[1])), t = s.map((r) => r[0]);
        return { min: Math.min(...v), max: Math.max(...v), at180: t[v.findIndex((x) => x >= 179.5)] ?? null, end: v.at(-1) };
    },
    async pop(page) {
        await open(page, "s=pop");
        await arm(page, [['[data-k="chip"]', "scale"]], 1000);
        await page.click('[data-k="chip"]');
        await sleep(1100);
        const s = await take(page); const v = s.map((r) => (r[1] === "none" ? 1 : nums(r[1])[0]));
        return path(s.map((r) => r[0]), v);
    },
    async rel(page) {
        await open(page, "s=rel");
        const [[x, y]] = await thumbs(page, "single");
        await page.mouse.move(x, y); await page.mouse.down();
        for (let i = 1; i <= 8; i++) { await page.mouse.move(x + i * 10, y); await sleep(16); }
        await sleep(300);
        await arm(page, [['[data-k="single"] .slider-range', "transform"]], 1000);
        await page.mouse.up();
        await sleep(1100);
        const s = await take(page);
        const sc = s.map((r) => { const m = nums(r[1]); return m.length >= 4 ? [m[0], m[3]] : [1, 1]; });
        const t = s.map((r) => r[0]);
        return { sx: path(t, sc.map((p) => p[0])), sy: path(t, sc.map((p) => p[1])) };
    },
    async chip(page, m) {
        await open(page, "s=chip");
        const W = '[data-k="wake"]', D = '[data-k="durham"]';
        const specs = [[W, "borderTopColor"], [W, "backgroundColor"], [W, "color"], [D, "borderTopColor"], [D, "backgroundColor"], [D, "color"]];
        if (m.how === "kb") { await page.focus('[data-k="before"]'); await page.keyboard.press("Tab"); await sleep(300); }
        await arm(page, specs, 800);
        if (m.how === "kb") {
            // the group's engine may pick on the arrow (radio-like); Space only if it did not
            await page.keyboard.press("ArrowLeft"); await sleep(60);
            if ((await page.evaluate(() => window.__cr.chip.value)) !== "wake") await page.keyboard.press("Space");
        }
        else if (m.how === "tap") await page.tap(W);
        else await page.click(W);
        await sleep(900);
        const s = await take(page);
        const c = (k, f) => chan(s, k, f);
        const ink = (x) => nums(x).slice(0, 3);
        const r = { picked: await page.evaluate(() => window.__cr.chip.value),
            wake: { rim: c(1, (x) => [alpha(x)]), fill: c(2, (x) => [alpha(x)]), label: c(3, ink) },
            durham: { rim: c(4, (x) => [alpha(x)]), fill: c(5, (x) => [alpha(x)]), label: c(6, ink) } };
        const jumps = []; for (const who of ["wake", "durham"]) for (const ch of ["rim", "fill", "label"]) if (r[who][ch].state === "jump") jumps.push(`${who}.${ch}`);
        return { ...r, jumps };
    },
    async rest(page) {
        await open(page, "s=rest");
        return page.evaluate(() => Object.fromEntries(["sel", "wake", "durham", "orange"].map((k) => [k, getComputedStyle(document.querySelector(`[data-k="${k}"]`)).borderTopColor])));
    },
    async ring(page, m) {
        const r = {};
        const touch = m.vp !== "1440";
        if (!touch) {
            await open(page, "s=ring");
            await page.focus('[data-k="before"]'); await page.keyboard.press("Tab"); await sleep(150);
            r.tabNear = await state(page, "range");
            await page.keyboard.press("Tab"); await sleep(150);
            r.tabFar = await state(page, "range");
        }
        const steps = touch ? ["near", "far", "single"] : ["near", "far", "single", "track", "cross", "kbThenPress"];
        for (const step of steps) {
            await open(page, "s=ring");
            const th = await thumbs(page, "range");
            const [sg] = await thumbs(page, "single");
            if (step === "near") await press(page, th[0], touch);
            if (step === "far") await press(page, th[1], touch);
            if (step === "single") await press(page, sg, touch);
            if (step === "track") await press(page, [th[0][0] + (th[1][0] - th[0][0]) * 0.25, th[0][1]], touch);
            if (step === "cross") {
                await page.mouse.move(...th[0]); await page.mouse.down();
                const to = th[1][0] + (th[1][0] - th[0][0]) * 0.25;
                for (let i = 1; i <= 12; i++) { await page.mouse.move(th[0][0] + ((to - th[0][0]) * i) / 12, th[0][1]); await sleep(16); }
                await page.mouse.up();
            }
            if (step === "kbThenPress") { await page.focus('[data-k="before"]'); await page.keyboard.press("Tab"); await sleep(100); await press(page, th[0], false); }
            await sleep(250);
            const k = step === "single" ? "single" : "range";
            const after = await state(page, k);
            let key = null;
            if (!touch) { await page.keyboard.press("ArrowRight"); await sleep(150); key = await state(page, k); }
            r[step] = { after, key };
        }
        return r;
    },
    async dlg(page) {
        await open(page, "s=dlg");
        await sleep(500);
        const th = await thumbs(page, "range");
        await press(page, th[0], false); await sleep(250);
        const after = await state(page, "range");
        await page.keyboard.press("ArrowRight"); await sleep(200);
        const key = await state(page, "range");
        const inDlg = await page.evaluate(() => !!document.activeElement?.closest('[data-k="dlg"]'));
        return { after, key, inDlg, open: await page.evaluate(() => window.__cr.open.value) };
    },
};
const PLAN = {
    chev: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    pop: [{ vp: "1440" }, { vp: "1440", motion: "reduce" }],
    rel: [{ vp: "1440" }],
    chip: [{ vp: "1440", how: "click" }, { vp: "1440", scheme: "dark", how: "click" }, { vp: "1440", how: "kb" }, { vp: "1440", scheme: "dark", how: "kb" }, { vp: "390", how: "tap" }, { vp: "390", scheme: "dark", how: "tap" }, { vp: "1440", motion: "reduce", how: "click" }],
    rest: [{ vp: "1440" }, { vp: "1440", scheme: "dark" }],
    ring: [{ vp: "1440" }, { vp: "1440", scheme: "dark" }, { vp: "390" }],
    dlg: [{ vp: "1440" }],
};
const browser = await { chromium, webkit }[engine].launch({ headless: true });
const results = [];
try {
    for (const label of labelsArg.split(",")) {
        LABEL = label;
        for (const cell of cellsArg.split(",")) for (const m of PLAN[cell]) {
            const ctx = await browser.newContext(ctxOpts(m));
            const page = await ctx.newPage();
            const errors = []; page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
            const row = { label, cell, engine, ...m };
            try { Object.assign(row, await cells[cell](page, m)); }
            catch (e) { row.error = String(e).slice(0, 300); }
            finally { row.errors = errors.slice(0, 3); await ctx.close(); }
            results.push(row);
            console.log(JSON.stringify(row).slice(0, 900));
        }
    }
} finally {
    await browser.close();
    writeFileSync(out, JSON.stringify(results, null, 1));
}
