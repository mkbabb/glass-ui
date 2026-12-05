// facts.mjs <probe.json>: per tree and mode, the rest marks (size and corner) at each width with
// motion, the glide's frame counts, the reduced plate's distinct values, and each failure reason.
import { readFileSync } from "node:fs";
const [head, ...cells] = JSON.parse(readFileSync(process.argv[2], "utf8"));
const g = {};
const T = (c) => c === "rgba(0, 0, 0, 0)" || c === "transparent";
for (const r of cells) {
    if (r.error || r.mode === "type") continue;
    const k = `${head.engine} ${r.tree} ${r.mode}`;
    g[k] ??= { marks: new Set(), glide: [], frames: [], fade: [], step: new Set() };
    const startX = r.frames.find((f) => f.mx != null)?.mx ?? null, endX = r.end.mark?.x ?? null;
    const mid = r.frames.filter((f) => f.mx != null && startX != null && endX != null && f.mx > Math.min(startX, endX) + 1 && f.mx < Math.max(startX, endX) - 1).length;
    g[k].frames.push(r.frames.length);
    if (r.motion === "full") {
        if (r.rest.mark) g[k].marks.add(`${r.width}: ${r.rest.mark.w}x${r.rest.mark.h} r=${r.rest.mark.r}`);
        g[k].glide.push(mid);
        if (r.end.mark && r.end.step) g[k].step.add(`end mark x ${r.end.mark.x} vs step x ${r.end.step.x} at ${r.width}`);
    } else {
        g[k].fade.push(new Set(r.frames.map((f) => f.seatBg)).size);
    }
}
for (const [k, v] of Object.entries(g))
    console.log(`${k} | marks ${[...v.marks].join("; ") || "none"} | glide ${Math.min(...v.glide)}-${Math.max(...v.glide)} | frames ${Math.min(...v.frames)}-${Math.max(...v.frames)} | reduced plate values ${Math.min(...v.fade)}-${Math.max(...v.fade)}${v.step.size ? " | " + [...v.step].join("; ") : ""}`);
