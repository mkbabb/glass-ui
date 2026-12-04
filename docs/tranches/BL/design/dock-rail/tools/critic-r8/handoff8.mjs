// handoff8.mjs <json...>: the reopen cells (probe.mjs rjump with RJ_REFOLD), per painted frame, for
// every tree. The sampler reads at the start of each frame's callbacks, so the frame the reopen is
// made in (row k-1, the last row read folded) paints after the read; round 8's probe reads that
// frame again after the reopen's patch and fade (`post`), which is what it paints. The old box
// paints: the copy there up to row k-1, then `post`'s real rim (the hand-off), then rows k and on.
// With no `post` (the round-7 critic's reads) the hand-off frame is taken as the critic's
// handoff.mjs takes it, the real rim at row k-1's value. Each step as a share of the jump, with
// the strength it is drawn at; then the largest one-frame share over the eight frames after the
// hand-off, and what the box the rim leaves (the folded one) paints across the hand-off.
import { readFileSync } from "node:fs";
const r3 = (x) => (x == null ? null : +(+x).toFixed(3));
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine})`);
    for (const [key, v] of Object.entries(j.cells)) {
        if (!v.trace) { console.log(key, v.error ?? "no trace"); continue; }
        const tr = v.trace; // [t, E|C, v, real, ghost]
        const k = tr.findIndex((r, i) => i > 1 && r[1] === "E" && tr[i - 1][1] === "C");
        if (k < 0) { console.log(key, "no reopen in trace"); continue; }
        const jump = v.jumpOf;
        const held = tr[k - 1][4], before = tr[k - 1][3];
        const hand = v.post?.real ?? before;
        if (!held) { console.log(`${key}: no copy at the old box before the reopen (the release: the old box is empty from the fold)`); continue; }
        const frames = [held, hand, ...tr.slice(k, k + 8).map((r) => r[3])];
        const steps = frames.slice(1).map((x, i) => r3(Math.abs(x.s - frames[i].s) / jump));
        const after = Math.max(...steps.slice(1));
        // the folded box: the real rim there at row k-1 (before the reopen), then the copy left there
        const leaves = v.post ? `${r3(before.s)} at ${r3(before.op)} -> copy ${r3(v.post.ghost?.s)} at ${r3(v.post.ghost?.op)}` : "not read";
        console.log(`${key}: reopen at ${tr[k - 1][0]} ms (next frame ${tr[k][0]}); old box paints ${frames.map((x) => `${r3(x.s)}@${r3(x.op)}`).join(" -> ")}`);
        console.log(`    hand-off step ${steps[0]} of the jump at ${r3(hand.op)}${v.post ? "" : " (no post read)"}; next ${steps.slice(1, 4).join(", ")}; largest over 8 frames after ${r3(after)}; folded box across the hand-off: ${leaves}`);
    }
}
