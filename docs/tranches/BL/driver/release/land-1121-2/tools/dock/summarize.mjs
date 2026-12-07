// summarize.mjs <probe.json> (critic round 4): one line per capsule cell and tree: rest
// corners (open | folded | reopened), the largest painted step of the leading, seam and
// capsule trailing corners in the fold and the open, and the largest seam gap.
import { readFileSync } from "node:fs";
const r = JSON.parse(readFileSync(process.argv[2], "utf8"));
const f = (o) => `${o.posture} l${o.lead} s${o.seam} c${o.cseam} t${o.trail}`;
for (const [name, v] of Object.entries(r.cells)) {
    if (!/^(rtl:)?(cap|ovf|end:ovf|plain)-/.test(name)) continue;
    for (const [t, x] of Object.entries(v)) {
        if (x.error) { console.log(`${name.padEnd(26)} ${t.padEnd(4)} ${x.error}`); continue; }
        const s = (y) => `L${y.leadShown.step} S${y.seamShown.step} T${y.trailShown.step} G${y.seamGap.gap}`;
        console.log(`${name.padEnd(26)} ${t.padEnd(4)} rest[${f(x.restOpen)} | ${f(x.restFolded)} | ${f(x.restReopened)}] FOLD ${s(x.fold)} OPEN ${s(x.open)} err${x.errors?.length ?? 0}`);
    }
}
