// compare.mjs <probe.json> [<probe.json>]: base (k2b) against cure (k2c), cell for cell, in the modes
// both pass on the cure's terms: the mark's box and corner at rest and at the end, the reached seat's
// final fill, and, under Reduce Motion, how many values the seat's fill passes through.
import { readFileSync } from "node:fs";
const cells = process.argv.slice(2).flatMap((f) => { const [h, ...c] = JSON.parse(readFileSync(f, "utf8")); return c.map((x) => ({ ...x, engine: h.engine })); });
const key = (c) => `${c.engine} ${c.mode} ${c.width} ${c.scheme} ${c.motion}`;
const by = {}; for (const c of cells) (by[key(c)] ??= {})[c.tree] = c;
const sig = (q) => q ? JSON.stringify({ m: q.mark && { w: q.mark.w, h: q.mark.h, r: q.mark.r, d: q.mark.display }, s: q.seat && { t: q.seat.text, bg: q.seat.bg, r: q.seat.r }, dot: q.dot?.bg ?? null, step: q.step?.bg ?? null, marked: q.marked }) : "null";
let same = 0, diff = 0;
for (const [k, v] of Object.entries(by)) {
    if (!v.k2b || !v.k2c || !/ (tabs|gregg|tracker) /.test(` ${k.split(" ")[1]} `)) continue;
    const a = [sig(v.k2b.rest), sig(v.k2b.end)], b = [sig(v.k2c.rest), sig(v.k2c.end)];
    const fadeB = new Set(v.k2b.frames.map((f) => f.seatBg)).size, fadeC = new Set(v.k2c.frames.map((f) => f.seatBg)).size;
    const glide = (c) => c.frames.filter((f) => f.mx != null).map((f) => f.mx);
    const gb = glide(v.k2b), gc = glide(v.k2c);
    const maxd = gb.length && gc.length ? Math.max(...gb.slice(0, Math.min(gb.length, gc.length)).map((x, i) => Math.abs(x - gc[i]))) : null;
    const eq = a[0] === b[0] && a[1] === b[1];
    eq ? same++ : diff++;
    console.log(`${k}: rest+end ${eq ? "same" : "DIFF"}; seat-fill values base ${fadeB} cure ${fadeC}; mark x per frame max |base-cure| ${maxd?.toFixed(2) ?? "-"}${eq ? "" : `\n  base ${a.join(" / ")}\n  cure ${b.join(" / ")}`}`);
}
console.log(`\n${same} cells the same, ${diff} differ`);
