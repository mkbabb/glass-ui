// ink10.mjs <rows.json[.gz]>...: MEASURE-10 part H5. read6's overlap and held clauses on what paints, with read6's
// layout-box forms printed beside (m6/read6.mjs, unchanged). Rows from scenarios-m10 (each seat's glyphs and words as
// `glyph#k`, the run's mark as `mark`).
//   ink overlap (RU-147): in every row, each seat's ink is its glyphs above 0.1 (their visible boxes, `vb`) and its fill
//     where one paints: the seat's own background if it is not transparent, and the run's mark (the current seat's fill)
//     for the seat the mark lies under. No two seats' inks overlap by more than 0.5 px on both axes (read on the dock's
//     axis, as read6). A glyph belongs to the seat whose box holds its centre.
//   carriage held (RU-149): in a window's first row (the row [data-morphing] appears) against the row before, the
//     painted carriage moves no more than 0.5 px: every seat but the changed one (the seat whose own layout extent
//     changed in that row), its visible box; the plate's painted box; and the changed seat's fill where it paints one
//     (the mark when it lies under the changed seat). The changed seat's word is the Select's or the host's swap, not
//     read. Reduced-motion cells are not read (R-11), as in read6.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { basename } from "node:path";
const rd = (p) => { const b = readFileSync(p); return JSON.parse(p.endsWith(".gz") ? gunzipSync(b) : b); };
const num = (v) => (v == null ? NaN : +v);
const box = (e) => (Array.isArray(e.vb) ? e.vb : [e.x, e.y, e.x + e.w, e.y + e.h]);
const paints = (e) => e && e.vis !== 0 && e.vb !== 0 && e.w > 0 && e.h > 0 && !(num(e.eop) <= 0.1);
const transparent = (c) => !c || /rgba\([^)]*,\s*0\)$/.test(c) || c === "transparent";
const inside = (pt, e) => pt[0] >= e.x - 0.5 && pt[0] <= e.x + e.w + 0.5 && pt[1] >= e.y - 0.5 && pt[1] <= e.y + e.h + 0.5;
const centre = (b) => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];
const morph = (r) => r.el.dock && r.el.dock["a:data-morphing"] != null && r.el.dock["a:data-morphing"] !== "null";
// the run's mark matches the seat selector too (it sits in the run): a "seat" with the mark's box is the mark
const isMark = (row, e) => { const m = row.el.mark; return !!m && !!e && Math.abs(m.x - e.x) < 0.01 && Math.abs(m.y - e.y) < 0.01 && Math.abs(m.w - e.w) < 0.01 && Math.abs(m.h - e.h) < 0.01; };
function inks(row) {
    const seats = Object.entries(row.el).filter(([k, e]) => /^seat#/.test(k) && e && e.w > 0 && e.h > 0 && !isMark(row, e));
    const out = new Map(seats.map(([k]) => [k, []]));
    for (const [k, g] of Object.entries(row.el)) {
        if (!/^glyph#/.test(k) || !paints(g)) continue;
        const b = box(g), c = centre([g.x, g.y, g.x + g.w, g.y + g.h]);
        const s = seats.find(([, e]) => inside(c, e));
        if (s) out.get(s[0]).push(["glyph", b]);
    }
    for (const [k, e] of seats) if (paints(e) && !transparent(e["c:background-color"])) out.get(k).push(["fill", box(e)]);
    const m = row.el.mark;
    if (paints(m) && !transparent(m["c:background-color"])) {
        const c = centre([m.x, m.y, m.x + m.w, m.y + m.h]);
        const s = seats.find(([, e]) => inside(c, e));
        if (s) out.get(s[0]).push(["mark", box(m)]);
    }
    return out;
}
for (const f of process.argv.slice(2)) {
    const d = rd(f), rows = d.rows, cell = d.meta?.cell?.tag ?? "";
    const vertical = (r) => /vertical/.test(r.el.dock?.["a:class"] ?? "");
    let worst = 0, at = "", glyphsSeen = 0;
    rows.forEach((r, i) => {
        const I = [...inks(r)].filter(([, v]) => v.length);
        glyphsSeen += I.reduce((n, [, v]) => n + v.filter(([t]) => t === "glyph").length, 0);
        for (let p = 0; p < I.length; p++) for (let q = p + 1; q < I.length; q++)
            for (const [ta, A] of I[p][1]) for (const [tb, B] of I[q][1]) {
                const ox = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), oy = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
                if (ox > 0.5 && oy > 0.5) { const o = vertical(r) ? oy : ox; if (o > worst) { worst = o; at = `${I[p][0]} ${ta} over ${I[q][0]} ${tb}, row ${i}`; } }
            }
    });
    let held = 0, heldAt = "", windows = 0;
    if (!/-rm$/.test(cell)) for (let i = 1; i < rows.length; i++) {
        if (!morph(rows[i]) || morph(rows[i - 1])) continue;
        windows++;
        const a = rows[i - 1], b = rows[i];
        const seats = Object.keys(b.el).filter((k) => /^seat#/.test(k) && !isMark(b, b.el[k]) && !isMark(a, a.el[k]));
        const changed = seats.filter((k) => a.el[k] && b.el[k] && a.el[k].w && b.el[k].w && (Math.abs(a.el[k].w - b.el[k].w) > 0.5 || Math.abs(a.el[k].h - b.el[k].h) > 0.5));
        const units = [];
        for (const k of seats) if (!changed.includes(k) && paints(a.el[k]) && paints(b.el[k])) units.push([k, box(a.el[k]), box(b.el[k])]);
        if (a.el.plate && b.el.plate) units.push(["plate", [a.el.plate.x, a.el.plate.y, a.el.plate.x + a.el.plate.w, a.el.plate.y + a.el.plate.h], [b.el.plate.x, b.el.plate.y, b.el.plate.x + b.el.plate.w, b.el.plate.y + b.el.plate.h]]);
        const m0 = a.el.mark, m1 = b.el.mark;
        if (paints(m0) && paints(m1) && changed.some((k) => inside(centre(box(m0)), a.el[k]))) units.push(["changed seat's fill (mark)", box(m0), box(m1)]);
        for (const [k, A, B] of units) {
            const mv = Math.max(...[0, 1, 2, 3].map((j) => Math.abs(B[j] - A[j])));
            if (mv > held) { held = mv; heldAt = `${k} row ${i}${changed.length ? ` (changed: ${changed.join(",")})` : ""}`; }
        }
    }
    console.log(`${basename(f).replace(/\.rows\.json(\.gz)?$/, "")} | ink overlap ${worst.toFixed(2)}${worst > 0.5 ? ` RED (${at})` : " GREEN"} [${glyphsSeen} glyph readings]${/-rm$/.test(cell) ? "" : ` | carriage held ${held.toFixed(2)}${held > 0.5 ? ` RED (${heldAt})` : " GREEN"} over ${windows} windows`}`);
}
