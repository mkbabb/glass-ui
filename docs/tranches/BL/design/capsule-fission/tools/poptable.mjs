// poptable.mjs <pop.json>...: the popover witness as one markdown table: a row per engine and
// scene, a column per tree, each cell its verdicts and their counts over the contexts. NOFOLD
// cells (no fold happened: a coarse pointer, or a keyboard's focus held the dock) are counted
// apart.
import { readFileSync } from "node:fs";
const rows = new Map(), trees = [];
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    for (const r of j.results) {
        if (!trees.includes(r.tree)) trees.push(r.tree);
        const k = `${j.engine} ${j.version} | ${r.scene}`;
        if (!rows.has(k)) rows.set(k, {});
        const c = (rows.get(k)[r.tree] ??= {});
        const v = r.verdict ?? `ERROR`;
        c[v] = (c[v] ?? 0) + 1;
    }
}
console.log(`| engine | fold, opened by | ${trees.join(" | ")} |`);
console.log(`| --- | --- | ${trees.map(() => "---").join(" | ")} |`);
for (const [k, c] of rows) {
    const [eng, scene] = k.split(" | ");
    console.log(`| ${eng} | ${scene} | ${trees.map((t) => Object.entries(c[t] ?? {}).map(([v, n]) => `${v} ${n}`).join(", ") || "-").join(" | ")} |`);
}
