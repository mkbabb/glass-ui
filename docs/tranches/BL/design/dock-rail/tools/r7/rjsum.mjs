// rjsum.mjs <json...>: round 7's figures for the rjump cells (tools/r7/probe.mjs): per read, the
// jump, what the old box draws the frame before the fold and in its first frame, the largest
// one-frame step of what the old box draws while it shows, and of the real rim at its new box,
// each as a share of the jump.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells ?? {})) {
        if (v?.error) { console.log(`${k}: ERROR ${String(v.error).slice(0, 160)}`); continue; }
        const o = v.oldBoxFirstFrame;
        console.log(`${k}: jump ${v.jumpOf} (${v.valueChange} in the frame ${v.jumpAfter} ms on); old box before ${v.oldBoxBefore.s} at ${v.oldBoxBefore.op}; first frame ${o ? `${o.who} ${o.s} at ${o.op}` : "nothing"}; old box largest share ${v.oldBoxLargestShare}; real rim first ${v.realFirstFrame?.s} at ${v.realFirstFrame?.op}, largest share ${v.realLargestShare}`);
        if (process.env.TRACE && k.includes(process.env.TRACE)) console.log("   ", JSON.stringify(v.oldBox));
    }
}
