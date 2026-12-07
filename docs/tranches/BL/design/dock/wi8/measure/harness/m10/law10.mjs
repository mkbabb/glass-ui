// law10.mjs [--q <as>.<l|r|t|b|x|y>,...] [--still <as>.<edge>,...] <rows.json[.gz]> ...: MEASURE-10 part H8. Law 7 (BM
// study/DESIGN.md §1 row 7, ratified at O-426) and hard cell 4 read on probe rows, per window (a mark to the next mark,
// or to the last row), per carried quantity (an element's edge: l, r, t, b; x and y are its left and top):
//   - law 7 (RU-144, RU-161): a quantity that travels 1 px or more moves no more than two fifths of its travel in any
//     16.7 ms span, read between rows by linear interpolation (each row time as the span's start and as its end); its
//     leg, from its last row within 2 % of the travel of its start to its first row within 2 % of its rest, runs 167 ms
//     or more (the page thread's floor); it lands on its rest (its last three rows within 0.5 px of the last).
//   - hard cell 4 (RU-143): the last step in the direction of travel (a step of 0.005 px or more), no larger than the
//     median of the three steps before it, and no step against the travel after the quantity first comes within 2 % of
//     its rest (no edge lands against its travel).
//   - --still: a quantity that must not move in the window (keyframes's Play in the edge recipe, RU-144), bound 0.5 px.
// A window whose quantity travels under 1 px is printed "no travel". The dock spring's peak 16.7 ms share is printed
// beside, as RU-144 asks, from the same rows (the plate's moving edge). Rows from probe.mjs; marks from its marks list.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
const a = process.argv.slice(2);
const opt = (k, d) => (a.includes(k) ? a[a.indexOf(k) + 1] : d);
const Q = opt("--q", "plate.l,plate.r,persistent.x,pend.x").split(",").filter(Boolean);
const STILL = opt("--still", "").split(",").filter(Boolean);
const files = a.filter((x, i) => !x.startsWith("--") && !["--q", "--still"].includes(a[i - 1]));
const val = (r, q) => { const [as, e] = q.split("."); const b = r.el[as]; if (!b || !(b.w > 0 || b.h > 0)) return null; return { l: b.x, x: b.x, r: b.x + b.w, t: b.y, y: b.y, b: b.y + b.h }[e]; };
const med = (v) => { const s = [...v].sort((p, q) => p - q); return s.length ? s[Math.floor((s.length - 1) / 2)] : 0; };
const out = [];
for (const f of files) {
    const raw = readFileSync(f);
    const d = JSON.parse((f.endsWith(".gz") ? gunzipSync(raw) : raw).toString());
    const R = d.rows, M = d.marks ?? [];
    const idx = (t) => { let i = R.findIndex((r) => r.t >= t); return i < 0 ? R.length - 1 : i; };
    const wins = M.map((m, k) => ({ name: m.name, i0: Math.max(0, idx(m.t) - 1), i1: k + 1 < M.length ? idx(M[k + 1].t) - 1 : R.length - 1 }));
    const gaps = R.slice(1).map((r, i) => r.t - R[i].t);
    const head = `${d.meta.scenario} ${d.meta.engine} ${d.meta.cell?.tag ?? ""} (rows ${med(gaps).toFixed(1)} ms)`;
    for (const w of wins) for (const q of [...Q, ...STILL]) {
        const pts = [];
        for (let i = w.i0; i <= w.i1; i++) { const v = val(R[i], q); if (v != null) pts.push([R[i].t, v]); }
        if (pts.length < 3) continue;
        const x0 = pts[0][1], x1 = pts.at(-1)[1], trav = x1 - x0, at = Math.abs(trav);
        if (STILL.includes(q)) {
            const worst = Math.max(...pts.map((p) => Math.abs(p[1] - x0)));
            const ok = worst <= 0.5;
            out.push({ f, w: w.name, q, kind: "still", worst, ok });
            console.log(`${head} ${w.name} ${q}: still clause, largest move ${worst.toFixed(2)} px -> ${ok ? "pass" : "FAIL"}`);
            continue;
        }
        if (at < 1) { console.log(`${head} ${w.name} ${q}: no travel (${trav.toFixed(2)} px)`); continue; }
        const v = (t) => { if (t <= pts[0][0]) return pts[0][1]; if (t >= pts.at(-1)[0]) return pts.at(-1)[1]; let k = pts.findIndex((p) => p[0] >= t); const [ta, va] = pts[k - 1], [tb, vb] = pts[k]; return va + ((vb - va) * (t - ta)) / (tb - ta); };
        let span = 0, spanAt = 0;
        for (const [t] of pts) for (const s of [v(t + 16.7) - v(t), v(t) - v(t - 16.7)]) if (Math.abs(s) > span) (span = Math.abs(s)), (spanAt = t);
        const tol = 0.02 * at;
        let kS = 0; for (let k = 0; k < pts.length; k++) { if (Math.abs(pts[k][1] - x0) <= tol) kS = k; else break; }
        let kE = pts.length - 1; for (let k = kS; k < pts.length; k++) if (Math.abs(pts[k][1] - x1) <= tol) { kE = k; break; }
        const leg = pts[kE][0] - pts[kS][0];
        const land = Math.max(...pts.slice(-3).map((p) => Math.abs(p[1] - x1)));
        const law7 = span <= 0.4 * at && leg >= 167 && land <= 0.5;
        // hard cell 4: the steps
        const st = []; for (let k = 1; k < pts.length; k++) { const s = pts[k][1] - pts[k - 1][1]; if (Math.abs(s) >= 0.005) st.push([pts[k][0], s, k]); }
        const sg = Math.sign(trav), last = st.at(-1), before = st.slice(-4, -1).map((s) => Math.abs(s[1]));
        const lastOk = last && Math.sign(last[1]) === sg && Math.abs(last[1]) <= med(before) + 1e-9;
        const back = st.filter((s) => s[2] >= kE && Math.sign(s[1]) !== sg);
        const hc4 = !!lastOk && back.length === 0;
        out.push({ f, w: w.name, q, travel: trav, span, spanShare: span / at, leg, land, law7, last: last?.[1], median3: med(before), back: back.map((s) => s[1]), hc4 });
        console.log(`${head} ${w.name} ${q}: travel ${trav.toFixed(1)} px | law 7: largest 16.7 ms move ${span.toFixed(2)} px (${((100 * span) / at).toFixed(1)} % of travel, bound 40 %) at ${spanAt.toFixed(0)} ms, leg ${leg.toFixed(0)} ms (bound 167), lands ${land.toFixed(2)} px -> ${law7 ? "pass" : "FAIL"} | hard cell 4: last step ${last ? last[1].toFixed(3) : "-"} against the median of the three before ${med(before).toFixed(3)}, ${back.length} step(s) against the travel after reaching the rest${back.length ? ` (${back.map((s) => s[1].toFixed(3)).join(", ")})` : ""} -> ${hc4 ? "pass" : "FAIL"}`);
    }
}
if (process.env.LAW10_JSON) (await import("node:fs")).writeFileSync(process.env.LAW10_JSON, JSON.stringify(out, null, 1));
