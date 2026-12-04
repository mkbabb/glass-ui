// sum8.mjs <json...>: handoff8.mjs's per-frame reading, summed per file and tree: reads, the gap from
// the reopen's frame to the next, the hand-off frame's step (a share of the jump) and the strength it
// is drawn at, the next frame's step, and the largest one-frame step over the eight frames after.
import { readFileSync } from "node:fs";
const rng = (xs) => { const a = xs.filter((x) => x != null); if (!a.length) return "-"; const lo = Math.min(...a), hi = Math.max(...a); const f = (x) => +x.toFixed(3); return lo === hi ? `${f(lo)}` : `${f(lo)} to ${f(hi)}`; };
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    const by = {};
    for (const [key, v] of Object.entries(j.cells)) {
        const tree = key.split("/")[0];
        const b = (by[tree] ??= { n: 0, gap: [], hand: [], op: [], next: [], after: [], nopost: 0, nocopy: 0 });
        b.n++;
        if (!v.trace) continue;
        const tr = v.trace;
        const k = tr.findIndex((r, i) => i > 1 && r[1] === "E" && tr[i - 1][1] === "C");
        const held = k > 0 ? tr[k - 1][4] : null;
        if (k < 0 || !held) { b.nocopy++; continue; }
        if (!v.post) { b.nopost++; continue; }
        const frames = [held, v.post.real, ...tr.slice(k, k + 8).map((r) => r[3])];
        const steps = frames.slice(1).map((x, i) => Math.abs(x.s - frames[i].s) / v.jumpOf);
        // the painted frame after the hand-off: on a page-clock glide row k reads it; on the cure,
        // the paused glide reads one row late, so take the largest of the next two steps
        b.gap.push(tr[k][0] - tr[k - 1][0]);
        b.hand.push(steps[0]); b.op.push(v.post.real.op); b.next.push(Math.max(steps[1], steps[2])); b.after.push(Math.max(...steps.slice(1)));
    }
    for (const [tree, b] of Object.entries(by)) console.log(`${f.split("/").pop()} ${tree}: ${b.n} reads${b.nocopy ? `, ${b.nocopy} with no copy at the old box` : ""}${b.nopost ? `, ${b.nopost} with no post read` : ""}; gap to the next frame ${rng(b.gap)} ms; hand-off step ${rng(b.hand)} at ${rng(b.op)}; the frame after ${rng(b.next)}; largest over 8 after ${rng(b.after)}`);
}
