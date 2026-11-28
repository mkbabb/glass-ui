// same.mjs <record.json> <a> <b> [ignore-regex]: pairs each row of build <a> with the row of
// build <b> in the same cell and case, and prints the paths whose values differ (numbers within
// 0.5 count as equal; paths matching the regex are skipped). A row with no difference prints
// nothing; the totals come last. For a row that carries per-frame readings ([t, scrollLeft,
// ...] or "t:sl:share" strings) it also prints, per build, the first frame at the row's final
// scrollLeft, so a glide's length can be compared without its frame timings.
import { readFileSync } from "node:fs";
const [file, A, B, IGN] = process.argv.slice(2);
const ignore = IGN ? new RegExp(IGN) : null;
const rec = JSON.parse(readFileSync(file, "utf8"));
const key = (r) => `${r.cell} | ${r.case ?? r.name ?? r.cell}`;
const by = (b) => { const m = new Map(); const seen = new Map(); for (const r of rec.rows.filter((r) => r.build === b)) { let k = key(r); const n = (seen.get(k) ?? 0) + 1; seen.set(k, n); if (n > 1) k += ` #${n}`; m.set(k, r); } return m; };
const a = by(A), b = by(B);
const diffs = [];
const walk = (x, y, path) => {
    if (ignore && ignore.test(path)) return;
    if (typeof x === "number" && typeof y === "number") { if (Math.abs(x - y) > 0.5) diffs.push(`${path}: ${x} → ${y}`); return; }
    if (x && y && typeof x === "object" && typeof y === "object") { for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) if (k !== "build") walk(x[k], y[k], path ? `${path}.${k}` : k); return; }
    if (JSON.stringify(x) !== JSON.stringify(y)) diffs.push(`${path}: ${JSON.stringify(x)?.slice(0, 120)} → ${JSON.stringify(y)?.slice(0, 120)}`);
};
let same = 0, differ = 0;
for (const [k, ra] of a) {
    const rb = b.get(k);
    if (!rb) { console.log(`${k}: no ${B} row`); differ++; continue; }
    const before = diffs.length;
    walk(ra, rb, "");
    const arrive = (r) => {
        const fr = Array.isArray(r.frames) ? r.frames.map((f) => [f[0], f[1]]) : typeof r.frames === "string" ? r.frames.split(" ").map((f) => f.split(":").map(Number)) : null;
        if (!fr || !fr.length) return null;
        const end = fr[fr.length - 1][1];
        const hit = fr.find((f) => Math.abs(f[1] - end) <= 0.5);
        return `${end} at ${hit[0] - fr[0][0]} ms`;
    };
    const ga = arrive(ra), gb = arrive(rb);
    if (ga !== null) console.log(`${k}: frames ${A} ${ga}, ${B} ${gb}`);
    if (diffs.length === before) same++;
    else { differ++; console.log(`${k}:\n  ${diffs.slice(before).join("\n  ")}`); }
}
console.log(`${file.split("/").pop()}: ${A} vs ${B}: ${same} rows the same, ${differ} differ`);
