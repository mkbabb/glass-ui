// summarize.mjs <probe.json>: one line per capsule cell and tree. Steps are the largest
// change between two frames where the element paints (in px); `gap` is the largest gap
// between the two plates' seam corners on a frame where both paint.
import { readFileSync } from "node:fs";

const r = JSON.parse(readFileSync(process.argv[2], "utf8"));
console.log(`${r.engine} ${r.version} ${r.scheme}${r.reduce ? " reduce" : ""}`);
for (const [name, v] of Object.entries(r.cells)) {
    for (const [tree, x] of Object.entries(v)) {
        if (!x || x.error) { console.log(`${name.padEnd(22)} ${tree.padEnd(6)} ${x?.error ?? "none"}`); continue; }
        if (!x.fold) { console.log(`${name.padEnd(22)} ${tree.padEnd(6)} ${JSON.stringify(x)}`); continue; }
        const o = x.restOpen, f = x.restFolded;
        console.log(
            `${name.padEnd(22)} ${tree.padEnd(6)} open l${o.lead} s${o.seam} t${o.trail} sc${o.scroll} | folded l${f.lead} t${f.trail}` +
                ` | FOLD lead ${x.fold.leadShown.step} trail ${x.fold.trailShown.step} gap ${x.fold.seamGap.gap}` +
                ` | OPEN lead ${x.open.leadShown.step} trail ${x.open.trailShown.step} gap ${x.open.seamGap.gap}` +
                ` | err ${x.errors?.length ?? 0}`,
        );
    }
}
