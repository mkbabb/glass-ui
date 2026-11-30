// r6-rm-read.mjs (round 6 build seat): the reduced fold, eased and stopped, from r6-fold.mjs's files.
//   node r6-rm-read.mjs <fold-*.json>...
// For each phase, the readings merged by frame (judge-fold.mjs's clean()), the change being the
// first frame whose host width differs from the frame before. The host's own frame (the step of
// its width) is the host's and is left out of the motion. Then: the frames that move a width by
// more than 0.5 px and the frames that move an opacity (the last three header cells) by more than
// 0.005, each with its count and span; the time from the change to the last frame that moves
// either; the largest one-frame width step of a column both frames hold, which is the cut when the
// widths stop, and the largest in the host's own frame (where a return's cut lands);
// the gaps between moving frames; and the main-thread time (rc) of the moving frames.
import { readFileSync } from "node:fs";
import { clean } from "./judge-fold.mjs";

const nums = (xs) => xs.filter((x) => typeof x === "number" && Number.isFinite(x));
const med = (xs) => {
    const s = nums(xs).sort((a, b) => a - b);
    return s.length ? +s[Math.floor(s.length / 2)].toFixed(1) : null;
};
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!c.phases) continue;
        for (const [name, p] of Object.entries(c.phases)) {
            if (!p?.series?.length) continue;
            const fs = clean(p.series);
            let change = null;
            const moving = [];
            let hostStep = 0;
            let wFrames = 0, oFrames = 0, wFirst = null, wLast = null, oFirst = null, oLast = null, cut = 0, cutAt = null;
            for (let i = 1; i < fs.length; i++) {
                const a = fs[i - 1], b = fs[i];
                const host = Math.abs(a.sw - b.sw) > 1.5;
                if (host && change === null) change = a.ft;
                // The columns both frames hold: where a column leaves or arrives, the step is
                // what the others do (a column that leaves at opacity 0 is not seen to go).
                const n = Math.min(a.ws.length, b.ws.length);
                let w = 0;
                for (let k = 0; k < n; k++) w = Math.max(w, Math.abs(b.ws[k] - a.ws[k]));
                if (host) {
                    hostStep = Math.max(hostStep, w);
                    continue;
                }
                let o = 0;
                if (a.n === b.n) for (let k = 0; k < Math.max(a.os.length, b.os.length); k++) o = Math.max(o, Math.abs((b.os[k] ?? 1) - (a.os[k] ?? 1)));
                if (w > cut) { cut = w; cutAt = b.ft; }
                if (w > 0.5) { wFrames++; wFirst ??= b.ft; wLast = b.ft; }
                if (o > 0.005) { oFrames++; oFirst ??= b.ft; oLast = b.ft; }
                if (w > 0.5 || o > 0.005) moving.push(b);
            }
            const gaps = moving.map((f, i) => (i ? Math.round(f.ft - moving[i - 1].ft) : null)).filter((x) => x !== null);
            const end = moving.at(-1)?.ft ?? null;
            const t = (x) => (x === null || change === null ? "-" : Math.round(x - change));
            console.log(
                `${file.split("/").at(-1)} ${cell} ${name}: ${moving.length} moving frames, ${t(end)} ms from the change to the last; widths move on ${wFrames} (${t(wFirst)} to ${t(wLast)} ms); opacity on ${oFrames} (${t(oFirst)} to ${t(oLast)} ms); largest one-frame width step ${cut.toFixed(1)} px at ${t(cutAt)} ms, and ${hostStep.toFixed(1)} px in the host's own frame; gaps ${gaps.join(" ")}; rc median ${med(moving.map((f) => f.rc))}, max ${Math.max(0, ...nums(moving.map((f) => f.rc))).toFixed(1)}`,
            );
        }
    }
}
