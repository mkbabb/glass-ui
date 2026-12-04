// r5-read.mjs: prints round 5's readings from tools/data-r5 (round 4's reader, r4-read.mjs, on round 5's files).
//   node r5-read.mjs <data-r5 dir> [data-r4 dir] [tag]
// Sections: the phone route (r4 sheet cells), the grain switches (switch frame, the frame after,
// the worst step), the fold's frame time (both judged again here from each phase's recorded
// frames with judge-fold.mjs; a run recorded before the probe kept every frame holds a phase's
// first 80 readings, and the line says so), the grow's frame gaps by lane and tree, and the boxes
// at rest of r3-probe's fold cells on this round's cure against round 3's cure files.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { clean, judgeFold } from "./judge-fold.mjs";

const [dir, r3dir, tag = "cand2-y"] = process.argv.slice(2);
const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
const load = (f) => JSON.parse(readFileSync(join(dir, f), "utf8"));
const out = (...a) => console.log(...a);

function rejudge(c, p) {
    // A run recorded before the probe kept `actAt` gives the switch's frame by its start.
    const switched = p.via !== "resize";
    const actAt = p.actAt ?? (p.judged.switchFrame ? p.judged.switchFrame.ft - 0.01 : null);
    const j = judgeFold(p.series, { bound: c.bound, actAt, switched: switched && actAt != null });
    return { ...j, readAcross: p.actAt == null ? p.judged.readAcross : j.readAcross, cut: p.series.length < p.judged.frames };
}
const nums = (xs) => xs.filter((x) => typeof x === "number" && Number.isFinite(x));
const at = (raw, q) => {
    const xs = nums(raw).sort((a, b) => a - b);
    return xs.length ? +xs[Math.min(xs.length - 1, Math.floor(xs.length * q))].toFixed(2) : null;
};
function cost(series) {
    const moving = clean(series).filter((f) => f.moving > 0);
    const gaps = moving.slice(1).map((f, i) => f.ft - moving[i].ft);
    const rc = moving.map((f) => f.rc);
    return { frames: moving.length, rcMedian: at(rc, 0.5), rcP90: at(rc, 0.9), rcMax: nums(rc).length ? Math.max(...nums(rc)) : null, gapMedian: at(gaps, 0.5), gapMax: nums(gaps).length ? Math.max(...nums(gaps)) : null };
}

out("## the phone route");
for (const f of files.filter((f) => f.startsWith("r5-"))) {
    const d = load(f);
    for (const [cell, c] of Object.entries(d.cells)) {
        if (!cell.startsWith("sheet")) continue;
        if (c.error) {
            out(f, cell, "ERROR", c.error.slice(0, 200));
            continue;
        }
        const r = c.rise;
        const cl = c.close;
        out(
            `${f} ${cell}: ${c.verdict}; first visible top ${c.firstVisible?.top} (${c.firstVisible?.cards ? "cards" : `table ${c.firstVisible?.heads}`}), table frames ${c.tableFramesVisible}, loops ${c.loops}; ` +
                `rise ${r.frames} frames (${r.movingFrames} moving), median gap ${r.medianGap} ms, rc median ${r.rcMedian} max ${r.rcMax}; ` +
                `largest rise step ${r.largest?.px} px over ${r.largest?.ms} ms (${r.largest?.frames} fr), worst ${r.worst?.over} of ${c.allowPerFrame} px/frame (${r.worst?.px} px, ${r.worst?.ms} ms, ${r.worst?.frames} fr); ` +
                `close ${cl.frames} frames, largest ${cl.largest?.px} px over ${cl.largest?.ms} ms, worst ${cl.worst?.over}, last top ${cl.lastTop}; ` +
                `rest: cards ${c.atRest.viewportIsCards}, viewport ${JSON.stringify(c.atRest.viewport)}, range ${c.atRest.vpScroll?.sh}, mounted ${c.atRest.mounted}; ` +
                `wheel: top ${c.afterWheel.vpScroll?.top}, mounted ${c.afterWheel.mounted} (${c.afterWheel.virtual?.first}-${c.afterWheel.virtual?.last}), overlaps ${c.afterWheel.overlaps}, section ${c.afterWheel.sectionScroll}, page ${c.afterWheel.pageScroll}; leaves ${c.leaves}; tasks ${JSON.stringify(c.tasks)}`,
        );
        out("   rise:", c.riseSeries.slice(0, 14).map((s) => `${s[2]}${s[3] === "c" ? "c" : `t${s[3]}`}`).join(" "));
        if (c.errors?.length) out("   errors:", JSON.stringify(c.errors).slice(0, 300));
    }
}

out("\n## the grain switches");
for (const f of files.filter((f) => f.startsWith("r5-"))) {
    const d = load(f);
    for (const [cell, c] of Object.entries(d.cells)) {
        if (!cell.startsWith("grain")) continue;
        if (c.error) {
            out(f, cell, "ERROR", c.error.slice(0, 200));
            continue;
        }
        for (const [name, p] of Object.entries(c.phases)) {
            const j = rejudge(c, p);
            const sw = j.switchFrame;
            const af = j.afterSwitch;
            out(
                `${f} ${cell} ${name}: ${j.held ? "held" : "FAILS"}${j.cut ? ` (first ${j.readings} of ${p.judged.frames} readings)` : ""}; switch frame ${sw ? `${sw.max} px (${sw.n}, ${sw.ms} ms)` : "none"}, after ${af ? `${af.max} px = ${af.over} (${af.n})` : "none"}, read across ${j.readAcross}; moving ${j.movingFrames}/${j.frames}, overflow ${j.overflow}, worst ${j.worst?.over} (${j.worst?.max} px, ${j.worst?.ms} ms, ${j.worst?.frames} fr); vanished ${JSON.stringify(j.vanished.map((v) => +v.leftWidth.toFixed(2)))} appeared ${JSON.stringify(j.appeared.map((v) => +v.newWidth.toFixed(2)))}`,
            );
        }
    }
}

out("\n## the fold's frame time");
for (const f of files.filter((f) => f.startsWith("r5-"))) {
    const d = load(f);
    for (const [cell, c] of Object.entries(d.cells)) {
        if (!cell.startsWith("foldcost") && !cell.startsWith("grain")) continue;
        if (c.error) continue;
        for (const [name, p] of Object.entries(c.phases)) {
            const j = rejudge(c, p);
            const m = cost(p.series);
            const r = p.cost.rest;
            out(`${f} ${cell} ${name}: ${j.held ? "held" : "FAILS"} worst ${j.worst?.over}, overflow ${j.overflow} (unpainted ${j.overflowUnpainted ?? 0}, read across ${j.readAcross}); moving ${m.frames} frames, rc median ${m.rcMedian} p90 ${m.rcP90} max ${m.rcMax}, gap median ${m.gapMedian} max ${m.gapMax}; rest ${r.frames} frames, rc median ${r.rcMedian} max ${r.rcMax}, gap median ${r.gapMedian}`);
        }
    }
}

out("\n## the grow");
for (const f of files.filter((f) => f.startsWith("r5-"))) {
    const d = load(f);
    for (const [cell, c] of Object.entries(d.cells)) {
        if (!cell.startsWith("grow")) continue;
        if (c.error) {
            out(f, cell, "ERROR", c.error.slice(0, 200));
            continue;
        }
        const o = c.open;
        const cl = c.close;
        out(
            `${f} [${d.lane}] ${cell}: renderer ${c.renderer}; open ${o.movingFrames} moving frames over ${o.movingSpanMs} ms, gap median ${o.gapMedian} max ${o.gapMax}, over 34 ms ${o.over34}, rc median ${o.rcMedian} max ${o.rcMax}, will-change ${o.willChange}; lands ${o.landMs} ms after its first frame (${o.landFrames} frames); steady after ${c.openMs} ms; rest gap ${c.restGapMedian}; close ${cl.movingFrames} frames over ${cl.movingSpanMs} ms, gap median ${cl.gapMedian}, over 34 ms ${cl.over34}`,
        );
    }
}

out("\n## the raster count (raster tasks, drawn frames, paints per 100 ms after the click)");
for (const f of files.filter((f) => f.startsWith("r5-"))) {
    const d = load(f);
    for (const [cell, c] of Object.entries(d.cells)) {
        if (!cell.startsWith("raster")) continue;
        if (c.error) {
            out(f, cell, "ERROR", c.error.slice(0, 200));
            continue;
        }
        const sum = (xs, a, b) => xs.slice(a, b).reduce((m, x) => m + x, 0);
        out(`${f} [${d.lane}] ${cell}: marked ${c.marked}; raster ${c.raster.join(" ")} (0-600 ms ${sum(c.raster, 0, 6)}, 1000-1600 ms ${sum(c.raster, 10, 16)}); drawn ${c.drawn.join(" ")}; paint ${c.paint.join(" ")}`);
        out("   names:", JSON.stringify(c.names));
    }
}

out("\n## the builder's, the critic's and round 3's cells");
for (const f of files.filter((f) => /^(builder|sci|fold)-/.test(f))) {
    const d = load(f);
    const v = Object.entries(d.cells).map(([k, c]) => `${k}=${c.error ? "ERROR" : (c.verdict ?? "read")}`);
    out(f, v.join(" "));
}

if (r3dir) {
    out("\n## boxes at rest against round 4's cure");
    const box = (b) => [...b.heads.flat(), ...b.rows.flat(2)];
    for (const engine of ["chromium", "webkit"]) {
        let cur;
        let old;
        try {
            cur = load(`fold-${engine}-${tag}.json`);
            old = JSON.parse(readFileSync(join(r3dir, `r3-${engine}-cure.json`), "utf8"));
        } catch {
            continue;
        }
        for (const cell of Object.keys(cur.cells).filter((k) => k.startsWith("fold-"))) {
            const a = cur.cells[cell];
            const b = old.cells[cell];
            if (!a?.phases || !b?.phases) continue;
            for (const phase of Object.keys(a.phases)) {
                const x = a.phases[phase].boxes;
                const y = b.phases[phase]?.boxes;
                if (!x || !y) continue;
                const xs = box(x);
                const ys = box(y);
                let diff = xs.length === ys.length ? 0 : Infinity;
                if (xs.length === ys.length) for (let i = 0; i < xs.length; i++) diff = Math.max(diff, Math.abs(xs[i] - ys[i]));
                out(`${engine} ${cell} ${phase}: ${x.heads.length} heads, ${xs.length} numbers, largest difference ${diff}; folded ${JSON.stringify(x.folded) === JSON.stringify(y.folded) ? "same" : "DIFFERS"}; viewport ${JSON.stringify(x.viewport)} vs ${JSON.stringify(y.viewport)}`);
            }
        }
    }
}
