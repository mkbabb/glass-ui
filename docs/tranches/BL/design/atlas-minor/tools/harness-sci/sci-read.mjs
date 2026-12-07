// sci-read.mjs <data-dir>: the SCI cells' readings, one block per cell, across the runs.
import { readFileSync, existsSync } from "node:fs";
const dir = process.argv[2];
const runs = ["chromium-base", "chromium-cure", "webkit-base", "webkit-cure"];
const data = Object.fromEntries(
    runs.filter((r) => existsSync(`${dir}/sci-${r}.json`)).map((r) => [r, JSON.parse(readFileSync(`${dir}/sci-${r}.json`, "utf8"))]),
);
const j = (v) => JSON.stringify(v);
for (const cell of ["atlas-1440", "atlas-hold-1440", "interrupt-1440"]) {
    console.log(`\n## ${cell}`);
    for (const [run, d] of Object.entries(data)) {
        const c = d.cells[cell];
        if (!c) continue;
        if (c.error) {
            console.log(`${run}: ERROR ${c.error}`);
            continue;
        }
        console.log(
            `${run}: openMs ${c.openMs} travel ${c.travel} | first painted ${j(c.firstPainted)} | first pre ${j(c.firstPre)} | open frames ${c.openFrames} | close painted ${c.closeFramesPainted} first ${j(c.closeFirst)} last ${j(c.closeLast)} | close op ${j(c.closeOpacities)} | worst open centre ${j(c.worstOpen?.centre)} dop ${j(c.worstOpen?.dop)} | worst close centre ${j(c.worstClose?.centre)} dw ${j(c.worstClose?.dw)} | prePostDiff ${c.prePostDiff} | after ${j(c.after)} | errors ${c.errors.length}`,
        );
        if (c.allSteps) {
            const b = c.bound;
            const over = c.allSteps.filter((s) => s.dop > b.panel + 0.002);
            const top = [...c.allSteps].sort((a, z) => z.centre - a.centre).slice(0, 3);
            console.log(`   interrupt: steps ${c.allSteps.length}, largest centre ${j(top)}, opacity steps over the panel bound ${over.length} ${j(over.slice(0, 3))}, bound ${j(b)}`);
        }
    }
}
console.log("\n## fit-1440");
for (const [run, d] of Object.entries(data)) {
    const c = d.cells["fit-1440"];
    if (!c) continue;
    if (c.error) {
        console.log(`${run}: ERROR ${c.error}`);
        continue;
    }
    for (const [name, p] of Object.entries(c.phases)) {
        console.log(
            `${run} ${name}: frames ${p.frames}, painted overflow ${p.paintedOverflow} (pre ${p.preOverflow}), heads painted ${j(p.headsPainted)} pre ${j(p.headsPre)}, first painted ${j(p.firstPainted)}, first pre ${j(p.firstPre)}, changes ${p.changeCount}: ${j(p.changes.slice(0, 4).map((x) => [x.ft, x.from.heads, x.from.lead, x.to.heads, x.to.lead, x.to.sw, x.to.cw]))}`,
        );
    }
    if (c.errors.length) console.log(`   errors ${j(c.errors.slice(0, 3))}`);
}
console.log("\n## sheet-390");
for (const [run, d] of Object.entries(data)) {
    const c = d.cells["sheet-390"];
    if (!c) continue;
    if (c.error) {
        console.log(`${run}: ERROR ${c.error}`);
        continue;
    }
    console.log(`${run}: settle ${c.settleMs} | at rest ${j(c.atRest)}`);
    console.log(`   after wheel ${j(c.afterWheel)}`);
    console.log(`   first visible ${j(c.firstVisible)} | projections while visible ${j(c.projectionsWhileVisible)} | table frames visible ${c.tableFramesVisible} (pre ${c.tableFramesPre}) | max mounted ${c.maxMountedPainted} | errors ${j(c.errors.slice(0, 3))}`);
}
