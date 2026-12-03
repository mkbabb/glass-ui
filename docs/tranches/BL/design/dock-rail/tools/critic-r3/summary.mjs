// summary.mjs: the critic's round-3 figures as plain tables, from readings/critic-r3/*.json,
// to stdout (kept as readings/critic-r3/summary.txt).
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const R = join(dirname(fileURLToPath(import.meta.url)), "../../readings/critic-r3");
const load = (f) => (existsSync(join(R, f)) ? JSON.parse(readFileSync(join(R, f), "utf8")) : null);
const cells = {};
// A later file's cells that repeat an earlier one's are kept under a label of their own.
const LABEL = { "chromium-edge-stripes.json": "chromium, striped page", "webkit-2.json": "webkit, second run" };
for (const f of ["chromium-rim.json", "chromium-run.json", "chromium-edge.json", "chromium-drag-focus.json", "chromium-arim-kfocus-trig.json", "chromium-o29.json", "webkit.json", "webkit-3.json", "chromium-edge-stripes.json", "webkit-2.json"]) {
    const d = load(f);
    if (!d) continue;
    for (const [k, v] of Object.entries(d.cells)) if (!v?.error) cells[`${LABEL[f] ?? d.engine}:${k}`] = v;
}
const rim = (x) => (!x ? "-" : x.noBar ? "no bar" : x.moved ? `${x.behind} % / ${x.on} ms` : JSON.stringify(x).slice(0, 40));
console.log("RIM STREAMS: behind (largest gap, % of the sweep, while the page moves) / on (ms the ring moves after the page stops)");
for (const engine of ["chromium", "webkit", "webkit, second run"]) {
    for (const h of [3000, 9000]) {
        for (const c of ["notch", "eo", "lin", "smooth", "pgdn", "end", "drag"]) {
            const b = cells[`${engine}:cr3-base/rim/${h}/${c}`], k = cells[`${engine}:cr3-cure/rim/${h}/${c}`], o = cells[`${engine}:cr3-o29/rim/${h}/${c}`];
            if (!b && !k && !o) continue;
            console.log(`  ${engine} ${h} ${c.padEnd(6)} rc.3 ${rim(b).padEnd(20)} cure ${rim(k).padEnd(20)}${o ? ` atlas line + port ${rim(o)}` : ""}`);
        }
    }
}
console.log("\nA JUMP ON A RIM WITH A HOST'S OWN ROOT TRANSITION (arim): largest one-frame share of the 60 % change / ms to land");
for (const [k, v] of Object.entries(cells)) if (k.includes("/arim/")) console.log(`  ${k}: atlas's rule ${v.atlasRule?.share} / ${v.atlasRule?.landsIn} ms; no host rule ${v.noHostRule?.share} / ${v.noHostRule?.landsIn} ms`);
console.log("\nA RUN GAINING, MOVING AND LOSING ITS CURRENT SEAT (mdock)");
for (const [k, v] of Object.entries(cells)) if (k.includes("/run/") && Array.isArray(v)) for (const x of v) console.log(`  ${k} ${x.change.padEnd(12)} dock width ${x.rootWidth.join(" -> ")} px, largest frame share ${x.rootShare ?? "-"}; seat width share ${x.seatWidthShare ?? "-"}`);
console.log("\nKEYBOARD COLLAPSE (Escape from a run seat): where focus lands");
for (const [k, v] of Object.entries(cells)) if (/\/k?focus\//.test(k)) console.log(`  ${k}: ${v.before} -> ${v.final?.name}${v.final?.inCopy ? " (in a copy)" : ""}`);
console.log("\nTRIGGER PRESS (trig): the list's largest move until Escape, and the trigger's smallest scale");
for (const [k, v] of Object.entries(cells)) if (k.includes("/trig/")) console.log(`  ${k}: Select ${v.select?.moves} px at ${v.select?.minScale?.toFixed(3)}; DropdownMenu ${v.dropdown?.moves} px at ${v.dropdown?.minScale?.toFixed(3)}`);
console.log("\nTHE FADE'S FIRST AND LAST FRAMES (edge, reduced motion, light): per-channel max / mean / device px off by more than 8");
for (const [k, v] of Object.entries(cells)) if (k.endsWith("/edge") && v.open) {
    for (const d of ["open", "close"]) for (const w of ["firstVsRest", "lastVsRest"]) {
        const x = v[d][w];
        console.log(`  ${k} ${d} ${w.padEnd(11)} overlap ${x.overlapCore.max}/${x.overlapCore.mean}/${x.overlapCore.over8}; whole capture ${x.all.max}/${x.all.mean}/${x.all.over8} (largest at ${x.all.at})`);
    }
}
