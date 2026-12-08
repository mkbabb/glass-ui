// carriage11.mjs <rows.json[.gz] or rows-void file>...: MEASURE-11 part H1 and H5 (RU-247). read6's WebKit reds read as
// position clauses, with their causes per row, from rows already taken (no browser):
//   held carriage (ink10's clause, unchanged): in each window's first row (the row [data-morphing] appears) against the
//     row before, every painted unit that moves more than 0.5 px is listed (the plate's box, each seat but the changed
//     one, the run's mark), with its move, its box before and after, the row's own gap, and whether the mark's width
//     changed in that row (RU-210's "the mark's width written in one frame").
//   curve (read6's clause, unchanged): read6 --json's curve and the unit and row it names, with the plate's corner in
//     that row (its computed radius), since the coarse cells' corner changes with RU-213.
// Verdict (RU-247): each counts RED where the cell's largest row gap is under 25 ms, else printed with its gap.
import { execFileSync } from "node:child_process";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { load, clockOf, GAP_MS } from "./clock11.mjs";
const H = dirname(dirname(fileURLToPath(import.meta.url)));
const num = (v) => (v == null ? NaN : +v);
const box = (e) => (Array.isArray(e.vb) ? e.vb : [e.x, e.y, e.x + e.w, e.y + e.h]);
const paints = (e) => e && e.vis !== 0 && e.vb !== 0 && e.w > 0 && e.h > 0 && !(num(e.eop) <= 0.1);
const morph = (r) => r.el.dock && r.el.dock["a:data-morphing"] != null && r.el.dock["a:data-morphing"] !== "null";
const isMark = (row, e) => { const m = row.el.mark; return !!m && !!e && Math.abs(m.x - e.x) < 0.01 && Math.abs(m.y - e.y) < 0.01 && Math.abs(m.w - e.w) < 0.01 && Math.abs(m.h - e.h) < 0.01; };
const f2 = (b) => b.map((v) => v.toFixed(1)).join(",");
for (const f of process.argv.slice(2)) {
    const d = load(f), R = d.rows, c = clockOf(d), cell = d.meta?.cell?.tag ?? "";
    const counts = c.max != null && c.max < GAP_MS;
    const name = basename(f).replace(/\.rows.*$/, "");
    console.log(`== ${name}: rows ${c.rows}, median ${c.median} ms, largest ${c.max} ms -> ${counts ? "a RED counts" : "printed (largest gap 25 ms or more)"}`);
    if (!/-rm$/.test(cell)) for (let i = 1; i < R.length; i++) {
        if (!morph(R[i]) || morph(R[i - 1])) continue;
        const a = R[i - 1], b = R[i], gap = (b.now ?? b.t) - (a.now ?? a.t);
        const seats = Object.keys(b.el).filter((k) => /^seat#/.test(k) && !isMark(b, b.el[k]) && !isMark(a, a.el[k]));
        const changed = seats.filter((k) => a.el[k] && b.el[k] && a.el[k].w && b.el[k].w && (Math.abs(a.el[k].w - b.el[k].w) > 0.5 || Math.abs(a.el[k].h - b.el[k].h) > 0.5));
        const units = [];
        for (const k of seats) if (!changed.includes(k) && paints(a.el[k]) && paints(b.el[k])) units.push([k, box(a.el[k]), box(b.el[k])]);
        if (a.el.plate && b.el.plate) units.push(["plate", box({ ...a.el.plate, vb: undefined }), box({ ...b.el.plate, vb: undefined })]);
        if (paints(a.el.mark) && paints(b.el.mark)) units.push(["mark", box(a.el.mark), box(b.el.mark)]);
        const moved = units.map(([k, A, B]) => [k, Math.max(...[0, 1, 2, 3].map((j) => Math.abs(B[j] - A[j]))), A, B]).filter((u) => u[1] > 0.5);
        const mw = a.el.mark && b.el.mark ? (b.el.mark.w - a.el.mark.w) : 0;
        console.log(`   window at row ${i} (gap ${gap.toFixed(1)} ms; changed seat(s) ${changed.join(",") || "none"}; mark width ${mw >= 0 ? "+" : ""}${mw.toFixed(2)} px in the row):` + (moved.length ? "" : " nothing moves over 0.5 px"));
        for (const [k, mv, A, B] of moved.sort((p, q) => q[1] - p[1]).slice(0, 8)) console.log(`      ${k} moves ${mv.toFixed(2)} px [${f2(A)}] -> [${f2(B)}]`);
    }
    let r6 = [];
    try { r6 = JSON.parse(execFileSync("node", [join(H, "m6/read6.mjs"), f, "--json"], { maxBuffer: 1 << 26 }).toString()); } catch { r6 = []; }
    for (const s of r6) {
        const cv = (s.viol || []).find((v) => /curve/.test(v));
        if (!cv) { console.log(`   curve ${s.curve} px: within read6's bound`); continue; }
        const m = /\((\S+) row (\d+)/.exec(cv);
        const row = m ? R[+m[2]] : null, pl = row?.el.plate;
        console.log(`   curve: ${cv}${pl ? ` | that row's plate ${pl.w?.toFixed(1)}x${pl.h?.toFixed(1)} radius ${pl.rad ?? pl["c:border-top-left-radius"] ?? "?"}` : ""}`);
    }
}
