// r7-held-sum.mjs (round 7 build seat): one line per held-close cell of r6-fold.mjs's files.
//   node r7-held-sum.mjs <held-*.json>...
import { readFileSync } from "node:fs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    const name = file.split("/").at(-1);
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (c.error) { console.log(`${name} ${cell}: ERROR ${String(c.error).slice(0, 160)}`); continue; }
        const w = c.worstClose ?? {};
        console.log(`${name} ${cell}: ${c.verdict}; ${c.closeFrames} close frames (${c.movedFrames} moving), monotone ${c.monotone}; last moving frame top ${c.lastMoved?.top}, opacity ${c.lastMoved?.o}, ${c.lastMoved?.centreOfTravel} of the travel; worst step ${w.over ?? JSON.stringify(w).slice(0, 80)}; leave-finished ${c.leaves}; errors ${c.errors?.length ?? 0}`);
    }
}
