// c5-foldlist.mjs: every moving frame's rc, in order, per fold-cost phase (a frame moves when some
// column's width moved by more than 0.5 px since the frame before; judge-fold.mjs's clean()).
import { readFileSync } from "node:fs";
import { clean } from "./judge-fold.mjs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!cell.startsWith("foldcost") || !c.phases) continue;
        for (const [name, p] of Object.entries(c.phases)) {
            if (!p?.series?.length) continue;
            const fs = clean(p.series);
            const seen = [];
            for (let i = 1; i < fs.length; i++) {
                const a = fs[i - 1], b = fs[i];
                if (!(b.moving > 0)) continue;
                const n = Math.max(a.ws.length, b.ws.length);
                let step = 0;
                for (let k = 0; k < n; k++) step = Math.max(step, Math.abs((b.ws[k] ?? 0) - (a.ws[k] ?? 0)));
                if (step > 0.5) seen.push(`${Math.round(b.rc)}/${Math.round(b.ft - a.ft)}`);
            }
            console.log(`${file.split("/").at(-1)} ${cell} ${name}: rc/gap ${seen.join(" ")}`);
        }
    }
}
