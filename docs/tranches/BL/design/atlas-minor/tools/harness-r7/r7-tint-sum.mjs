// r7-tint-sum.mjs (round 7 build seat): one table row per cell of r7-tint.mjs's files, for ROOT.
//   node r7-tint-sum.mjs <file>...
// Columns, each over the phases named: the largest one-frame step of the tint the first cell
// shows and of the row's tint, and when the shown tint stops moving (ms after the phase's
// change); the largest gap on any frame between the shown tint and the row's; and the frames
// on which the corner's shadow changes its shape (offsets, not colours) in the corner phases.
import { readFileSync } from "node:fs";

function alpha(c) {
    if (!c || c === "none" || c === "transparent") return 0;
    const slash = c.match(/\/\s*([\d.]+(?:e[-+]?\d+)?)\s*\)/i);
    if (slash) return +slash[1];
    const rgba = c.match(/^rgba\(([^)]*)\)/);
    if (rgba) return +rgba[1].split(",")[3];
    return 1;
}
function layers(s) {
    if (!s || s === "none") return [];
    const out = [];
    let depth = 0, at = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === "(") depth++;
        else if (s[i] === ")") depth--;
        else if (s[i] === "," && depth === 0) { out.push(s.slice(at, i).trim()); at = i + 1; }
    }
    out.push(s.slice(at).trim());
    return out;
}
const COLOUR = /(rgba?\([^)]*\)|color\([^)]*\)|okl\w+\([^)]*\)|lab\([^)]*\)|lch\([^)]*\)|transparent)/;
const shapeOf = (s) => layers(s).map((l) => l.replace(COLOUR, "").replace(/\s+/g, " ").trim()).join(" | ") || "none";
function firstTint(s) {
    if (s.firstImg && s.firstImg !== "none") return alpha(s.firstImg.match(COLOUR)?.[1]);
    const ls = layers(s.firstShadow);
    return ls.length >= 2 ? alpha(ls[1].match(COLOUR)?.[1]) : 0;
}
const f3 = (x) => x.toFixed(3);
const GROUPS = [
    ["hover in, out, reversed", ["hoverIn", "hoverOut", "revIn", "revOut", "hoverRest", "away"]],
    ["select, deselect", ["select", "deselect"]],
    ["scroll back, selected or hovered", ["unscroll", "unscrollHover"]],
    ["scroll into a selected row", ["scrollSel"]],
];

console.log("| file | cell | " + GROUPS.map((g) => g[0]).join(" | ") + " | corner's shape moves |");
console.log("|" + " --- |".repeat(GROUPS.length + 3));
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    const name = file.split("/").at(-1).replace(/\.json$/, "");
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!c.samples) { console.log(`| ${name} | ${cell} | ${c.error ?? "no samples"} |`); continue; }
        const marks = Object.entries(c.marks).sort((a, b) => a[1] - b[1]);
        const phase = {};
        for (let m = 0; m < marks.length; m++) {
            const [p, t0] = marks[m];
            const t1 = marks[m + 1]?.[1] ?? Infinity;
            const fs = c.samples.filter((s) => s.t >= t0 - 20 && s.t < t1);
            const rows = fs.map((s) => {
                const row = alpha(s.row), first = firstTint(s), ground = alpha(s.firstBg);
                return { t: s.t - t0, row, seen: first + (1 - first) * (1 - ground) * row, shape: shapeOf(s.corner) };
            });
            let shown = 0, row = 0, until = 0, moves = 0, gap = 0;
            for (let i = 0; i < rows.length; i++) {
                gap = Math.max(gap, Math.abs(rows[i].seen - rows[i].row));
                if (i === 0) continue;
                const ds = Math.abs(rows[i].seen - rows[i - 1].seen);
                shown = Math.max(shown, ds);
                row = Math.max(row, Math.abs(rows[i].row - rows[i - 1].row));
                if (ds > 0.0005) until = rows[i].t;
                if (rows[i].shape !== rows[i - 1].shape) moves++;
            }
            phase[p] = { shown, row, until, moves, gap };
        }
        const cells = GROUPS.map(([, ps]) => {
            const have = ps.filter((p) => phase[p]);
            const S = Math.max(...have.map((p) => phase[p].shown)), R = Math.max(...have.map((p) => phase[p].row));
            const U = Math.max(...have.map((p) => phase[p].until)), G = Math.max(...have.map((p) => phase[p].gap));
            return `${f3(S)} (row ${f3(R)}), still by ${Math.round(U)} ms, gap ${f3(G)}`;
        });
        const corner = ["corner", "cornerUp", "cornerDown"].filter((p) => phase[p]).map((p) => phase[p].moves).join(", ");
        console.log(`| ${name} | ${cell} | ${cells.join(" | ")} | ${corner} |`);
    }
}
