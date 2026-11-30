// fold-read.mjs: r5-fold.mjs's fold cells judged again with judge-fold.mjs (the 2^25 width
// read as the room left, readings of one frame merged, every step on the 30 Hz clock), with the
// frames that move a width by more than half a pixel: how many, over how long, and their cost.
//   node fold-read.mjs <fold-*.json>...
import { readFileSync } from "node:fs";
import { clean, judgeFold } from "./judge-fold.mjs";
const med = (xs) => {
    const s = xs.filter(Number.isFinite).sort((a, b) => a - b);
    return s.length ? s[Math.floor(s.length / 2)] : null;
};
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    for (const [cell, c] of Object.entries(d.cells ?? {})) {
        if (!cell.startsWith("fold-") || !c.phases) continue;
        for (const [name, p] of Object.entries(c.phases)) {
            if (!p?.series?.length) continue;
            const switched = /grain/i.test(name);
            const actAt = p.actAt ?? (switched && p.judged?.switchFrame ? p.judged.switchFrame.ft - 0.01 : null);
            const j = judgeFold(p.series, { bound: c.reduced ? c.bound.reduced : c.bound.dock, actAt, switched: switched && actAt != null });
            const fs = clean(p.series);
            const seen = [];
            for (let i = 1; i < fs.length; i++) {
                const a = fs[i - 1];
                const b = fs[i];
                const n = Math.min(a.ws.length, b.ws.length);
                let step = 0;
                for (let k = 0; k < n; k++) step = Math.max(step, Math.abs(b.ws[k] - a.ws[k]));
                if (step > 0.5 || b.n !== a.n) seen.push({ ...b, gap: b.ft - a.ft, from: a.ft });
            }
            const span = seen.length ? +(seen.at(-1).ft - seen[0].from).toFixed(0) : 0;
            console.log(
                `${file.split("/").pop()} ${cell} ${name}: ${j.held ? "held" : "FAILS"}, worst ${j.worst?.over} (${j.worst?.max} px, ${j.worst?.ms} ms, ${j.worst?.frames} fr), overflow ${j.overflow}, vanished ${JSON.stringify(j.vanished.map((v) => +v.leftWidth.toFixed(2)))} appeared ${JSON.stringify(j.appeared.map((v) => +v.newWidth.toFixed(2)))}${switched ? `, switch frame ${j.switchFrame?.max} px` : ""}; ` +
                    `${seen.length} frames move a width over ${span} ms from the change, gaps ${seen.map((f) => Math.round(f.gap)).join(" ")}, rc median ${med(seen.map((f) => f.rc))} max ${Math.max(...seen.map((f) => f.rc ?? 0))}`,
            );
        }
    }
}
