// bheld14.mjs <port> <log.json> [--engine chromium|webkit]: MEASURE-14 part H.4, RU-384's cause, logged before S. On
// the diag build d14-carrier (m14/plant14.py: the carrier's root read per sync, the layout L and painted box P it places
// the plate by per frame, and B's margin writes, into window.__h12; no behaviour), the bare row (`w-atlas`), 1440 and 390,
// light, opened by a hover and by a press and folded by a press outside. `--cell gregg`: gregg's figure dock (m14/gpage,
// built with the diag), its reduce branch out, under Reduce Motion, opened by a press on its face (RU-385's cause). Per frame two rows: one at the frame's start
// (requestAnimationFrame) and one after B's observer has written (a ResizeObserver on the root made after the dock's own,
// so it runs after B's in the same delivery: the layout that paints); each row the root's box, the plate's box and the
// carrier's last read. Printed for the first six frames of each open and fold: the carrier's held layout against the
// root's box after B's write, and the plate's painted box. RU-384's loop-error reader (C13-7): every `error` event naming
// ResizeObserver, and every page error, per cell; `--wk 2311` runs WebKit 2311. One browser, a context per cell, closed in
// finally.
import { writeFileSync } from "node:fs";
import { launch14, sleep, WK2311 } from "./dock14.mjs";
import { rendererOf } from "./blur14.mjs";
const a = process.argv.slice(2); const [port, logf] = a;
const engine = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "chromium";
const WKV = a.includes("--wk") ? a[a.indexOf("--wk") + 1] : null;
const GREGG = a.includes("--cell") && a[a.indexOf("--cell") + 1] === "gregg";
const D = GREGG ? "[data-testid=w-greggfig]" : "[data-testid=w-atlas]";
const b = await launch14(engine, WKV === "2311" ? { wk: WK2311 } : {});
const out = { engine, renderer: rendererOf(b, engine), cells: [] };
const REC = (D) => {
    const d = document.querySelector(D); const pl = d.querySelector(":scope > .dock-plate");
    const box = (e) => { const r = e.getBoundingClientRect(); return [+r.left.toFixed(2), +r.right.toFixed(2)]; };
    const rows = (window.__b14 = []);
    let on = true;
    const tick = (t) => { if (!on) return; rows.push({ k: "raf", t: performance.now(), root: box(d), plate: box(pl), log: (window.__h12 || []).length }); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    const ro = new ResizeObserver(() => rows.push({ k: "ro", t: performance.now(), root: box(d), plate: box(pl), log: (window.__h12 || []).length }));
    ro.observe(d); ro.observe(pl);
    window.__b14stop = () => { on = false; ro.disconnect(); };
};
try {
    for (const [w, h] of [[1440, 900], [390, 844]]) for (const how of GREGG ? ["press"] : ["hover", "press"]) {
        const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, ...(GREGG ? { reducedMotion: "reduce" } : {}) });
        try {
            const p = await c.newPage();
            await p.addInitScript(() => { window.__h12 = []; window.__loopErr = 0; window.addEventListener("error", (e) => { if (/ResizeObserver/.test(e.message ?? "")) window.__loopErr++; }, true); });
            const perr = []; p.on("pageerror", (e) => perr.push(e.message.slice(0, 120)));
            await p.goto(GREGG ? `http://127.0.0.1:${port}/?branch=0` : `http://127.0.0.1:${port}/?c=dock-wi8&cell=w-atlas`);
            await p.waitForSelector(D, { timeout: 60000 }); await sleep(2200);
            await p.mouse.move(2, 2); await sleep(400);
            await p.evaluate(REC, D);
            const f = await p.evaluate((D) => { const r = (document.querySelector("[data-testid=w-greggfig-face]") || document.querySelector(D).querySelector(".dock-layer--summary") || document.querySelector(D)).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, D);
            const tOpen = await p.evaluate(() => performance.now());
            if (how === "hover") { await p.mouse.move(f.x - 8, f.y); await p.mouse.move(f.x, f.y, { steps: 3 }); } else { await p.mouse.move(f.x, f.y); await p.mouse.down(); await p.mouse.up(); }
            await sleep(1400);
            const tFold = await p.evaluate(() => performance.now());
            await p.mouse.click(Math.round(w * 0.1), Math.round(h * 0.85)); await sleep(1400);
            const res = await p.evaluate(() => { window.__b14stop(); return { rows: window.__b14, log: window.__h12, loopErrors: window.__loopErr }; }); res.pageErrors = perr;
            console.log(`bheld14 ${engine}${WKV ? " " + WKV : ""} ${w} ${how}: loop errors ${res.loopErrors}, page errors ${perr.length}`);
            const cell = { w, how, tOpen, tFold, ...res };
            out.cells.push(cell);
            for (const [ph, t0, t1] of [["open", tOpen, tFold], ["fold", tFold, Infinity]]) {
                const lg = res.log.filter((x) => x.t >= t0 && x.t < t1);
                const fr = lg.filter((x) => x.k === "frame");
                const firstMove = fr.length ? fr[0].t : null;
                console.log(`bheld14 ${engine} ${w} ${how} ${ph}: ${fr.length} carrier frames, B writes ${lg.filter((x) => x.k === "B").length}`);
                let shown = 0;
                for (const r of res.rows.filter((x) => x.t >= t0 && x.t < t1 && firstMove != null && x.t >= firstMove - 20)) {
                    if (shown++ >= 14) break;
                    const last = (k) => [...res.log.slice(0, r.log)].reverse().find((x) => x.k === k);
                    const s = last("sync"), fm = last("frame"), bw = last("B");
                    const step = (x) => (x ? `[${x.l.toFixed(2)}, ${x.r.toFixed(2)}]` : "-");
                    console.log(`  ${(r.t - t0).toFixed(1).padStart(7)} ms ${r.k.padEnd(3)} root [${r.root}] plate [${r.plate}] | carrier held ${step(s?.held)} read ${step(s?.read)} | frame L ${step(fm?.L)} P ${step(fm?.P)} | B ${bw ? `${bw.side} g ${bw.g.toFixed(2)} ms ${bw.ms.toFixed(2)} me ${bw.me.toFixed(2)}` : "-"}`);
                }
            }
        } finally { await c.close(); }
    }
} finally {
    await b.close();
    writeFileSync(logf, JSON.stringify(out));
}
