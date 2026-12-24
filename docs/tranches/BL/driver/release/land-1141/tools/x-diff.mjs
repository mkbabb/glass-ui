// x-diff.mjs: each exits part, cell by cell, on the head against v11.4.0's own gate reports
// (land-1140-4/readings, read at the tag's commit). Prints the counts and every cell that differs.
import { readFileSync } from "node:fs";
const R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release";
const read = (d, id) => {
    const map = new Map();
    const walk = (s) => { for (const sp of s.specs ?? []) for (const t of sp.tests ?? []) map.set(sp.title, t.status); (s.suites ?? []).forEach(walk); };
    const j = JSON.parse(readFileSync(`${R}/${d}/readings/x-${id}.json`, "utf8"));
    j.suites.forEach(walk);
    return [map, `${j.stats.expected} passed, ${j.stats.unexpected} failed, ${j.stats.skipped} skipped, ${j.stats.flaky} flaky`];
};
for (const p of ["chromium-phone", "chromium-desktop", "webkit-phone", "webkit-desktop"]) for (const i of [1, 2, 3, 4]) {
    const [h, hs] = read("land-1141", `${p}-${i}`), [b, bs] = read("land-1140-4", `${p}-${i}`);
    console.log(`${p}-${i}\thead ${hs}\tv11.4.0 ${bs}`);
    for (const t of new Set([...h.keys(), ...b.keys()])) if (h.get(t) !== b.get(t)) console.log(`   head ${h.get(t) ?? "-"} | v11.4.0 ${b.get(t) ?? "-"} | ${t}`);
}
