// s4-read.mjs <data dir>: prints the round-3 SCI critic's cells from s4-<engine>-<tree>.json.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
for (const file of readdirSync(dir).filter((f) => /^s4-(chromium|webkit)-cure\.json$/.test(f))) {
    const d = JSON.parse(readFileSync(join(dir, file), "utf8"));
    console.log(`\n## ${file} (${d.version})`);
    for (const [cell, c] of Object.entries(d.cells)) {
        if (c.error) {
            console.log(cell, "ERROR", c.error.slice(0, 200));
            continue;
        }
        if (c.offs) {
            console.log(`${cell}: ${c.verdict}, worst ${c.worst} px; 1ch ${JSON.stringify(c.ch)}; fonts ${c.fonts}; viewport ${JSON.stringify(c.viewport)}; folded ${c.folded.length}`);
            console.log("  head font", c.columns[1]?.headFont, "| body font", c.columns[1]?.bodyFont);
            console.log("  offsets", c.offs.map((o) => `${o.label.replace("Measure ", "m")} dx ${o.dx} dw ${o.dw}`).join("; "));
            continue;
        }
        for (const [phase, p] of Object.entries(c.phases)) {
            const j = p.judged;
            const cuts = j.cuts.map((x) => `${x.label} ${x.from}->${x.to} o ${x.o}${x.host ? " (host frame)" : ""}`).join(", ") || "none";
            const big = j.largestPerFrame;
            console.log(`${cell} ${phase}: settle ${p.settleMs} ms; frames ${j.frames}, moving ${j.moving}; overflow ${j.overflow.length}; cuts ${cuts}`);
            console.log(`  largest step off the host's frames: ${big ? `${big.dw} px of ${big.at} over ${big.frames} frame(s) (${big.ms} ms)` : "-"}; largest opacity step per frame ${j.largestOpacityPerFrame.toFixed(3)}`);
            console.log(`  host frames: ${j.hostSteps.map((s) => `${s.dw} px of ${s.at}`).join("; ") || "none"}; left ${j.gone.map((g) => `${g.label} at ${g.width} px o ${g.o}`).join(", ") || "none"}; came ${j.came.map((g) => `${g.label} at ${g.width} px o ${g.o}`).join(", ") || "none"}`);
            const s = p.series;
            const pick = [0, 1, 2, 3, 5, 8, 12, 18, 25, 35].filter((i) => i < s.length);
            console.log("  series", pick.map((i) => `${Math.round(s[i].ft - s[0].ft)}ms n${s[i].ls.length} [${s[i].ws.slice(-4).join(" ")}] o[${s[i].os.slice(-4).join(" ")}]`).join(" | "));
        }
        if (c.folded) console.log(`  fold events: ${c.folded.map((f) => f.length).join(", ")}`);
    }
}
