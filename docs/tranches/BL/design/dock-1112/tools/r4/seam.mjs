// seam.mjs <probe.json> [prefix]: per capsule cell and tree, the gap between the two
// plates' seam corners (px), split by posture: resting open before the fold, the largest
// on a morph frame of the fold and of the open where both plates paint, and resting open
// after the open. The leading corner's largest step on each, and where it falls.
import { readFileSync } from "node:fs";

const r = JSON.parse(readFileSync(process.argv[2], "utf8"));
const prefix = process.argv[3] ?? "";
console.log(`${r.engine} ${r.version} ${r.scheme}${r.reduce ? " reduce" : ""}`);
const gapOf = (f) => (f.seam == null || f.cseam == null ? null : +Math.abs(f.seam - f.cseam).toFixed(2));
for (const [name, v] of Object.entries(r.cells)) {
    if (!name.startsWith(prefix)) continue;
    for (const [tree, x] of Object.entries(v)) {
        if (!x || x.error || !x.fold || !x.foldFrames) continue;
        const mg = (frames) => {
            let g = 0, at = null;
            for (const f of frames ?? []) {
                if (f.posture !== "m" || !f.plShown || !f.cpShown) continue;
                const d = gapOf(f);
                if (d != null && d > g) { g = d; at = `${f.seam}/${f.cseam}`; }
            }
            return `${g}${at ? `(${at})` : ""}`;
        };
        console.log(
            `${name.padEnd(22)} ${tree.padEnd(4)} rest ${gapOf(x.restOpen)} | fold-m ${mg(x.foldFrames)} | open-gap ${x.open.seamGap.gap}@${x.open.seamGap.at} | reopened ${gapOf(x.restReopened)} sc${x.restReopened.scroll}` +
                ` | lead fold ${x.fold.leadShown.step}@${x.fold.leadShown.at} open ${x.open.leadShown.step}@${x.open.leadShown.at}`,
        );
    }
}
