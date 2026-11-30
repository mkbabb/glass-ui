// r7-zero-sum.mjs (round 7 build seat): one line per cell of r7-zero.mjs's files, for ROOT.
//   node r7-zero-sum.mjs <file>...
import { readFileSync } from "node:fs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (c.error) { console.log(`${cell}: ERROR ${c.error.slice(0, 160)}`); continue; }
        const fv = c.firstVisible ?? {};
        const why = ["invisibleBefore", "stepsHold", "restSteady", "closeMonotone", "still"].filter((k) => c[k] === false);
        console.log(`${cell}: ${c.verdict}${why.length ? ` (false: ${why.join(", ")})` : ""}; body ${c.bodyAfterOpen} ms after the open; first visible at ${fv.at} ms, opacity ${fv.o}, ${fv.ofTravel} of the travel from the opener, ${fv.w} x ${fv.h}; open worst ${c.worstOpen?.over} (${c.worstOpen?.ms} ms frame), close worst ${c.worstClose?.over}; ${c.openFrames} open frames, ${c.closeFrames} close frames; errors ${c.errors?.length ?? 0}`);
    }
}
