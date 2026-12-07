// cover10.mjs <port> <tag> [--part k/n | --merge]: MEASURE-10 part H10 (RU-130, RU-181). m9/cover9.mjs's drive on the tenth
// tree (.m10-tip, the ninth tip a5a4fe546's src) with the cells RU-181 adds, each driven by its own steps:
//   zoom    G-14's zoom harness: release-10-1-3's edge-anchored dock under an ancestor `zoom: 1.25`, anchored right, left,
//           bottom and top (the published zoom tests' page, `release-10-1-5-fix-10-zoom.spec.ts:6`), under cover9's drive
//   rm      every reduced-motion scenario (scenarios-m3's *-rm.json, the tenth's copy where scenarios-m10 has one), its
//           steps run as the probe runs them, with no sampler: a settle waits its quiet time plus 700 ms, a mark is a no-op
//   scroll  the scroll-offset cells, p3-seat-long-coarse (g4-scroll's) and p3-fold-seatscroll-coarse, by their steps
//   xfout   w-xfout, the DockCrossfade outside a dock: its key swapped short, long, short, long, at 1440 fine and with
//           reduced motion
// The tenth's new measure cells (mkpage10.py) join cover9's cell list. Every context is read once; with --part k/n only
// the contexts whose index is k mod n run (so each part takes this seat's lock briefly), and each part writes its raw line
// map to logs/m10-cover-<tag>.part<k>.json. --merge reads the parts and writes logs/m10-cover-<tag>.json: per file the
// code lines, mapped, reached by cover9's drive alone ("base"), reached by all, and the never-reached ranges of both.
// cover9.mjs <port> <tag>: MEASURE-9 part H, item H12 (RU-109 as amended for C8-M12): which code lines of
// src/components/dock no cell reaches. Chromium (V8's block coverage is Chromium's), the headless shell, on the tip's dev
// server (the source served unminified, each module with its inline source map). Every cell of the measure page
// (?c=dock-wi8&cell=...), every composition of dock-comp, and the dock harness pages of tests-visual, each in a new
// context at 1440 by 900 fine and again at 390 by 844 coarse (touch, a mobile viewport), and driven alike: loaded, the
// first dock hovered (or tapped) open, its first run seat pressed, Tab and the arrow keys through it, Escape, a press
// outside, the page scrolled, the viewport resized and back, then 1.2 s. Coverage is kept across navigations and read
// once per context; a byte range's count is the innermost range's, and a source line counts as reached when any of its
// mapped positions ran in any context. Per file of src/components/dock: the code lines (the counter's rule:
// s8/codelines.mjs) with a mapping, those reached, and those never reached, as ranges. CSS is not covered.
// Output: logs/m9-cover-<tag>.json and a text summary on stdout. One browser, a context per cell, closed in finally.
import { createRequire } from "node:module";
import { writeFileSync, readFileSync, readdirSync, existsSync } from "node:fs";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const { SourceMapConsumer } = require("source-map-js");
const [port, tag] = process.argv.slice(2);
const argv = process.argv.slice(2);
const PART = argv.includes("--part") ? argv[argv.indexOf("--part") + 1].split("/").map(Number) : null;
const MERGE = argv.includes("--merge");
const T = "/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8/.m10-tip";
const CELLS = "w-atlas w-atlas-preset w-card w-color w-ctl w-ctl-mix w-ctl-own w-ctl1 w-ctl6 w-ctlm w-ctlout w-daraksha w-dk w-docks w-figure w-flow w-fourier w-fourier-app w-g7 w-g8 w-glyphs w-group w-inflow w-kf w-kfcode w-kfs w-layers w-long w-lseats w-many w-outlet w-persist w-pill w-pwords w-rail w-railp w-rim w-rounded w-sci w-seat w-seatset w-segpair w-std w-tall w-tallrow w-tiers w-transport w-trig w-two w-valuejs w-vert w-wide w-words w-xf w-roundf w-speedtest w-ha w-arail w-ring w-ringd w-xfout w-kfedge w-cockpit w-blockpad w-slides w-curword w-seatset184".split(" ");
const COMP = "action-row canvas-tools chrome corner-controls dials figure-tools fission loose nav pager pill rail transport wash".split(" ");
const HARN = ["release-10-1-1/harness", "release-10-1-2/harness", "release-10-1-3/harness", "release-10-1-5/harness", "release-11-0-1/harness", "release-11-0-2/fold-harness", "release-11-0-2/fold-content-harness", "release-11-0-2/press-harness", "release-11-0-2/hover-harness", "release-11-0-2/popover-harness", "release-11-0-2/rail-harness", "release-11-0-2/static-harness", "release-11-0-2/radius-harness", "release-11-0-2/wheel-harness", "release-11-0-2/cutcap-harness", "ro-loop/ro-harness", "b7-shape/harness", "u-b7/harness"];
const ZOOM = ["right", "left", "bottom", "top"].map((a) => `/tests-visual/release-10-1-3/harness.html?scene=edge-anchor&anchor=${a}&seat=anchored&zoom=1.25`);
const URLS = [...CELLS.map((c) => `/?c=dock-wi8&cell=${c}`), ...COMP.map((p) => `/?c=dock-comp&page=${p}&ground=flat`), ...HARN.map((h) => `/tests-visual/${h}.html`), ...ZOOM];
const BASE = new Set([...CELLS.slice(0, CELLS.length - 13).map((c) => `/?c=dock-wi8&cell=${c}`), ...COMP.map((p) => `/?c=dock-comp&page=${p}&ground=flat`), ...HARN.map((h) => `/tests-visual/${h}.html`)]);  // cover9's own contexts, for the "base" column
const H = new URL("..", import.meta.url).pathname;
const scen = (n) => { for (const d of ["scenarios-m10", "scenarios-m3", "scenarios-p3", "scenarios"]) { try { return JSON.parse(readFileSync(`${H}${d}/${n}.json`, "utf8")); } catch {} } return null; };
const RM = [...new Set(readdirSync(`${H}scenarios-m3`).filter((f) => /-rm\.json$/.test(f)).map((f) => f.replace(/\.json$/, "")))].sort();
const XF = (rm) => ({ name: `xfout${rm ? "-rm" : ""}`, url: "/?c=dock-wi8&cell=w-xfout", ready: "[data-testid=w-xfout]", cells: [{ w: 1440, h: 900, pointer: "fine", scheme: "light", reducedMotion: rm }],
    steps: ["long", "short", "long", "short"].flatMap((f) => [{ do: "click", sel: `[data-testid=w-xfout-${f}]` }, { do: "wait", ms: 900 }]) });
const SCEN = [...RM.map(scen), scen("p3-seat-long-coarse"), scen("p3-fold-seatscroll-coarse"), XF(false), XF(true)].filter(Boolean);
const D = "/src/components/dock/";
// per source file: line -> reached (true) / mapped and never reached (false)
const lines = new Map();
const maps = new Map();
const linesBase = new Map();
const done = [];
function absorb(entry, base) {
    const u = new URL(entry.url);
    if (!u.pathname.startsWith(D) || /[?&]type=style|\.css$/.test(u.pathname + u.search)) return;
    const file = u.pathname.slice(1);
    const src = entry.source ?? "";
    const m = src.match(/\/\/# sourceMappingURL=data:application\/json;(?:charset=utf-8;)?base64,([A-Za-z0-9+/=]+)\s*$/);
    if (!m) return;
    const key = entry.url;
    let cons = maps.get(key);
    if (!cons) { cons = new SourceMapConsumer(JSON.parse(Buffer.from(m[1], "base64").toString("utf8"))); maps.set(key, cons); }
    // the count at each offset: ranges painted from the widest to the narrowest
    const counts = new Int32Array(src.length).fill(-1);
    const ranges = entry.functions.flatMap((f) => f.ranges).sort((a, b) => b.endOffset - b.startOffset - (a.endOffset - a.startOffset));
    for (const r of ranges) counts.fill(r.count, r.startOffset, Math.min(r.endOffset, src.length));
    const starts = [0];
    for (let i = 0; i < src.length; i++) if (src.charCodeAt(i) === 10) starts.push(i + 1);
    const own = lines.get(file) ?? new Map();
    const ownB = linesBase.get(file) ?? new Map();
    cons.eachMapping((mp) => {
        if (mp.originalLine == null || !mp.source) return;
        if (!mp.source.replace(/^.*\/src\//, "src/").endsWith(file.replace(/^src\//, "")) && !mp.source.endsWith(file.split("/").pop())) return;
        const off = (starts[mp.generatedLine - 1] ?? 0) + mp.generatedColumn;
        const c = counts[off];
        if (c === -1 || c === undefined) return;
        const was = own.get(mp.originalLine);
        own.set(mp.originalLine, was === true || c > 0);
        if (base) { const wb = ownB.get(mp.originalLine); ownB.set(mp.originalLine, wb === true || c > 0); }
    });
    lines.set(file, own);
    if (base) linesBase.set(file, ownB);
}
async function drive(page, coarse) {
    const dock = page.locator(".glass-dock").first();
    if (!(await dock.count())) return;
    const b = await dock.boundingBox().catch(() => null);
    if (!b) return;
    const cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    if (coarse) await page.touchscreen.tap(cx, cy).catch(() => {});
    else { await page.mouse.move(b.x - 20, cy); await page.mouse.move(cx, cy, { steps: 4 }); }
    await page.waitForTimeout(900);
    const seat = page.locator(".glass-dock .dock-run > *").first();
    if (await seat.count()) await seat.click({ timeout: 2000, force: true }).catch(() => {});
    await page.waitForTimeout(500);
    await page.keyboard.press("Tab").catch(() => {});
    for (const k of ["ArrowRight", "ArrowRight", "ArrowLeft", "End", "Home", "Escape"]) await page.keyboard.press(k).catch(() => {});
    await page.waitForTimeout(400);
    if (coarse) await page.touchscreen.tap(8, 830).catch(() => {}); else await page.mouse.click(1430, 890);
    await page.waitForTimeout(700);
    await page.mouse.wheel(0, 240).catch(() => {});
    await page.evaluate(() => scrollBy(0, 200)).catch(() => {});
    await page.waitForTimeout(300);
    const vp = page.viewportSize();
    await page.setViewportSize({ width: Math.round(vp.width * 0.6), height: vp.height });
    await page.waitForTimeout(500);
    await page.setViewportSize(vp);
    await page.waitForTimeout(1200);
}
// a scenario's steps, as probe.mjs runs them, with no sampler
async function steps(page, sc, coarse) {
    const pt = async (p, pos) => { if (Array.isArray(p)) return { x: p[0], y: p[1] }; if (p.rel) return { x: pos.x + p.rel[0], y: pos.y + p.rel[1] }; const b = await page.locator(p.sel).first().boundingBox(); if (!b) throw new Error("no element " + p.sel); const at = p.at || [0.5, 0.5]; return { x: b.x + b.width * at[0] + (p.dx || 0), y: b.y + b.height * at[1] + (p.dy || 0) }; };
    let pos = { x: 4, y: 4 };
    for (const st of sc.steps) {
        try {
            switch (st.do) {
                case "wait": await page.waitForTimeout(st.ms); break;
                case "settle": await page.waitForTimeout(Math.min(st.maxMs ?? 4000, (st.quietMs ?? 300) + 700)); break;
                case "waitChange": case "waitFraction": await page.waitForTimeout(600); break;
                case "hover": case "move": { pos = await pt(st.sel ? st : st.to, pos); await page.mouse.move(pos.x, pos.y, { steps: 4 }); break; }
                case "leave": { pos = await pt(st.to || [4, 4], pos); await page.mouse.move(pos.x, pos.y, { steps: 4 }); break; }
                case "click": { pos = await pt(st, pos); if (coarse) await page.touchscreen.tap(pos.x, pos.y); else await page.mouse.click(pos.x, pos.y); break; }
                case "down": { pos = st.sel ? await pt(st, pos) : st.to ? await pt(st.to, pos) : pos; await page.mouse.move(pos.x, pos.y); await page.mouse.down(); break; }
                case "up": await page.mouse.up(); break;
                case "key": await page.keyboard.press(st.key); break;
                case "keydown": await page.keyboard.down(st.key); break;
                case "keyup": await page.keyboard.up(st.key); break;
                case "focus": await page.evaluate((q) => document.querySelector(q)?.focus(), st.sel); break;
                case "eval": await page.evaluate(st.js); break;
                case "scroll": await page.mouse.wheel(st.dx || 0, st.dy || 0); break;
                case "viewport": await page.setViewportSize({ width: st.w, height: st.h }); break;
                default: break;  // mark: the sampler's, a no-op here
            }
        } catch (e) { errors.push(`${sc.name} step ${st.do}: ${String(e).slice(0, 120)}`); }
    }
    await page.waitForTimeout(800);
}
let browser;
const errors = [];
try {
    if (MERGE) throw "merge";
    browser = await pw.chromium.launch({ headless: true });
    const JOBS = [...[false, true].flatMap((coarse) => URLS.map((u) => ({ u, coarse, base: BASE.has(u) }))), ...SCEN.flatMap((sc) => sc.cells.map((c) => ({ sc, c })))];
    for (let j = 0; j < JOBS.length; j++) {
        if (PART && j % PART[1] !== PART[0]) continue;
        const job = JOBS[j];
        if (job.sc) {
            const { sc, c } = job; const coarse = c.pointer === "coarse";
            const ctx = await browser.newContext({ viewport: { width: c.w, height: c.h }, colorScheme: c.scheme === "dark" ? "dark" : "light", reducedMotion: c.reducedMotion ? "reduce" : "no-preference", ...(coarse ? { hasTouch: true, isMobile: true } : {}) });
            let page;
            try {
                page = await ctx.newPage();
                await page.coverage.startJSCoverage({ resetOnNavigation: false });
                await page.goto(`http://127.0.0.1:${port}${sc.url}`, { timeout: 60000 });
                if (sc.ready) await page.waitForSelector(sc.ready, { timeout: 20000 }).catch(() => {});
                await page.waitForTimeout(sc.warmMs ?? 600);
                await steps(page, sc, coarse);
            } catch (e) {
                errors.push(`${sc.name}: ${String(e).slice(0, 160)}`);
            } finally {
                if (page) { try { for (const e of await page.coverage.stopJSCoverage()) absorb(e, false); } catch (e) { errors.push(`coverage ${sc.name}: ${String(e).slice(0, 120)}`); } }
                await ctx.close();
            }
            done.push(sc.name);
            continue;
        }
        const { u, coarse } = job;
        const ctx = await browser.newContext({ viewport: coarse ? { width: 390, height: 844 } : { width: 1440, height: 900 }, ...(coarse ? { hasTouch: true, isMobile: true } : {}) });
        let page;
        try {
            page = await ctx.newPage();
            await page.coverage.startJSCoverage({ resetOnNavigation: false });
            await page.goto(`http://127.0.0.1:${port}${u}`, { timeout: 60000 });
            await page.waitForSelector(".glass-dock", { timeout: 20000 }).catch(() => {});
            await page.waitForTimeout(800);
            await drive(page, coarse);
        } catch (e) {
            errors.push(`${u} ${coarse ? "coarse" : "fine"}: ${String(e).slice(0, 160)}`);
        } finally {
            if (page) { try { for (const e of await page.coverage.stopJSCoverage()) absorb(e, job.base); } catch (e) { errors.push(`coverage ${u}: ${String(e).slice(0, 120)}`); } }
            await ctx.close();
        }
        done.push(`${u} ${coarse ? "coarse" : "fine"}`);
    }
} catch (e) {
    if (e !== "merge") throw e;
} finally {
    if (browser) await browser.close();
    const L = (u) => new URL(`../../logs/${u}`, import.meta.url);
    const ser = (m) => Object.fromEntries([...m].map(([f, o]) => [f, Object.fromEntries(o)]));
    if (PART) {
        writeFileSync(L(`m10-cover-${tag}.part${PART[0]}.json`), JSON.stringify({ part: PART, done, errors, lines: ser(lines), base: ser(linesBase) }));
        console.log(`part ${PART[0]}/${PART[1]}: ${done.length} contexts, errors ${errors.length}`);
        process.exit(0);
    }
    if (MERGE) {
        const add = (into, obj) => { for (const [f, o] of Object.entries(obj)) { const m = into.get(f) ?? new Map(); for (const [n, v] of Object.entries(o)) m.set(+n, m.get(+n) === true || v); into.set(f, m); } };
        for (let k = 0; existsSync(L(`m10-cover-${tag}.part${k}.json`)); k++) { const p = JSON.parse(readFileSync(L(`m10-cover-${tag}.part${k}.json`), "utf8")); add(lines, p.lines); add(linesBase, p.base); done.push(...p.done); errors.push(...p.errors); }
    }
    // the counter's rule on the tree's own file: a line is code unless blank or it opens or continues a comment
    const codeLines = (file) => {
        const L = readFileSync(`${T}/${file}`, "utf8").split("\n");
        const set = new Set();
        let inC = false, inStyle = false;
        L.forEach((l, i) => {
            const s = l.trim();
            if (/^<style/.test(s)) inStyle = true;
            if (inC) { if (s.includes("*/")) inC = false; return; }
            if (s.startsWith("/*") && !s.includes("*/")) { inC = true; return; }
            if (!s || s.startsWith("//") || s.startsWith("/*") || s.startsWith("<!--")) return;
            if (!inStyle) set.add(i + 1);
            if (/^<\/style>/.test(s)) inStyle = false;
        });
        return set;
    };
    const ranges = (ns) => { const out = []; let a = null, p = null; for (const n of ns) { if (a !== null && n === p + 1) { p = n; continue; } if (a !== null) out.push(a === p ? `${a}` : `${a}-${p}`); a = p = n; } if (a !== null) out.push(a === p ? `${a}` : `${a}-${p}`); return out; };
    const files = {};
    let tot = { code: 0, mapped: 0, reached: 0, never: 0 };
    for (const [file, own] of [...lines.entries()].sort()) {
        const code = codeLines(file);
        const mapped = [...own.keys()].filter((n) => code.has(n)).sort((x, y) => x - y);
        const never = mapped.filter((n) => own.get(n) === false);
        const ownB = linesBase.get(file) ?? new Map();
        const neverB = mapped.filter((n) => ownB.get(n) !== true);
        files[file] = { code: code.size, mapped: mapped.length, reached: mapped.length - never.length, never: never.length, neverRanges: ranges(never), neverBase: neverB.length, neverBaseRanges: ranges(neverB) };
        tot.code += code.size; tot.mapped += mapped.length; tot.reached += mapped.length - never.length; tot.never += never.length;
    }
    writeFileSync(L(`m10-cover-${tag}.json`), JSON.stringify({ tag, contexts: done.length, urls: URLS, scenarios: SCEN.map((x) => x.name), errors, total: tot, files }, null, 1));
    console.log(`contexts ${done.length}, errors ${errors.length}; script code lines ${tot.code}, mapped ${tot.mapped}, reached ${tot.reached}, never ${tot.never}`);
    for (const [f, r] of Object.entries(files)) console.log(`${String(r.never).padStart(4)} never of ${String(r.mapped).padStart(4)} mapped (${r.code} code; ${String(r.neverBase).padStart(4)} never on cover9's drive alone)  ${f}`);
}
