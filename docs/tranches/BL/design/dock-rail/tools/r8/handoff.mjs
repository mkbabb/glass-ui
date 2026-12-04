// handoff.mjs <json...>: the reopen cells (probe.mjs rjump with RJ_REFOLD), read per painted frame.
// The sampler reads at the start of each frame's callbacks, so the frame the reopen is made in
// (row k-1, the last row before the dock reads open) paints after the read: the real rim then stands
// at the old box with its glide at that frame's time, which is the value the row reads for it at
// the new box. So the old box paints: the copy's held value up to row k-1's frame, then the real
// rim's row k-1 value in that frame (the hand-off), then row k's and on. Each step as a share of
// the jump, with the strength it is drawn at.
import { readFileSync } from "node:fs";
const r3 = (x) => +(+x).toFixed(3);
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine})`);
    for (const [key, v] of Object.entries(j.cells)) {
        if (!key.includes("cure") || !v.trace) continue;
        const tr = v.trace; // [t, E|C, v, real, ghost]
        const k = tr.findIndex((r, i) => i > 1 && r[1] === "E" && tr[i - 1][1] === "C");
        if (k < 0) { console.log(key, "no reopen in trace"); continue; }
        const jump = v.jumpOf;
        const held = tr[k - 1][4]?.s, live = tr[k - 1][3]?.s;
        const painted = [held, live, ...tr.slice(k, k + 4).map((r) => r[3]?.s)];
        const steps = painted.slice(1).map((x, i) => r3(Math.abs(x - painted[i]) / jump));
        console.log(`${key}: reopen in the frame at ${tr[k - 1][0]} ms (the next at ${tr[k][0]}); old box paints ${painted.map(r3).join(" -> ")}; steps as shares of the jump ${steps.join(", ")}; strength ${tr[k][3]?.op}`);
    }
}
