// r7-tint-read.mjs (round 7 build seat): reads r7-tint.mjs's files.
//   node r7-tint-read.mjs <file>...
// For each cell and phase: the row's tint alpha (its own background), the first cell's tint
// layer (on the head its gradient image, on a cure its box-shadow's second layer), the first
// cell's ground, and the tint the first cell shows, its layer over its ground over the row's:
// f + (1 - f)(1 - g)a. Each with its largest one-frame step, and the largest gap on any frame
// between the tint the first cell shows and the row's. Then, over the whole cell, the shapes
// the first cell's and the corner's box-shadow take (the list with its colours set aside):
// one shape means only colours change, so the shadow eases; two or more mean a layer was
// added or moved between states, and the transition carries that move.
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
const colourOf = (layer) => layer.match(COLOUR)?.[1];
const shapeOf = (s) => layers(s).map((l) => l.replace(COLOUR, "").replace(/\s+/g, " ").trim()).join(" | ") || "none";
function firstTint(s) {
    if (s.firstImg && s.firstImg !== "none") return alpha(s.firstImg.match(COLOUR)?.[1]);
    const ls = layers(s.firstShadow);
    return ls.length >= 2 ? alpha(colourOf(ls[1])) : 0;
}
const r3 = (x) => +x.toFixed(3);

for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    const name = file.split("/").at(-1);
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!c.samples) {
            console.log(`${name} ${cell}: ${c.error ?? "no samples"}`);
            continue;
        }
        const marks = Object.entries(c.marks).sort((a, b) => a[1] - b[1]);
        let worstGap = 0;
        for (let m = 0; m < marks.length; m++) {
            const [phase, t0] = marks[m];
            const t1 = marks[m + 1]?.[1] ?? Infinity;
            const fs = c.samples.filter((s) => s.t >= t0 - 20 && s.t < t1);
            const rows = fs.map((s) => {
                const row = alpha(s.row), first = firstTint(s), ground = alpha(s.firstBg);
                return { t: s.t - t0, row, first, ground, seen: first + (1 - first) * (1 - ground) * row };
            });
            const stat = (key) => {
                let step = 0, at = 0, moving = 0;
                for (let i = 1; i < rows.length; i++) {
                    const dv = Math.abs(rows[i][key] - rows[i - 1][key]);
                    if (dv > step) { step = dv; at = rows[i].t; }
                    if (dv > 0.0005) moving = rows[i].t;
                }
                return { step: r3(step), at: Math.round(at), until: Math.round(moving) };
            };
            const gap = Math.max(0, ...rows.map((r) => Math.abs(r.seen - r.row)));
            worstGap = Math.max(worstGap, gap);
            const range = (key) => `${r3(rows[0]?.[key] ?? 0)} to ${r3(rows.at(-1)?.[key] ?? 0)}`;
            const R = stat("row"), F = stat("first"), G = stat("ground"), S = stat("seen");
            // The corner: frames on which its layers' shape (offsets, not colours) changes,
            // and its shadow on the phase's first and last frames.
            let cornerMoves = 0;
            for (let i = 1; i < fs.length; i++) if (shapeOf(fs[i].corner) !== shapeOf(fs[i - 1].corner)) cornerMoves++;
            const corner = phase.startsWith("corner") ? `; corner ${fs[0]?.corner} -> ${fs.at(-1)?.corner}` : "";
            console.log(
                `${name} ${cell} ${phase}: frames ${rows.length}; row ${range("row")}, step ${R.step} at ${R.at}, until ${R.until} ms; first cell's layer ${range("first")}, step ${F.step} at ${F.at}, until ${F.until} ms; ground ${range("ground")}, step ${G.step}, until ${G.until} ms; shown ${range("seen")}, step ${S.step}; gap ${r3(gap)}; the corner's shape moves on ${cornerMoves} frame(s)${corner}`,
            );
        }
        const shapes = (key) => [...new Set(c.samples.map((s) => shapeOf(s[key])))];
        const fsh = shapes("firstShadow"), csh = shapes("corner");
        console.log(`${name} ${cell} (${c.direction}): largest gap ${r3(worstGap)}; the first cell's shadow takes ${fsh.length} shape(s): ${fsh.join(" || ")}; the corner's ${csh.length}: ${csh.join(" || ")}`);
    }
}
