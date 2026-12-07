// copies.mjs <reduce.json>: per cell, tree and phase, how many fade copies the frames hold, and
// for each element how many times its painted corner changed between two frames, split into
// changes while it paints (eff > 0.02 and visible in both) and changes while hidden.
import { readFileSync } from "node:fs";
const j = JSON.parse(readFileSync(process.argv[2], "utf8"));
for (const [cell, trees] of Object.entries(j.cells)) for (const [tree, r] of Object.entries(trees)) {
  const out = [];
  for (const ph of ["fold", "open"]) {
    const fr = r[ph]?.frames ?? [];
    const copies = new Set(); const prev = new Map(); let painted = 0; let hidden = 0; const hiddenKinds = new Set();
    for (const f of fr) for (const e of f.els) {
      if (e.kind.startsWith("copy")) copies.add(e.id);
      const c = `${e.lead}/${e.trail}`; const p = prev.get(e.id);
      const paints = e.vis && e.eff > 0.02;
      if (p && p.c !== c) { if (paints && p.paints) painted++; else { hidden++; hiddenKinds.add(e.kind); } }
      prev.set(e.id, { c, paints });
    }
    out.push(`${ph} copies ${copies.size} painted-changes ${painted} hidden-changes ${hidden} [${[...hiddenKinds].join(",")}]`);
  }
  console.log(cell.padEnd(22), tree.padEnd(5), out.join(" | "));
}
