// row15.mjs <port> <tag> [--engine chromium|webkit] [--wk 2287|2311|2370] [--cells a,b] [--w 1440,390] [--how hover,press]
//   [--takes 2] [--reduced] [--scheme light]: the fifteenth pass, H.3 (RU-435, RU-469, RU-472, RU-473). Reads m15/rpage's cells,
// one browser a run, a context a take, closed in finally. Each act's rows are the painted frames: a message posted from the
// frame callback, so every box is read after that frame has painted, stamped with the frame's own time (t) and the read's
// (tn): the glass's four edges, the capsule's plate's two, every icon, word and seat's words the dock holds with its opacity
// (the product of its ancestors', 0 where hidden), the neighbours marked data-nb, the outer shadows on the root and the two
// plates, `data-morphing`. Loop errors (every `error` event naming ResizeObserver) and page errors are counted per act, and
// at load. m15/cont15.py judges the rows (RU-434). Out: rows/m15/<tag>.<engine>[-<build>].json.gz.
// Cells: bare, films (atlas's header with its lift), arrive (the same, a seat arriving in the folded dock), readme (the
// README's sentence) and flow (its plant), plate and plate0 (atlas's rows in one plate with its own spring in and out),
// plateo (the shadow on --shadow-dock-override), gaggle (its search as a face, its shadow on the root), gaggleo (the
// shadow on the override), arriveo (arrive with atlas's lift read from [data-expanded] alone), shift and shifth (bare and
// readme with a 40 px block put above the row while the dock rests, then opened) and gagglew (the plant: the wrapper inert while the search is up).
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const pw = require("playwright");
const a = process.argv.slice(2); const [port, tag] = a;
const opt = (n, d) => (a.includes(n) ? a[a.indexOf(n) + 1] : d);
const engine = opt("--engine", "chromium"), WK = opt("--wk", "2287"), takes = +opt("--takes", 2), scheme = opt("--scheme", "light");
const reduced = a.includes("--reduced"), hows = opt("--how", "hover,press").split(","), widths = opt("--w", "1440,390").split(",").map(Number);
const URLS = { bare: "r-bare", readme: "r-bare&hold=1", flow: "r-bare&hold=flow", films: "r-films", arrive: "r-films&seat=arrive", arriveo: "r-films&seat=arrive&lift=open", shift: "r-bare", shifth: "r-bare&hold=1", plate: "r-plate", plate0: "r-plate&spring=0", plateo: "r-plate&shadow=override", gaggle: "r-gaggle", gaggleo: "r-gaggle&shadow=override", gagglew: "r-gaggle&form=wrapped", gaggle1: "r-gaggle&kept=1", gagglek: "r-gaggle&kept=1&cap=keep", platew: "r-plate&wide=always" };
const cells = opt("--cells", "bare,films").split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const INIT = () => {
    window.__loopErr = 0; window.addEventListener("error", (e) => { if (/ResizeObserver/.test(e.message ?? "")) window.__loopErr++; }, true);
    const names = new WeakMap(), seen = {};
    const nameOf = (e) => { if (names.has(e)) return names.get(e); const s = e.closest("[aria-label]:not(.glass-dock)"); const w = (s?.getAttribute("aria-label") ?? "") || e.closest("[data-testid]")?.dataset.testid || ""; const k = `${w} ${e.tagName === "svg" ? "icon" : e.tagName === "INPUT" ? "field" : "word"}`; seen[k] = (seen[k] ?? 0) + 1; const n = seen[k] > 1 ? `${k} ${seen[k]}` : k; names.set(e, n); return n; };
    const op = (e) => { let o = 1; for (let n = e; n && n !== document.documentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.display === "none") return 0; if (cs.display !== "contents") o *= +cs.opacity; if (n === e && cs.visibility === "hidden") return 0; } return o; };
    const outer = (v) => (v === "none" ? [] : v.split(/,(?![^(]*\))/).map((x) => x.trim()).filter((x) => !/inset/.test(x) && !/rgba\(0, 0, 0, 0\) 0px 0px 0px 0px/.test(x) && !/^\S+\(.*\/ 0\)/.test(x)));
    const R = (r) => [r.left, r.top, r.right, r.bottom].map((v) => +v.toFixed(2));
    window.__rec = (ms) => new Promise((res) => {
        const d = document.querySelector("[data-testid=dock]"); const rows = []; let t0 = null, n = 0; const ch = new MessageChannel();
        ch.port1.onmessage = (m) => {
            const ts = m.data; const pl = d.querySelector(":scope > .dock-plate"), cp = d.querySelector(".dock-capsule-plate");
            const row = { t: +(ts - t0).toFixed(2), tn: +(performance.now() - t0).toFixed(2), src: "frame", plate: R(pl.getBoundingClientRect()), root: R(d.getBoundingClientRect()), els: {}, nb: {}, morph: d.getAttribute("data-morphing") };
            if (cp && op(cp) >= 0.1) { const c = cp.getBoundingClientRect(); row.edges = { "capsule left": +c.left.toFixed(2), "capsule right": +c.right.toFixed(2) }; }
            for (const e of d.querySelectorAll("svg, .dock-word, .r-place, .r-fold__place, input")) { const o = op(e); if (o < 0.01) continue; const b = e.getBoundingClientRect(); if (b.width) row.els[nameOf(e)] = [...R(b), +o.toFixed(3)]; }
            for (const e of document.querySelectorAll("[data-nb]")) row.nb[e.dataset.nb] = R(e.getBoundingClientRect());
            const sh = [["root", d], ["plate", pl], ...(cp ? [["capsule", cp]] : [])].map(([k, e]) => [k, outer(getComputedStyle(e).boxShadow)]); row.shadow = Object.fromEntries(sh);
            rows.push(row); if (!--n && over) res(rows);
        };
        let over = false; const tick = (ts) => { t0 ??= ts; n++; ch.port2.postMessage(ts); if (ts - t0 < ms) requestAnimationFrame(tick); else over = true; }; requestAnimationFrame(tick);
    });
};
const out = { engine, wk: engine === "webkit" ? WK : null, tag, reduced, records: [], loads: [] };
const b = await pw[engine].launch(engine === "webkit" ? { executablePath: `${process.env.HOME}/Library/Caches/ms-playwright/webkit-${WK}/pw_run.sh` } : {});
out.renderer = engine === "chromium" ? b.__renderer14 || "unread" : `WebKit ${WK}`; console.log(`renderer: ${out.renderer}`);
try {
    for (const cell of cells) for (const w of widths) for (const how of /^(plate|arrive)/.test(cell) ? ["script"] : /^gaggle/.test(cell) ? ["press"] : hows) for (let take = 1; take <= takes; take++) {
        const h = w === 390 ? 844 : 900;
        const c = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: reduced ? "reduce" : "no-preference" }); await c.addInitScript(INIT);
        try {
            const p = await c.newPage(); const perr = []; p.on("pageerror", (e) => perr.push(e.message.slice(0, 140)));
            await p.goto(`http://127.0.0.1:${port}/?scheme=${scheme}&cell=${URLS[cell]}`); await p.waitForFunction(() => window.__animReady, null, { timeout: 30000 }); await p.mouse.move(4, 4); await sleep(900);
            const le = () => p.evaluate(() => window.__loopErr); const load = await le(); out.loads.push({ cell, w, how, take, loopErrors: load, pageErrors: perr.length }); perr.length = 0;
            const act = async (phase, ms, go, x = {}) => {
                const e0 = await le(); const P = p.evaluate((q) => window.__rec(q), ms); await sleep(40); await go(); const rows = await P; const loopErrors = (await le()) - e0;
                let nb = 0, who = null; for (const r of rows) for (const k in r.nb) for (let i = 0; i < 4; i++) { const v = Math.abs(r.nb[k][i] - rows[0].nb[k][i]); if (v > nb) (nb = v), (who = k); }
                const sh = new Set(rows.map((r) => JSON.stringify(r.shadow))); const cnt = (r) => Object.entries(r.shadow).map(([k, v]) => `${k} ${v.length}`).join(", ");
                const rec = { cell, w, how, take, phase, scheme, reduced, ...x, loopErrors, pageErrors: perr.splice(0), nbMove: +nb.toFixed(2), nbWho: who, nbStep: 0, shadows: cnt(rows.at(-1)), shadowValues: sh.size, state: await p.evaluate(() => window.__state?.() ?? null), rows };
                for (let i = 1; i < rows.length; i++) for (const k in rows[i].nb) for (let j = 0; j < 4; j++) { const v = Math.abs(rows[i].nb[k][j] - (rows[i - 1].nb[k]?.[j] ?? rows[i].nb[k][j])); if (v > rec.nbStep) rec.nbStep = +v.toFixed(2); }
                out.records.push(rec); const z = (r) => r.plate.map((v) => v.toFixed(1)).join(" ");
                console.log(`${cell} ${engine} ${w} ${how} take ${take} | ${phase}: ${rows.length} frames, the glass ${z(rows[0])} -> ${z(rows.at(-1))}; neighbours ${nb.toFixed(2)} px (${who}), ${rec.nbStep} in one frame; loop errors ${loopErrors}, page errors ${rec.pageErrors.length}; outer shadows ${rec.shadows}, ${sh.size} value(s)${rec.state ? `; ${JSON.stringify(rec.state)}` : ""}`);
            };
            const away = () => p.mouse.click(8, 8);
            if (/^plate/.test(cell)) {
                const s = (on) => () => p.evaluate((v) => window.__second(v), on), f = (on) => () => p.evaluate((v) => window.__filters(v), on);
                await act("second row in, first arrival", 900, s(true)); await sleep(200); await act("second row out", 900, s(false)); await sleep(200); await act("second row in again", 900, s(true)); await sleep(200);
                await act("second row out, turned back at 90 ms", 1000, async () => p.evaluate(() => { window.__second(false); setTimeout(() => window.__second(true), 90); }), { reversed: true }); await sleep(200); await act("second row out again", 900, s(false)); await sleep(200);
                if (w < 768) { await act("the Filters seat leaves", 800, f(false)); await sleep(200); await act("the Filters seat comes back", 1000, f(true)); }
            } else if (/^arrive/.test(cell)) {
                await act("a seat arrives in the folded dock", 900, () => p.evaluate(() => window.__seat(true))); await sleep(200); await act("a seat leaves the folded dock", 900, () => p.evaluate(() => window.__seat(false)));
            } else if (/^gaggle/.test(cell)) {
                const s = await p.locator("[data-seat=search]").boundingBox(); const press = (q) => p.mouse.click(q.x + q.width / 2, q.y + q.height / 2);
                await act("search opens, by its seat", 1100, () => press(s)); await sleep(200); await p.keyboard.type("ab"); await act("search closes, by Escape", 1100, () => p.keyboard.press("Escape")); await sleep(200);
                await act("search opens again, by the key", 1100, () => p.keyboard.press("/")); await sleep(200); await act("search closes, by a press outside", 1100, away);
                await p.mouse.move(4, 4); await p.evaluate(() => document.activeElement?.blur()); const ok = await p.waitForFunction(() => document.querySelector("[data-testid=dock]").classList.contains("collapsed"), null, { timeout: 12000 }).then(() => true, () => false); await sleep(900);
                if (ok) { const q = await p.locator("[data-testid=face]").boundingBox(); await act("the dock opens from folded, by a press", 1100, () => press(q)); await sleep(300); await act("the dock folds, by a press outside", 1100, away); } else console.log(`${cell} ${w}: the dock did not fold`);
            } else {
                if (/^shift/.test(cell)) { await p.evaluate(() => window.__shift(40)); await sleep(600); }
                const q = await p.locator("[data-testid=face]").first().boundingBox(); const x = q.x + q.width / 2, y = q.y + q.height / 2;
                await act("open", 1200, async () => { if (how === "hover") { await p.mouse.move(x - 6, y); await p.mouse.move(x, y, { steps: 2 }); } else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.up(); } });
                await sleep(300); await act("fold", 1000, away);
            }
        } finally { await c.close(); }
    }
} finally {
    await b.close(); const dir = new URL("../../rows/m15/", import.meta.url); mkdirSync(dir, { recursive: true });
    writeFileSync(new URL(`${tag}.${engine}${engine === "webkit" && WK !== "2287" ? "-" + WK : ""}.json.gz`, dir), gzipSync(JSON.stringify(out)));
    const by = {}; for (const l of out.loads) (by[l.cell] ??= []).push(l.loopErrors); for (const k in by) console.log(`${k}: loop errors at load ${by[k].join(" ")}`);
}
