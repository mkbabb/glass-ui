// s1cells10.mjs <port> <tag> [--engine chromium|webkit] [--only ring,pad,fit]: the tenth pass's S1 cells (RU-146, RU-186)
// on the measure page (m10/dock-wi8.vue), 1440 by 900 fine, light; one browser, a context per cell, closed in finally;
// WebKit is 2287. Log: logs/s10-cells-<tag>.<engine>.json; a line per reading.
//   ring  RU-146: m10/cells10.mjs's ringd (w-ringd, daraksha's 1.5 px ring outside the current icon seat; &inset=1 the
//         shipped inset ring), with the seat's painted opacity (the product of its own and every ancestor's) read on each
//         frame. A ring cut on a frame where the seat paints nothing (painted opacity 0.01 or under) is printed apart: a
//         hidden face's own clip cuts nothing anyone sees. Bound 0.25 px on painted frames.
//   pad   RU-186's padding per posture: on w-std, w-seat, w-vert and w-ctl, the root's and the plate's transitioning
//         properties (each listed `transition-property` whose duration is over 0), folded and open (no `padding` and no `all`), and the root's computed padding on every frame
//         of an open by hover and of a fold by a press outside: at most two values in each (the two postures'), none
//         between.
//   fit   RU-186's fitting row in fourier's form: w-fourier-app (fourier's AppDock) opened by hover at 1440 and at 390, then
//         the theme seat pressed: the run's scroll offset on every frame for 900 ms after the press, against its offset
//         before, bound 0 px; `data-run-fits` printed.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const only = a.includes("--only") ? a[a.indexOf("--only") + 1].split(",") : ["ring", "pad", "fit"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const U = (c, x = "") => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${c}${x}`;
const out = { engine, tag, port };
const log = (s) => console.log(s);

const RING = () => new Promise((res) => {
    const d = document.querySelector("[data-testid=w-ringd]"), rows = [], t0 = performance.now();
    const eop = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display !== "contents") o *= +cs.opacity; if (cs.visibility === "hidden") return 0; } return o; };
    const tick = () => {
        const s = d.querySelector(".dock-icon-button[data-active]");
        if (s) {
            const cs = getComputedStyle(s), sh = cs.boxShadow;
            const m = sh.match(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+(-?[\d.]+)px/);
            const inset = /inset/.test(sh), spread = m ? Math.abs(parseFloat(m[4])) : 0;
            const r = s.getBoundingClientRect();
            const ring = inset ? { l: r.left, t: r.top, r: r.right, b: r.bottom } : { l: r.left - spread, t: r.top - spread, r: r.right + spread, b: r.bottom + spread };
            let vis = { l: -1e9, t: -1e9, r: 1e9, b: 1e9 }, by = "";
            const take = (c, n) => { const k = n.className.split(" ")[0]; if (c.l > vis.l) (vis.l = c.l), (by = k); if (c.t > vis.t) (vis.t = c.t), (by = k); if (c.r < vis.r) (vis.r = c.r), (by = k); if (c.b < vis.b) (vis.b = c.b), (by = k); };
            for (let n = s; n && n !== d.parentElement; n = n.parentElement) {
                const ncs = getComputedStyle(n), nb = n.getBoundingClientRect(), cp = ncs.clipPath;
                if (cp && cp.startsWith("inset(")) {
                    const v = cp.match(/inset\(([^)]*?)(?: round [^)]*)?\)/)[1].trim().split(/\s+/).map(parseFloat);
                    const [it, ir, ib, il] = [v[0], v[1] ?? v[0], v[2] ?? v[0], v[3] ?? v[1] ?? v[0]];
                    take({ l: nb.left + il, t: nb.top + it, r: nb.right - ir, b: nb.bottom - ib }, n);
                }
                if (n !== s) {
                    if (ncs.overflowX !== "visible") take({ l: nb.left, r: nb.right, t: -1e9, b: 1e9 }, n);
                    if (ncs.overflowY !== "visible") take({ l: -1e9, r: 1e9, t: nb.top, b: nb.bottom }, n);
                }
            }
            const cut = Math.max(vis.l - ring.l, ring.r - vis.r, vis.t - ring.t, ring.b - vis.b, 0);
            const seatCut = Math.max(vis.l - r.left, r.right - vis.r, vis.t - r.top, r.bottom - vis.b, 0);
            const run = s.closest(".dock-run");
            rows.push({ t: +(performance.now() - t0).toFixed(1), seat: s.getAttribute("aria-label"), spread, inset, cut: +cut.toFixed(2), seatCut: +seatCut.toFixed(2), by, paint: +eop(s).toFixed(3), runActive: !!run?.classList.contains("is-active"), expanded: d.classList.contains("expanded"), morph: d.hasAttribute("data-morphing") });
        }
        if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows);
    };
    requestAnimationFrame(tick);
});

const PADS = ([sel, ms]) => new Promise((res) => {
    const d = document.querySelector(sel), rows = [], t0 = performance.now();
    const tick = () => {
        const cs = getComputedStyle(d);
        rows.push({ t: +(performance.now() - t0).toFixed(1), pad: `${cs.paddingTop} ${cs.paddingRight} ${cs.paddingBottom} ${cs.paddingLeft}`, expanded: d.classList.contains("expanded") });
        if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows);
    };
    requestAnimationFrame(tick);
});
// the properties that transition: each listed property with a duration over 0 (the lists repeat, as CSS repeats them)
const TRANS = (sel) => {
    const live = (e) => { if (!e) return null; const cs = getComputedStyle(e), ps = cs.transitionProperty.split(/\s*,\s*/), ds = cs.transitionDuration.split(/\s*,\s*/).map(parseFloat); return ps.filter((_, i) => ds[i % ds.length] > 0).join(", ") || "none"; };
    const d = document.querySelector(sel);
    return { root: live(d), plate: live(d.querySelector(":scope > .dock-plate")), expanded: d.classList.contains("expanded") };
};

let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const ctx = async (o = {}) => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", ...o }); return [c, await c.newPage()]; };
    const load = async (p, url, sel) => { await p.goto(url); await p.waitForSelector(sel, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(4, 890); await sleep(900); };
    const hover = async (p, sel) => { const b = await p.locator(sel).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); };
    const settle = async (p, sel) => {
        await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {});
        await p.waitForFunction((s) => !document.querySelector(s).hasAttribute("data-morphing"), sel, { timeout: 4000 }).catch(() => {});
        await sleep(700);
    };

    if (only.includes("ring")) {
        out.ring = [];
        for (const x of ["", "&inset=1"]) {
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-ringd]"; await load(p, U("w-ringd", x), sel);
                const openP = p.evaluate(RING); await hover(p, sel); const open = await openP;
                await sleep(600);
                const chP = p.evaluate(RING); await p.evaluate(() => document.querySelector("[data-testid=w-ringd-3]").click()); const change = await chP;
                for (const [k, fr] of [["open", open], ["current changes", change]]) {
                    const cutAll = fr.filter((f) => f.spread > 0 && f.cut > 0.25 && f.seatCut <= 0.25);
                    const cutPaint = cutAll.filter((f) => f.paint > 0.01), hidden = cutAll.filter((f) => f.paint <= 0.01);
                    const row = { form: x ? "inset" : "outside", phase: k, frames: fr.length, painted: fr.filter((f) => f.paint > 0.01).length, cutAll: cutAll.length, cutPainted: cutPaint.length, cutHidden: hidden.length, worst: Math.max(0, ...cutPaint.map((f) => f.cut)), firstAll: cutAll[0] ?? null, lastHidden: hidden.at(-1) ?? null, firstPainted: cutPaint[0] ?? null };
                    out.ring.push(row);
                    log(`ring ${row.form} ${k}: ${fr.length} frames, ${row.painted} with the seat painted; ring cut on ${cutAll.length} (cells10's count), of them painted ${cutPaint.length}${cutPaint[0] ? ` (first t ${cutPaint[0].t} by ${cutPaint[0].by}, worst ${row.worst} px)` : ""}, hidden ${hidden.length}${hidden.length ? ` (t ${hidden[0].t} to ${hidden.at(-1).t}, painted opacity ${hidden[0].paint}, run active ${hidden[0].runActive}, expanded ${hidden[0].expanded}, by ${hidden[0].by})` : ""} -> ${cutPaint.length ? "FAIL" : "pass"}`);
                }
            } finally { await c.close(); }
        }
    }

    if (only.includes("pad")) {
        out.pad = [];
        for (const id of ["w-std", "w-seat", "w-vert", "w-ctl"]) {
            const [c, p] = await ctx();
            try {
                const sel = `[data-testid=${id}]`; await load(p, U(id), sel);
                const t0 = await p.evaluate(TRANS, sel);
                const openP = p.evaluate(PADS, [sel, 900]); await hover(p, sel); const open = await openP;
                await settle(p, sel);
                const t1 = await p.evaluate(TRANS, sel);
                const foldP = p.evaluate(PADS, [sel, 1200]); await p.mouse.move(4, 890); await p.mouse.down(); await p.mouse.up(); const fold = await foldP;
                const bad = (t) => /padding|\ball\b/.test(`${t.root} ${t.plate}`);
                const vals = (fr) => [...new Set(fr.map((f) => f.pad))];
                const row = { id, trans: [t0, t1], transOk: !bad(t0) && !bad(t1), open: vals(open), fold: vals(fold), opened: open.some((f) => f.expanded !== open[0].expanded), folded: fold.some((f) => f.expanded !== fold[0].expanded) };
                row.ok = row.transOk && row.open.length <= 2 && row.fold.length <= 2;
                out.pad.push(row);
                log(`pad ${id}: transition-property root "${t0.root}" / "${t1.root}", plate "${t0.plate}" / "${t1.plate}"; padding values on the open ${row.open.length} (${row.open.join(" | ")}), on the fold ${row.fold.length} (${row.fold.join(" | ")}); opened ${row.opened}, folded ${row.folded} -> ${row.ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }

    if (only.includes("fit")) {
        out.fit = [];
        for (const w of [1440, 390]) {
            const [c, p] = await ctx({ viewport: { width: w, height: 844 } });
            try {
                const sel = "[data-testid=w-fourier-app]"; await load(p, U("w-fourier-app"), sel);
                await hover(p, sel); await settle(p, sel);
                const before = await p.evaluate((s) => { const r = document.querySelector(s).querySelector(".dock-run.is-active"); return { x: r?.scrollLeft ?? null, fits: document.querySelector(s).hasAttribute("data-run-fits"), client: r?.clientWidth, scroll: r?.scrollWidth }; }, sel);
                const FR = (s) => new Promise((res) => { const d = document.querySelector(s), rows = [], t0 = performance.now(); const tick = () => { const r = d.querySelector(".dock-run.is-active"); rows.push({ t: +(performance.now() - t0).toFixed(1), x: r ? r.scrollLeft : null }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
                const frP = p.evaluate(FR, sel);
                const tb = await p.locator("[data-testid=w-fourier-app-theme]").boundingBox();
                await p.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2); await p.mouse.down(); await sleep(60); await p.mouse.up();
                const fr = await frP;
                const worst = Math.max(0, ...fr.filter((f) => f.x !== null).map((f) => Math.abs(f.x - before.x)));
                const dark = await p.evaluate(() => document.documentElement.classList.contains("dark"));
                const row = { width: w, before, frames: fr.length, worst, dark, ok: worst === 0 };
                out.fit.push(row);
                log(`fit w-fourier-app at ${w}: run fits ${before.fits} (client ${before.client}, scroll ${before.scroll}), offset ${before.x} before the theme press; largest change over ${fr.length} frames ${worst} px; theme now ${dark ? "dark" : "light"} -> ${row.ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/s10-cells-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
