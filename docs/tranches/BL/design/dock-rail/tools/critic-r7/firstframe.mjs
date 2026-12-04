// firstframe.mjs <json...>: per rim jump cell (probe-r4.mjs), the glide's state in the jump's
// first frame: pending, or running with its current time before its start (negative), and what the
// ring computes and draws there. The jump's first frame is the first frame whose given value moved
// more than 2 % of the sweep from the frame before.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    const t = { cells: 0, pending: 0, before: 0, other: 0, beforeDrawnWhole: 0 };
    const notes = [];
    for (const [key, cells] of Object.entries(j.out ?? {})) for (const [name, cell] of Object.entries(cells)) {
        if (!/-(jw\d+|jj|jn)(#\d+)?$/.test(name)) continue;
        const rows = (cell.rows ?? []).filter((r) => r.fill != null);
        const m = cell.marks.find((x) => x.n === "jump");
        const i = rows.findIndex((r, k) => k > 0 && r.t >= m.t - 1 && Math.abs(r.given - rows[k - 1].given) > 0.02);
        if (i < 1) continue;
        const a = rows[i - 1], b = rows[i];
        t.cells++;
        const share = (b.fill - a.fill) / (b.given - a.given);
        const ct = (b.ct ?? []).filter((x) => x != null);
        if (/p/.test(b.pend ?? "")) t.pending++;
        else if (ct.some((x) => x < 0)) { t.before++; if (Math.abs(share) > 1 / 3) t.beforeDrawnWhole++; notes.push(`${key} ${name}: ct ${JSON.stringify(b.ct)} tl ${b.tl} lag ${b.lag} fillLag ${b.fillLag} share ${share.toFixed(3)}`); }
        else t.other++;
    }
    console.log(`== ${f.split("/").pop()}: ${JSON.stringify(t)}`);
    for (const n of notes) console.log("  ", n);
}
