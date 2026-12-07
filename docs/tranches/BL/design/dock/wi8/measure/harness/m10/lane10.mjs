// lane10.mjs <rows.json[.gz]>...: MEASURE-10 part H5 (RU-152). G-2's lane-corner clause on the property the source
// writes: in frames 2 to 4 of each travel (frame 1 the first row a region carries a clip), the `round` radius of each
// region's computed `clip-path` (persistent, layers, persistent-end) is 0 at every inner lane corner. A corner is on
// the plate's outline when the lane's clipped box meets the plate's painted box on both of its edges (0.5 px, the
// source's `on`); every other corner is inner. The lane's clipped box is the region's box less its inset. Prints, per
// file and travel, each region's inner corners and their radii; RED when any inner corner rounds.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { basename } from "node:path";
const rd = (p) => { const b = readFileSync(p); return JSON.parse(p.endsWith(".gz") ? gunzipSync(b) : b); };
const px = (s) => parseFloat(s);
function parse(cp) {
    const m = /^inset\(([^)]*)\)$/.exec(cp ?? "");
    if (!m) return null;
    const [ins, rad] = m[1].split(" round ");
    let i = ins.trim().split(/\s+/).map(px);
    i = i.length === 1 ? [i[0], i[0], i[0], i[0]] : i.length === 2 ? [i[0], i[1], i[0], i[1]] : i.length === 3 ? [i[0], i[1], i[2], i[1]] : i;
    let r = rad ? rad.split("/")[0].trim().split(/\s+/).map(px) : [0];
    r = r.length === 1 ? [r[0], r[0], r[0], r[0]] : r.length === 2 ? [r[0], r[1], r[0], r[1]] : r.length === 3 ? [r[0], r[1], r[2], r[1]] : r;
    return { t: i[0], r: i[1], b: i[2], l: i[3], tl: r[0], tr: r[1], br: r[2], bl: r[3] };
}
let red = 0;
for (const f of process.argv.slice(2)) {
    const d = rd(f);
    const rows = d.rows;
    const travels = [];
    let cur = null;
    rows.forEach((r, k) => {
        const any = ["persistent", "layers", "pend"].some((a) => r.el[a] && parse(r.el[a]["s:clip-path"]));
        if (any) { if (!cur) travels.push((cur = [])); cur.push(k); } else cur = null;
    });
    const out = [];
    let fileRed = false;
    travels.forEach((tr, n) => {
        for (const k of tr.slice(1, 4)) {
            const r = rows[k], P = r.el.plate;
            if (!P) continue;
            const PL = P.x, PR = P.x + P.w, PT = P.y, PB = P.y + P.h;
            const parts = [];
            for (const a of ["persistent", "layers", "pend"]) {
                const e = r.el[a];
                const c = e && parse(e["s:clip-path"]);
                if (!c) continue;
                const L = e.x + c.l, R = e.x + e.w - c.r, T = e.y + c.t, B = e.y + e.h - c.b;
                const on = (x, y) => Math.abs(x - y) <= 0.5;
                const corners = { tl: on(T, PT) && on(L, PL), tr: on(T, PT) && on(R, PR), br: on(B, PB) && on(R, PR), bl: on(B, PB) && on(L, PL) };
                const inner = Object.entries(corners).filter(([, o]) => !o).map(([k2]) => `${k2} ${c[k2]}`);
                const bad = Object.entries(corners).filter(([k2, o]) => !o && c[k2] > 0);
                if (bad.length) fileRed = true;
                parts.push(`${a}: inner ${inner.join(", ") || "none"}${bad.length ? " ROUNDS" : ""}`);
            }
            out.push(`  travel ${n + 1} frame ${tr.indexOf(k) + 1} (row ${r.i}): ${parts.join(" | ")}`);
        }
    });
    if (fileRed) red++;
    console.log(`${basename(f)}: ${travels.length} travels, ${fileRed ? "RED" : "GREEN"}`);
    for (const l of out) console.log(l);
}
console.log(`lane10: ${process.argv.length - 2} files, ${red} RED`);
