// s5-foldcost.mjs (round 4's SCI critic): the fold's frame cost, split where the column is seen
// to move from the spring's sub-pixel tail.
//   node s5-foldcost.mjs <data.json>...
// The builder's reader takes the fold's cost over every frame on which a column carries its
// clip, which runs until the dock spring settles at 1e-3 of its travel. This reader splits those
// frames: "seen" where some column's width moved by more than 0.5 px since the frame before,
// "tail" for the rest of the clip's life. Readings of one frame are merged by the builder's
// clean() (judge-fold.mjs).
import { readFileSync } from "node:fs";
import { clean } from "../harness-r4/judge-fold.mjs";
const nums = (xs) => xs.filter((x) => typeof x === "number" && Number.isFinite(x));
const q = (raw, p) => {
    const xs = nums(raw).sort((a, b) => a - b);
    return xs.length ? xs[Math.min(xs.length - 1, Math.floor(xs.length * p))] : null;
};
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!cell.startsWith("foldcost") || !c.phases) continue;
        for (const [name, p] of Object.entries(c.phases)) {
            if (!p?.series?.length) continue;
            const fs = clean(p.series);
            const seen = [];
            const tail = [];
            for (let i = 1; i < fs.length; i++) {
                const a = fs[i - 1];
                const b = fs[i];
                if (!(b.moving > 0)) continue;
                const n = Math.max(a.ws.length, b.ws.length);
                let step = 0;
                for (let k = 0; k < n; k++) step = Math.max(step, Math.abs((b.ws[k] ?? 0) - (a.ws[k] ?? 0)));
                const gap = b.ft - a.ft;
                (step > 0.5 ? seen : tail).push({ rc: b.rc, gap, ft: b.ft });
            }
            const span = seen.length ? seen.at(-1).ft - seen[0].ft + seen[0].gap : 0;
            const line = (xs) =>
                `${xs.length} frames, rc p50 ${q(xs.map((x) => x.rc), 0.5)} p90 ${q(xs.map((x) => x.rc), 0.9)} max ${Math.max(...nums(xs.map((x) => x.rc)))}, gap p50 ${q(xs.map((x) => x.gap), 0.5)?.toFixed(1)} max ${Math.max(...xs.map((x) => x.gap)).toFixed(1)}`;
            console.log(`${file.split("/").at(-1)} ${cell} ${name}: seen ${line(seen)}, over ${span.toFixed(0)} ms | tail ${tail.length ? line(tail) : "none"}`);
        }
    }
}
