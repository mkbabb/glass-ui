// s13/cells13.mjs: m13/cells13.mjs with the clock's span read from its first changing frame (M14's words), not from the
// frame before it; MEASURE-13 part S.
// cells13.mjs <port> <tag> [--engine chromium|webkit] --only <cells> [--q <query>]: MEASURE-13 part H.1/H.2. New cells
// on the demo page (m12's or m13's dock-wi8.vue, built by m12m or m13/build13.sh), one browser per run, a context per
// cell, everything closed in finally. Log: logs/m13-cells-<tag>.<engine>.json, a line per reading. Helpers copied from
// m12/cells12.mjs (load, openByHover, the effective opacity).
//   vpane   RU-323: w-vpane opened by a hover and folded by a press outside at 1440: the pane's cross start (its left)
//           on EVERY frame it paints at 0.1 or more, against its rest (the last frame before the fold); bound 0.5 px.
//   waits   RU-355 (C2, M10): how long a dock waits before it folds, by the open's cause, each from the moment its cause
//           ends (the pointer leaves, the focus leaves, the press lifts, the mount, the call) to the fold's flip (the
//           first frame the root drops `expanded`): hover and focus on w-pill (fine), a press (a tap on the folded face
//           in a touch context, w-pill), a dock mounted open (w-valuejs at 1440, `collapse="open"`), `expand()` (w-pill,
//           window.__dockApi), and the controls preset (w-ctl) by hover and by a press. The ruling's windows: hover and
//           focus 2,400 ms, press 6,000, mount 6,000, expand() 6,000, the controls preset 2,400 by hover and 3,000 by a
//           press, each read from the wait to the wait plus 120 ms and one frame interval.
//   clock   RU-354 (M14): w-std at 1440: a hover onto a seat that is not current and off it, and a press that makes a
//           seat current: per frame the seat's background alpha, its colour and its box-shadow's alpha (the edge, where
//           the build draws one); each change from its first changing frame to its rest, bound 120 ms plus one frame.
//   edge    RU-353 (R6, C4): on a build with the current edge: the bare cells (a DockControl with `aria-pressed` alone,
//           fourier's theme-seat form, in dark; an icon trigger with its menu open, w-trigr-h-run) draw no edge; the
//           carrying cells (a `shape="tab"` seat with `data-active`, the `active` prop's attribute; w-seat's current
//           seat under Reduce Motion, which paints in the mark's place) draw it. The edge is an inset layer of 1 px in the
//           element's computed box-shadow.
//   relay   RU-342 (R4, M7), G-13: every seat's corner against the law, max(--radius-md, dock corner - block padding)
//           (6 px on 11.3.x; a pill dock gives a circle), 0.5 px; the concentric half on the host cells (a rounded dock
//           given `--radius-card` 16 and 28 px on itself: its end seats' corner centres on the plate's), and printed
//           as not applying where the dock corner less its padding is under the control corner; the in-dock controls'
//           corners (a Select trigger, the dropdown trigger, a segmented control) beside.
//   shadows RU-357 (R1, C1, C5): outer box-shadow layers counted across the root, the dock's plate and the capsule's
//           plate, rims (inset layers) kept, on the page's site compositions open and folded; `&flat=1` sets the zero
//           layer `--shadow-dock-override: 0 0 0 transparent` (outer count 0, rims kept) and `&none=1` sets `none` (the
//           plant: the rims go).
//   bscope  RU-356 (R1, C1): w-kf (keyframes's transport), w-greggfig (gregg's figure dock), w-valuejs (value.js's band
//           dock, centred alone) and w-kfcode (a controls dock in its own bar): every frame of a hover open and a press
//           outside, the dock's root box and the boxes of its row's siblings, light, 1440 and 390; and the demo's own
//           pager dock (`pager`, demo/shell's `.demo-bottom-dock`, which lies over `main` from its grid cell).
//   corners RU-324: the plate's used corner on every frame of an open by hover and a fold by a press outside, against
//           its shape's token (VEHICLES §1.2) resolved in px by a probe inside the root the plate's size: rounded
//           `--radius-card`, card `--dock-card-radius`, pill `min(--radius-dock, half the plate's cross)`; each cut to
//           half the plate's cross as CSS cuts it; bound 0.5 px. Cells: w-rounded, w-card, w-pill, w-vert, and the host
//           cells w-rounded with `--radius-card: 12px` and w-pill with `--radius-dock: 1rem`, set on the dock.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2);
const [port, tag] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const only = a[a.indexOf("--only") + 1].split(",");
const extra = a.includes("--q") ? a[a.indexOf("--q") + 1] : "";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// a dock whose test id is not its page cell's name: the cell that mounts it
const CELLOF = { "w-trigr-h": "w-trigr", "w-daraksha-site": "w-daraksha" };
const U = (c, x = "") => `http://127.0.0.1:${port}/?c=dock-wi8&cell=${CELLOF[c] ?? c}${x}${extra}`;
const out = { engine, tag, port, extra };
const log = (s) => console.log(s);
const fx = (v) => (v == null ? v : +(+v).toFixed(2));
const alphaOf = (c) => { const m = /rgba?\(([^)]*)\)/.exec(c || ""); if (!m) { const o = /\/\s*([\d.]+)\)/.exec(c || ""); return o ? +o[1] : (c && c !== "transparent" ? 1 : 0); } const p = m[1].split(/[ ,/]+/).filter(Boolean); return p.length > 3 ? +p[3] : 1; };
const edgeLayer = (bs) => /0px 0px 0px 1px inset|inset 0px 0px 0px 1px/.test(bs || "");
let browser;
try {
    browser = await pw[engine].launch({ headless: true, ...(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-2287/pw_run.sh` } : {}) });
    const ctx = async (o = {}) => { const c = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: "light", ...o }); return [c, await c.newPage()]; };
    const openByHover = async (p, sel) => {
        const b = await p.locator(sel).boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
        await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {});
        await p.waitForFunction((s) => !document.querySelector(s).hasAttribute("data-morphing"), sel, { timeout: 4000 }).catch(() => {});
        await sleep(700);
    };
    const load = async (p, url, sel) => { await p.goto(url); await p.waitForSelector(sel, { timeout: 30000 }); await p.evaluate(() => document.fonts.ready); await p.mouse.move(4, 890); await sleep(900); };
    // in-page: from now, the time the root next drops `expanded` (rAF-polled), with the frame interval median
    const FOLDWATCH = (sel) => new Promise((res) => { const d = document.querySelector(sel); const t0 = performance.now(); let last = t0; const gaps = []; const tick = (t) => { if (last !== t0) gaps.push(t - last); last = t; if (!d.classList.contains("expanded")) { gaps.sort((x, y) => x - y); res({ at: performance.now() - t0, med: gaps[gaps.length >> 1] }); } else if (performance.now() - t0 < 12000) requestAnimationFrame(tick); else res({ at: null, med: null }); }; requestAnimationFrame(tick); });

    if (only.includes("vpane")) {
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-vpane]";
            await load(p, U("w-vpane"), sel);
            await openByHover(p, sel);
            const FR = () => new Promise((res) => { const pane = document.querySelector("[data-testid=w-vpane-pane]"); const d = document.querySelector("[data-testid=w-vpane]"); const rows = [], t0 = performance.now(); const eop = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; }; const tick = () => { const r = pane.getBoundingClientRect(); rows.push({ t: +(performance.now() - t0).toFixed(1), x: +r.left.toFixed(2), op: +eop(pane).toFixed(3), morph: d.hasAttribute("data-morphing") }); if (performance.now() - t0 < 900) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const fP = p.evaluate(FR); await sleep(30); await p.mouse.click(4, 890); const fr = await fP;
            const i0 = fr.findIndex((r) => r.morph);
            const rest = fr[Math.max(0, i0 - 1)].x;
            const shown = fr.filter((r, i) => i >= i0 && r.op >= 0.1);
            const worst = shown.reduce((m, r) => (Math.abs(r.x - rest) > Math.abs(m.x - rest) ? r : m), shown[0] ?? { x: rest, t: null, op: null });
            const off = fx(Math.abs(worst.x - rest));
            const gaps = fr.slice(1).map((r, i) => r.t - fr[i].t).sort((x, y) => x - y);
            out.vpane = { frames: fr.length, shownFrames: shown.length, rest, worstOff: off, worstAt: worst.t, worstOp: worst.op, largestGap: fx(gaps.at(-1)), ok: off <= 0.5, rows: fr };
            log(`vpane w-vpane fold: over the ${shown.length} frames the pane paints at 0.1 or more, its cross start is at most ${off} px off its rest (at +${worst.t} ms, opacity ${worst.op}; bound 0.5; largest row gap ${fx(gaps.at(-1))} ms) -> ${off <= 0.5 ? "pass" : "FAIL"}`);
        } finally { await c.close(); }
    }

    if (only.includes("waits")) {
        out.waits = [];
        const want = { hover: 2400, focus: 2400, press: 6000, mount: 6000, expand: 6000, "ctl-hover": 2400, "ctl-press": 3000 };
        const judge = (cause, w) => { const W = want[cause]; const ok = w.at != null && w.at >= W && w.at <= W + 120 + w.med; out.waits.push({ cause, foldMs: fx(w.at), frame: fx(w.med), want: W, ok }); log(`waits ${cause}: folds ${fx(w.at)} ms after its cause ends (the ruling's window ${W} to ${W} + 120 + one frame ${fx(w.med)} ms) -> ${ok ? "pass" : "FAIL"}`); };
        for (const cause of ["hover", "focus", "expand", "ctl-hover"]) {
            const [c, p] = await ctx();
            try {
                const id = cause === "ctl-hover" ? "w-ctl" : "w-pill", sel = `[data-testid=${id}]`;
                await load(p, U(id), sel);
                if (cause === "hover" || cause === "ctl-hover") { await openByHover(p, sel); const w = p.evaluate(FOLDWATCH, sel); await p.mouse.move(4, 890); judge(cause, await w); }
                else if (cause === "focus") {
                    await p.locator(`${sel} [data-glass-dock-seat], ${sel} button`).first().focus();
                    await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {}); await sleep(900);
                    const w = p.evaluate(FOLDWATCH, sel); await p.evaluate(() => (document.activeElement)?.blur()); judge(cause, await w);
                } else {
                    await p.evaluate(() => window.__dockApi?.value?.expand());
                    const w = p.evaluate(FOLDWATCH, sel); judge(cause, await w);
                }
            } finally { await c.close(); }
        }
        for (const cause of ["press", "ctl-press"]) {
            const [c, p] = await ctx({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
            try {
                const id = cause === "ctl-press" ? "w-ctl" : "w-pill", sel = `[data-testid=${id}]`;
                await load(p, U(id), sel);
                const b = await p.locator(sel).boundingBox();
                await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
                await p.waitForFunction((s) => document.querySelector(s).classList.contains("expanded"), sel, { timeout: 8000 }).catch(() => {});
                const w = p.evaluate(FOLDWATCH, sel); judge(cause, await w);
            } finally { await c.close(); }
        }
        {
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-valuejs]";
                // the mount's time: an init script notes performance.now() when the dock's root first exists
                await c.addInitScript(() => { const mo = new MutationObserver(() => { if (!window.__h13mount && document.querySelector("[data-testid=w-valuejs]")) { window.__h13mount = performance.now(); mo.disconnect(); } }); mo.observe(document, { childList: true, subtree: true }); });
                await p.goto(U("w-valuejs")); await p.waitForSelector(sel, { timeout: 30000 });
                const open = await p.evaluate((s) => document.querySelector(s).classList.contains("expanded"), sel);
                const w0 = await p.evaluate(() => performance.now() - (window.__h13mount ?? performance.now()));
                const w = await p.evaluate(FOLDWATCH, sel);
                judge("mount", { at: w.at == null ? null : w.at + w0, med: w.med });
                out.waits.at(-1).note = `mounted ${open ? "open" : "folded"}; timed from the cell's first read, not the mount itself (the mount precedes it by the page's load)`;
            } finally { await c.close(); }
        }
    }

    if (only.includes("clock")) {
        out.clock = [];
        const [c, p] = await ctx();
        try {
            const sel = "[data-testid=w-std]";
            await load(p, U("w-std"), sel);
            await openByHover(p, sel);
            const seats = await p.evaluate((s) => [...document.querySelectorAll(`${s} [data-glass-dock-seat]`)].map((e) => ({ id: e.getAttribute("data-testid"), cur: e.getAttribute("aria-current") })), sel);
            const other = seats.find((s) => s.id && !s.cur && /w-std-/.test(s.id) && !/home|settings|theme/.test(s.id))?.id;
            const REC = ({ id, ms }) => new Promise((res) => { const e = document.querySelector(`[data-testid=${id}]`); const rows = [], t0 = performance.now(); const tick = () => { const cs = getComputedStyle(e); rows.push({ t: performance.now() - t0, bg: cs.backgroundColor, col: cs.color, bs: cs.boxShadow }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const span = (rows, f) => { const v = rows.map((r) => f(r)); const i0 = v.findIndex((x, i) => i > 0 && x !== v[i - 1]); if (i0 < 0) return null; let i1 = i0; for (let i = i0; i < v.length; i++) if (v[i] !== v[i - 1]) i1 = i; return { from: rows[i0].t, to: rows[i1].t, ms: rows[i1].t - rows[i0].t, a: v[i0 - 1], b: v[i1] }; };
            const med = (rows) => { const g = rows.slice(1).map((r, i) => r.t - rows[i].t).sort((x, y) => x - y); return g[g.length >> 1]; };
            const B = await p.locator(`[data-testid=${other}]`).boundingBox();
            for (const [phase, act] of [["hover in", async () => p.mouse.move(B.x + B.width / 2, B.y + B.height / 2)], ["hover out", async () => p.mouse.move(B.x + B.width / 2, B.y - 30)]]) {
                const rp = p.evaluate(REC, { id: other, ms: 500 }); await sleep(20); await act(); const rows = await rp; const m = med(rows);
                for (const [k, f] of [["background", (r) => r.bg], ["colour", (r) => r.col], ["edge", (r) => r.bs]]) { const s = span(rows, f); if (!s) continue; const ok = s.ms <= 120 + m; out.clock.push({ phase, seat: other, k, ms: fx(s.ms), frame: fx(m), from: s.a, to: s.b, ok }); log(`clock ${phase} ${other} ${k}: ${fx(s.ms)} ms from its first changing frame to its rest (bound 120 + one frame ${fx(m)}) ${s.a.slice(0, 40)} -> ${s.b.slice(0, 40)} -> ${ok ? "pass" : "FAIL"}`); }
            }
            const RECM = ({ sel, ms }) => new Promise((res) => { const rows = [], t0 = performance.now(); const tick = () => { const e = document.querySelector(`${sel} .dock-run-mark`); const cs = e ? getComputedStyle(e) : null; rows.push({ t: performance.now() - t0, bg: cs ? cs.backgroundColor : "none", col: "", bs: cs ? cs.boxShadow : "none" }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
            const mp = p.evaluate(RECM, { sel, ms: 600 });
            const rp = p.evaluate(REC, { id: other, ms: 600 }); await sleep(20); await p.locator(`[data-testid=${other}]`).click(); const rows = await rp; const m = med(rows);
            const mrows = await mp;
            for (const [k, f] of [["the mark's background", (r) => r.bg], ["the mark's edge", (r) => r.bs]]) { const sp = span(mrows, f); if (!sp) { log(`clock made current, the run's mark ${k}: no change`); continue; } const ok = sp.ms <= 120 + m; out.clock.push({ phase: "made current", seat: "mark", k, ms: fx(sp.ms), frame: fx(m), from: sp.a, to: sp.b, ok }); log(`clock made current, the run's mark ${k}: ${fx(sp.ms)} ms (bound 120 + one frame ${fx(m)}) ${sp.a.slice(0, 50)} -> ${sp.b.slice(0, 50)} -> ${ok ? "pass" : "FAIL"}`); }
            for (const [k, f] of [["background", (r) => r.bg], ["edge", (r) => r.bs]]) { const s = span(rows, f); if (!s) { log(`clock made current ${other} ${k}: no change`); continue; } const ok = s.ms <= 120 + m; out.clock.push({ phase: "made current", seat: other, k, ms: fx(s.ms), frame: fx(m), from: s.a, to: s.b, ok }); log(`clock made current ${other} ${k}: ${fx(s.ms)} ms (bound 120 + one frame ${fx(m)}) ${s.a.slice(0, 50)} -> ${s.b.slice(0, 50)} -> ${ok ? "pass" : "FAIL"}`); }
        } finally { await c.close(); }
    }

    if (only.includes("edge")) {
        out.edge = [];
        const rec = (cell, want, bs, note = "") => { const has = edgeLayer(bs); const ok = has === want; out.edge.push({ cell, want: want ? "edge" : "bare", has, bs, ok, note }); log(`edge ${cell}: ${has ? "draws" : "draws no"} 1 px inset edge (wanted ${want ? "the edge" : "bare"})${note ? ` (${note})` : ""} [${(bs || "").slice(0, 90)}] -> ${ok ? "pass" : "FAIL"}`); };
        { // fourier's theme-seat form in dark: a DockControl with aria-pressed alone
            const [c, p] = await ctx({ colorScheme: "dark" });
            try {
                const sel = "[data-testid=w-std]"; await load(p, U("w-std", "&scheme=dark"), sel);
                await p.evaluate(() => document.documentElement.classList.add("dark"));
                await openByHover(p, sel);
                const bs = await p.evaluate(() => { const e = document.querySelector("[data-testid=w-std-settings]"); e.setAttribute("aria-pressed", "true"); return new Promise((r) => setTimeout(() => r(getComputedStyle(e).boxShadow), 400)); });
                rec("aria-pressed alone, dark (fourier's theme seat)", false, bs, "w-std-settings given aria-pressed=true, no data-active");
            } finally { await c.close(); }
        }
        { // an icon trigger with its menu open
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-trigr-h]"; await load(p, U("w-trigr-h"), sel); await openByHover(p, sel);
                await p.locator("[data-testid=w-trigr-h-run]").click(); await sleep(500);
                const bs = await p.evaluate(() => { const e = document.querySelector("[data-testid=w-trigr-h-run]"); return `${e.getAttribute("aria-expanded")}|${getComputedStyle(e).boxShadow}`; });
                const [exp, b] = bs.split("|"); rec("an icon trigger with its menu open", false, b, `aria-expanded=${exp}`);
            } finally { await c.close(); }
        }
        { // a shape="tab" seat with `active` (its attribute, data-active)
            const [c, p] = await ctx();
            try {
                const sel = "[data-testid=w-ha]"; await load(p, U("w-ha"), sel); await openByHover(p, sel);
                const bs = await p.evaluate((s) => { const tabs = [...document.querySelectorAll(`${s} .dock-tab-button`)]; const e = tabs.find((t) => !t.hasAttribute("aria-current")) ?? tabs[0]; if (!e) return "no tab"; e.setAttribute("data-active", ""); return new Promise((r) => setTimeout(() => r(getComputedStyle(e).boxShadow), 400)); }, sel);
                rec("a shape=tab seat with data-active", true, bs);
            } finally { await c.close(); }
        }
        { // the seat that paints in the mark's place under Reduce Motion
            const [c, p] = await ctx({ reducedMotion: "reduce" });
            try {
                const sel = "[data-testid=w-seat]"; await load(p, U("w-seat"), sel); await openByHover(p, sel);
                const bs = await p.evaluate((s) => { const e = document.querySelector(`${s} [aria-current]:not([aria-current="false"])`); return e ? getComputedStyle(e).boxShadow : "no current seat"; }, sel);
                rec("the current seat under Reduce Motion", true, bs);
            } finally { await c.close(); }
        }
    }

    if (only.includes("relay")) {
        out.relay = [];
        const READ = (sel) => { const d = document.querySelector(sel); const P = d.querySelector(":scope > .dock-plate"); const pr = P.getBoundingClientRect(); const cs = getComputedStyle(d); const dockR = Math.min(parseFloat(getComputedStyle(P).borderTopLeftRadius) || 0, Math.min(pr.width, pr.height) / 2); const md = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--radius-md")) * (getComputedStyle(document.documentElement).getPropertyValue("--radius-md").includes("rem") ? 16 : 1); const padB = parseFloat(cs.paddingBlockStart); const pill = d.classList.contains("shape-pill"); const vis = (e) => { const r = e.getBoundingClientRect(); return r.width > 0.5 && r.height > 0.5 && r.right > pr.left && r.left < pr.right; }; const seats = [...d.querySelectorAll("[data-glass-dock-seat]")].filter(vis).map((e) => { const r = e.getBoundingClientRect(); const rr = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0; return { id: e.getAttribute("data-testid") || e.getAttribute("aria-label") || e.className.split(" ")[0], x: r.left, y: r.top, w: r.width, h: r.height, r: Math.min(rr, Math.min(r.width, r.height) / 2) }; }); return { dockR, padB, md, pill, P: { x: pr.left, y: pr.top, w: pr.width, h: pr.height }, seats, shape: [...d.classList].find((k) => k.startsWith("shape-")) }; };
        const cells = [["w-seat"], ["w-std"], ["w-vert"], ["w-cockpit"], ["w-ctl"], ["w-rounded"], ["w-roundf"], ["w-pill"], ["w-rounded", "16px"], ["w-rounded", "28px"]];
        for (const [id, host] of cells) {
            const [c, p] = await ctx();
            try {
                const sel = `[data-testid=${id}]`;
                if (host) await p.addInitScript(([s, v]) => { const st = document.createElement("style"); st.textContent = `${s} { --radius-card: ${v}; }`; const put = () => { if (document.head && !st.isConnected) { document.head.appendChild(st); return true; } return false; }; if (!put()) { const mo = new MutationObserver(() => { if (put()) mo.disconnect(); }); mo.observe(document, { childList: true, subtree: true }); } }, [sel, host]);
                await load(p, U(id), sel);
                await openByHover(p, sel);
                const s = await p.evaluate(READ, sel);
                const law = s.pill ? null : Math.max(s.md, s.dockR - s.padB);
                let worst = 0, at = "";
                for (const e of s.seats) { const want = law == null ? Math.min(e.w, e.h) / 2 : Math.min(law, Math.min(e.w, e.h) / 2); const off = Math.abs(e.r - want); if (off > worst) { worst = off; at = `${e.id} ${fx(e.r)} against ${fx(want)}`; } }
                const conc = !s.pill && s.dockR - s.padB >= s.md;
                let concOff = null;
                if (conc && s.seats.length) { const ss = [...s.seats].sort((u, v) => u.x - v.x); const f = ss[0], l = ss.at(-1); const st = (f.x - s.P.x) - (s.dockR - f.r), en = (s.P.x + s.P.w - l.x - l.w) - (s.dockR - l.r); concOff = fx(Math.max(Math.abs(st), Math.abs(en))); }
                const ok = worst <= 0.5 && (concOff == null || concOff <= 0.5);
                out.relay.push({ cell: id, host: host ?? null, shape: s.shape, dockR: fx(s.dockR), padB: s.padB, law: fx(law), worst: fx(worst), at, concentric: conc ? concOff : "does not apply", ok });
                log(`relay ${id}${host ? ` --radius-card ${host}` : ""} (${s.shape}): dock ${fx(s.dockR)} px, block padding ${s.padB}, the law ${law == null ? "a circle (pill)" : fx(law)}; seats ${s.seats.length}, worst ${fx(worst)} px (${at}); concentric ends ${conc ? `${concOff} px` : `do not apply (${fx(s.dockR - s.padB)} under ${s.md})`} -> ${ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
        { // the in-dock controls' corners
            const [c, p] = await ctx();
            try {
                for (const [id, parts] of [["w-trigr-h", ["w-trigr-h-start", "w-trigr-h-run", "w-trigr-h-end"]], ["w-segpair", ["w-segpair-seg"]]]) {
                    const sel = `[data-testid=${id}]`; await load(p, U(id), sel); await openByHover(p, sel);
                    const rs = await p.evaluate((ids) => ids.map((i) => { const e = document.querySelector(`[data-testid=${i}]`); if (!e) return `${i} none`; const ind = e.querySelector(".segmented-indicator") ?? e; const r = ind.getBoundingClientRect(); return `${i}${ind !== e ? " indicator" : ""} ${getComputedStyle(ind).borderTopLeftRadius} (${r.width.toFixed(0)}x${r.height.toFixed(0)})`; }), parts);
                    out.relay.push({ cell: id, controls: rs }); log(`relay controls ${id}: ${rs.join("; ")}`);
                }
            } finally { await c.close(); }
        }
    }

    if (only.includes("shadows")) {
        out.shadows = [];
        const COUNT = (sel) => { const d = document.querySelector(sel); if (!d) return null; const split = (bs) => (bs && bs !== "none" ? bs.split(/,(?![^(]*\))/).map((x) => x.trim()) : []); const parts = [["root", d], ["plate", d.querySelector(":scope > .dock-plate")], ["capsule", d.querySelector(".dock-capsule-plate")]].filter(([, e]) => e); const r = {}; for (const [k, e] of parts) { const L = split(getComputedStyle(e).boxShadow); r[k] = { outer: L.filter((x) => !/inset/.test(x) && !/^(?:transparent|rgba\(0, 0, 0, 0\))\s+0px\s+0px\s+0px/.test(x) && !/0px 0px 0px( 0px)?$/.test(x)).length, inset: L.filter((x) => /inset/.test(x)).length }; } return r; };
        const cells = ["w-std", "w-pill", "w-gregg", "w-greggfig", "w-kf", "w-kfcode", "w-valuejs", "w-films", "w-fourier", "w-daraksha-site", "w-ha"];
        for (const id of cells) {
            const [c, p] = await ctx();
            try {
                const sel = `[data-testid=${id}]`; await load(p, U(id), sel);
                if (extra.includes("flat=1")) await p.evaluate((s) => document.querySelector(s).style.setProperty("--shadow-dock-override", "0 0 0 transparent"), sel);
                if (extra.includes("none=1")) await p.evaluate((s) => document.querySelector(s).style.setProperty("--shadow-dock-override", "none"), sel);
                const f = await p.evaluate(COUNT, sel); await openByHover(p, sel); const o = await p.evaluate(COUNT, sel);
                const tot = (r) => (r ? Object.values(r).reduce((n, x) => n + x.outer, 0) : null);
                const rims = (r) => (r?.plate ? r.plate.inset : 0);
                const want = extra.includes("flat=1") || extra.includes("none=1") ? 0 : 1;
                const ok = tot(f) === want && tot(o) === want && rims(f) >= 2 && rims(o) >= 2;
                out.shadows.push({ cell: id, folded: f, open: o, ok });
                log(`shadows ${id}: outer layers folded ${tot(f)} ${JSON.stringify(f)}, open ${tot(o)} ${JSON.stringify(o)} (wanted ${want}, the plate's rims kept) -> ${ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }

    if (only.includes("corners")) {
        out.corners = [];
        const PROBE = (sel) => { const d = document.querySelector(sel); const P = d.querySelector(":scope > .dock-plate:not(.dock-capsule-plate)"); const r = P.getBoundingClientRect(); const shape = [...d.classList].find((k) => k.startsWith("shape-")) ?? "shape-rounded"; let pr = d.querySelector(":scope > [data-h13-corner]"); if (!pr) { pr = document.createElement("i"); pr.setAttribute("data-h13-corner", ""); d.appendChild(pr); } const tok = shape === "shape-card" ? "var(--dock-card-radius, var(--radius-dock-card))" : shape === "shape-pill" ? `min(var(--radius-dock), ${Math.min(r.width, r.height) / 2}px)` : "var(--radius-card)"; pr.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;inset-inline-start:0;inset-block-start:0;inline-size:${r.width}px;block-size:${r.height}px;border-radius:${tok}`; const want = Math.min(parseFloat(getComputedStyle(pr).borderTopLeftRadius) || 0, Math.min(r.width, r.height) / 2); const used = Math.min(parseFloat(getComputedStyle(P).borderTopLeftRadius) || 0, Math.min(r.width, r.height) / 2); return { shape, folded: d.classList.contains("collapsed"), w: r.width, h: r.height, want, used }; };
        const FRAMES = ({ sel, ms }) => new Promise((res) => { const f = new Function("s", `return (${window.__h13probe})(s)`); const rows = [], t0 = performance.now(); const tick = () => { rows.push({ t: performance.now() - t0, ...f(sel) }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
        for (const [id, prop, val] of [["w-rounded"], ["w-card"], ["w-pill"], ["w-vert"], ["w-rounded", "--radius-card", "12px"], ["w-pill", "--radius-dock", "1rem"]]) {
            const [c, p] = await ctx();
            try {
                const sel = `[data-testid=${id}]`;
                // the host's token is CSS the page has before the dock mounts (an init script adds the rule), as a site's
                // stylesheet is; set at run time it reaches no sync until something else moves the dock
                if (prop) await p.addInitScript(([s, k, v]) => { const st = document.createElement("style"); st.textContent = `${s} { ${k}: ${v}; }`; const put = () => { if (document.head && !st.isConnected) { document.head.appendChild(st); return true; } return false; }; if (!put()) { const mo = new MutationObserver(() => { if (put()) mo.disconnect(); }); mo.observe(document, { childList: true, subtree: true }); } }, [sel, prop, val]);
                await load(p, U(id), sel);
                await p.evaluate((src) => { window.__h13probe = src; }, PROBE.toString());
                await sleep(200);
                const b = await p.locator(sel).boundingBox();
                let worst = 0, at = "", n = 0, rest = {};
                for (const act of ["open", "fold"]) {
                    const rp = p.evaluate(FRAMES, { sel, ms: 1100 }); await sleep(30);
                    if (act === "open") await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 2 }); else await p.mouse.click(4, 890);
                    const rows = await rp;
                    for (const r of rows) { n++; const off = Math.abs(r.used - r.want); if (off > worst) { worst = off; at = `${act} +${r.t.toFixed(0)} ms ${r.folded ? "folded" : "open"} used ${r.used.toFixed(2)} want ${r.want.toFixed(2)} (${r.w.toFixed(0)}x${r.h.toFixed(0)})`; } }
                    rest[act] = { used: fx(rows.at(-1).used), want: fx(rows.at(-1).want), folded: rows.at(-1).folded, shape: rows.at(-1).shape };
                    await sleep(400);
                }
                const ok = worst <= 0.5;
                out.corners.push({ cell: id, host: prop ? `${prop}: ${val}` : null, frames: n, worst: fx(worst), at, rest, ok });
                log(`corners ${id}${prop ? ` ${prop}: ${val}` : ""} (${rest.open.shape}): over ${n} frames of an open and a fold the used corner is at most ${fx(worst)} px off its token${at ? ` (${at})` : ""}; at rest open ${rest.open.used} (token ${rest.open.want}), folded ${rest.fold.used} (token ${rest.fold.want}) -> ${ok ? "pass" : "FAIL"}`);
            } finally { await c.close(); }
        }
    }

    if (only.includes("bscope")) {
        out.bscope = [];
        const FR = ({ sel, ms }) => new Promise((res) => { const d = document.querySelector(sel); let item = d; while (item.parentElement && item.parentElement.children.length < 2 && item.parentElement !== document.body) item = item.parentElement; const sibs = item.parentElement ? [...item.parentElement.children].filter((e) => e !== item) : []; const rows = [], t0 = performance.now(); const tick = () => { const r = d.getBoundingClientRect(); rows.push({ t: performance.now() - t0, d: [r.left, r.right], s: sibs.map((e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right]; }), bs: getComputedStyle(d.querySelector(":scope > .dock-plate") ?? d).boxShadow }); if (performance.now() - t0 < ms) requestAnimationFrame(tick); else res(rows); }; requestAnimationFrame(tick); });
        for (const id of ["w-kf", "w-greggfig", "w-valuejs", "w-kfcode", "pager"]) for (const w of [1440, 390]) {
            const [c, p] = await ctx({ viewport: { width: w, height: 900 } });
            try {
                // `pager`: the demo's own pager dock (demo/shell, `.demo-bottom-dock`), on the demo's first page
                const sel = id === "pager" ? ".demo-bottom-dock .glass-dock" : `[data-testid=${id}]`;
                if (id === "pager") { await p.goto(`http://127.0.0.1:${port}/`); const ok = await p.waitForSelector(sel, { timeout: 15000 }).then(() => true).catch(() => false); if (!ok) { log(`bscope pager ${w}: no pager dock on the demo's first page`); continue; } await p.mouse.move(4, 890); await sleep(900); }
                else await load(p, U(id), sel);
                const b = await p.locator(sel).boundingBox(); if (!b) { log(`bscope ${id} ${w}: no box`); continue; }
                const rp = p.evaluate(FR, { sel, ms: 1400 }); await sleep(30); await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await sleep(900); await p.mouse.click(4, 890); const rows = await rp;
                const r0 = rows[0]; let moved = 0; for (const r of rows) r.s.forEach((s, i) => { for (let k = 0; k < 3; k++) moved = Math.max(moved, Math.abs(s[k] - r0.s[i][k])); });
                const grow = fx(Math.max(...rows.map((r) => r.d[1] - r.d[0])) - (r0.d[1] - r0.d[0]));
                const dl = fx(Math.max(...rows.map((r) => Math.abs(r.d[0] - r0.d[0])))), dr = fx(Math.max(...rows.map((r) => Math.abs(r.d[1] - r0.d[1]))));
                const shadows = new Set(rows.map((r) => r.bs)).size;
                out.bscope.push({ cell: id, width: w, siblings: r0.s.length, siblingMove: fx(moved), growth: grow, startMove: dl, endMove: dr, shadowValues: shadows });
                log(`bscope ${id} ${w}: ${r0.s.length} sibling(s) in its row moved at most ${fx(moved)} px; the root grew ${grow} px, its start moved ${dl} and its end ${dr}; ${shadows} box-shadow value(s) over the frames`);
            } finally { await c.close(); }
        }
    }
} finally {
    if (browser) await browser.close();
}
writeFileSync(new URL(`../../logs/m13-cells-${tag}.${engine}.json`, import.meta.url), JSON.stringify(out, null, 1));
