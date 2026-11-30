// r6-tint-read.mjs (round 6 build seat): reads r6-tint.mjs's files.
//   node r6-tint-read.mjs <file>...
// For each phase (hover in, hover out, a selection, the scroll back to 0 with the row selected),
// each frame's tint alpha on the row (the second cell shows it) and on the first cell, which is
// the tint layer the first cell paints over its ground: on the head the gradient image (whole or
// none), on the cure the alpha of its box-shadow's second layer. Then the largest one-frame step
// of each, the frames each takes to settle, and the largest gap on any frame between the tint the
// first cell shows (its layer over its ground over the row's tint) and the row's own.
import { readFileSync } from "node:fs";

/** A computed colour's alpha: rgba(), color(... / a), oklab(... / a), or 1. */
function alpha(c) {
    if (!c || c === "none" || c === "transparent") return 0;
    const slash = c.match(/\/\s*([\d.]+(?:e[-+]?\d+)?)\s*\)/i);
    if (slash) return +slash[1];
    const rgba = c.match(/^rgba\(([^)]*)\)/);
    if (rgba) return +rgba[1].split(",")[3];
    return 1;
}
/** Splits a computed box-shadow into its layers (commas outside parentheses). */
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
const colourOf = (layer) => (layer.match(/^(rgba?\([^)]*\)|color\([^)]*\)|okl\w+\([^)]*\)|lab\([^)]*\)|lch\([^)]*\)|transparent)/) ?? [])[0] ?? layer.match(/(rgba?\([^)]*\)|color\([^)]*\)|okl\w+\([^)]*\))\s*$/)?.[1];
function firstTint(s) {
    if (s.firstImg && s.firstImg !== "none") return alpha(s.firstImg.match(/(rgba?\([^)]*\)|color\([^)]*\)|okl\w+\([^)]*\))/)?.[1]);
    const ls = layers(s.firstShadow);
    return ls.length >= 2 ? alpha(colourOf(ls[1])) : 0;
}
const r3 = (x) => +x.toFixed(3);

for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!c.samples) continue;
        const marks = Object.entries(c.marks).sort((a, b) => a[1] - b[1]);
        for (let m = 0; m < marks.length; m++) {
            const [name, t0] = marks[m];
            const t1 = marks[m + 1]?.[1] ?? Infinity;
            const fs = c.samples.filter((s) => s.t >= t0 - 20 && s.t < t1);
            // seen: the tint's weight in what the first cell shows, its own layer over its ground
            // over the row's tint: f + (1 - f)(1 - g)a.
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
            const range = (key) => `${r3(rows[0]?.[key] ?? 0)} to ${r3(rows.at(-1)?.[key] ?? 0)}`;
            const R = stat("row"), F = stat("first"), G = stat("ground"), S = stat("seen");
            console.log(
                `${file.split("/").at(-1)} ${cell} ${name}: frames ${rows.length}; row ${range("row")}, largest step ${R.step} at ${R.at} ms, moving until ${R.until} ms; first cell's tint ${range("first")}, largest step ${F.step} at ${F.at} ms, until ${F.until} ms; ground ${range("ground")}, step ${G.step}; the tint the first cell shows ${range("seen")}, largest step ${S.step} at ${S.at} ms; largest gap to the row's ${r3(gap)}`,
            );
        }
    }
}
