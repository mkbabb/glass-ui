// s5-rm-read.mjs (round 4's SCI critic): round 3's fold cells read again with each frame's cost.
//   node s5-rm-read.mjs <r3rc-*.json>...
// For each phase: the readings merged by frame (judge-fold.mjs's clean()), then the frames on
// which some column's width moved by more than 0.5 px: how many, over how long from the change,
// their frame gaps and main-thread time (rc), and the frames at rest before the change.
import { readFileSync } from "node:fs";
import { clean } from "../harness-r4/judge-fold.mjs";
const nums = (xs) => xs.filter((x) => typeof x === "number" && Number.isFinite(x));
const q = (raw, p) => {
    const xs = nums(raw).sort((a, b) => a - b);
    return xs.length ? +xs[Math.min(xs.length - 1, Math.floor(xs.length * p))].toFixed(1) : null;
};
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!c.phases) continue;
        for (const [name, p] of Object.entries(c.phases)) {
            if (!p?.series?.length) continue;
            const fs = clean(p.series);
            const seen = [];
            let first = null;
            for (let i = 1; i < fs.length; i++) {
                const a = fs[i - 1];
                const b = fs[i];
                const n = Math.max(a.ws.length, b.ws.length);
                let step = 0;
                for (let k = 0; k < n; k++) step = Math.max(step, Math.abs((b.ws[k] ?? 0) - (a.ws[k] ?? 0)));
                if (step > 0.5) {
                    first ??= a.ft;
                    seen.push({ gap: b.ft - a.ft, rc: b.rc, ft: b.ft });
                }
            }
            const span = seen.length ? seen.at(-1).ft - first : 0;
            console.log(
                `${file.split("/").at(-1)} ${cell} ${name}: ${seen.length} frames move a width over ${span.toFixed(0)} ms; gaps ${seen.map((s) => Math.round(s.gap)).join(" ")}; rc p50 ${q(seen.map((s) => s.rc), 0.5)} max ${Math.max(...nums(seen.map((s) => s.rc)))}`,
            );
        }
    }
}
