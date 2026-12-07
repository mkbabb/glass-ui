// summarize-cap.mjs <probe.json>: one line per capsule cell and tree: the rest corners
// (lead / seam / trail, painted min of the two radii) and the largest one-frame step of the
// lead and the outer trailing corner through the fold and the open.
import { readFileSync } from "node:fs";
const j = JSON.parse(readFileSync(process.argv[2], "utf8"));
const m = (p) => Math.min(...p).toFixed(1);
console.log(`${j.engine} ${j.version} reduce=${j.reduce}`);
for (const [c, v] of Object.entries(j.cells)) {
    if (!c.startsWith("cap-")) continue;
    for (const t of ["stack", "cure"]) {
        const r = v[t];
        if (r.error) { console.log(c, t, r.error); continue; }
        console.log([c.padEnd(18), t.padEnd(5), `rest ${m(r.rest.lead)}/${m(r.rest.seam)}/${m(r.rest.trail)}`, `folded ${m(r.folded.lead)}/${m(r.folded.trail)}`,
            `opened ${r.opened.m}`, `fold-step lead ${r.fold.lead.step} trail ${r.fold.trail.step}`, `open-step lead ${r.open.lead.step} trail ${r.open.trail.step}`].join("  "));
    }
}
// The seam's largest one-frame step while open or morphing (folded, the seam corner is
// the outer corner, so the step into the folded frame is not a seam step).
console.log("seam steps through the fold (open and morph frames only):");
for (const [c, v] of Object.entries(j.cells)) {
    if (!c.startsWith("cap-")) continue;
    const row = [c.padEnd(18)];
    for (const t of ["stack", "cure"]) {
        const fr = (v[t].foldSeam ?? "").split(" ").filter((x) => x && x[0] !== "c").map((x) => parseFloat(x.slice(1)));
        let s = 0; for (let i = 1; i < fr.length; i++) s = Math.max(s, Math.abs(fr[i] - fr[i - 1]));
        row.push(`${t} ${s.toFixed(1)}`);
    }
    console.log(row.join("  "));
}
