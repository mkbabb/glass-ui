// edge10.mjs <rows.json[.gz]> ...: MEASURE-10 part H7 (RU-148, WebKit's edge jump) and H8 (RU-145, hard cell 3: "a
// start-aligned dock's fixed edge moves 0 px in its first frame"). Per window (a run of rows carrying data-morphing): the
// plate's fixed edge (its left edge; a right-to-left scenario its right) in the row before the window and in each of its
// first rows, the largest move of that edge over the window, and the root's layout box beside it (the dock row's x and w,
// its border box), so the row where the root's box jumps and the row where the plate's edge moves can be compared. The
// clause: the fixed edge moves 0 px (bound 0.5) in the window's first row and in every row of it. Rows come from probe.mjs.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
for (const f of process.argv.slice(2)) {
    const raw = readFileSync(f);
    const d = JSON.parse((f.endsWith(".gz") ? gunzipSync(raw) : raw).toString());
    const R = d.rows, rtl = /-rtl-/.test(d.meta.scenario);
    const mor = (r) => r.el.dock?.["a:data-morphing"] != null;
    const edge = (r) => (r.el.plate ? (rtl ? r.el.plate.x + r.el.plate.w : r.el.plate.x) : null);
    const wins = [];
    for (let i = 1; i < R.length; i++) if (mor(R[i]) && !mor(R[i - 1])) { let j = i; while (j < R.length && mor(R[j])) j++; wins.push([i, j]); }
    const out = [];
    for (const [i, j] of wins) {
        const e0 = edge(R[i - 1]);
        let worst = 0, at = i;
        for (let k = i; k < j; k++) { const m = Math.abs(edge(R[k]) - e0); if (m > worst) (worst = m), (at = k); }
        const first = Math.abs(edge(R[i]) - e0);
        const rows = [];
        for (let k = i - 1; k < Math.min(j, i + 4); k++) { const r = R[k], dk = r.el.dock, p = r.el.plate; rows.push(`r${k} t${r.t.toFixed(0)} root ${dk?.x?.toFixed(1)}+${dk?.w?.toFixed(1)} plate ${p?.x?.toFixed(1)}+${p?.w?.toFixed(1)}${mor(r) ? "" : " (rest)"}`); }
        out.push({ win: `r${i}-r${j - 1}`, first: +first.toFixed(2), worst: +worst.toFixed(2), at: `r${at}`, ok: first <= 0.5 && worst <= 0.5, rows });
    }
    for (const w of out) console.log(`${d.meta.scenario} ${d.meta.engine} ${d.meta.cell.tag} ${w.win}: fixed edge first row ${w.first} px, largest ${w.worst} px at ${w.at} -> ${w.ok ? "pass" : "FAIL"} | ${w.rows.join(" | ")}`);
}
