// rimsum.mjs <json...>: round 7's figures for probe-r4.mjs rim reads (tools/r7/probe-r4.mjs).
// Jump cells (jw<n>, jj, jn): the jump's first frame is the first frame whose given value moved
// more than 2 % of the sweep from the frame before; its share is how much of that move the fill
// draws in it. "Whole" is a share over a third. Then the largest one-frame share of the fill's
// moves over the glide (up to the next write), against the jump. Streams (notches, flick): how
// far the fill is behind the value at most while the value moves, and how long it moves on after
// the value stops.
import { readFileSync } from "node:fs";
const r3 = (x) => +(+x).toFixed(3);
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.browser ?? j.engine ?? ""})`);
    const tally = {};
    for (const [key, cells] of Object.entries(j.out ?? {})) {
        if (cells?.error) { console.log(`${key}: ERROR ${String(cells.error).slice(0, 200)}`); continue; }
        for (const [name, cell] of Object.entries(cells)) {
            const rows = (cell.rows ?? []).filter((r) => r.fill != null);
            const kind = name.split("-").slice(1).join("-").replace(/#\d+$/, "");
            if (/^(jw\d+|jj|jn)$/.test(kind)) {
                const m = cell.marks.find((x) => x.n === "jump");
                const i = rows.findIndex((r, k) => k > 0 && r.t >= m.t - 1 && Math.abs(r.given - rows[k - 1].given) > 0.02);
                if (i < 1) { console.log(`${key} ${name}: no jump frame`); continue; }
                const a = rows[i - 1], b = rows[i];
                const move = b.given - a.given;
                const share = (b.fill - a.fill) / move;
                const w = cell.marks.find((x) => x.n === "write" || x.n === "notches");
                const end = w ? rows.findIndex((r) => r.t >= w.t) : rows.length;
                let most = 0;
                for (let k = i + 1; k < (end > i ? end : rows.length); k++) most = Math.max(most, Math.abs(rows[k].fill - rows[k - 1].fill) / Math.abs(move));
                const whole = Math.abs(share) > 1 / 3;
                const t = (tally[key] ??= { cells: 0, whole: 0, firstMost: 0, glideMost: 0 });
                t.cells++; if (whole) t.whole++;
                t.firstMost = Math.max(t.firstMost, Math.abs(share)); t.glideMost = Math.max(t.glideMost, most);
                if (whole || process.env.ALL) console.log(`${key} ${name}: ${whole ? "WHOLE " : ""}first frame ${r3(b.t - m.t)} ms on: given ${r3(a.given)}->${r3(b.given)}, fill ${r3(a.fill)}->${r3(b.fill)} (share ${r3(share)}), lag ${b.lag}, ${b.pend}, ct ${JSON.stringify(b.ct)} tl ${b.tl}; next: fill ${r3(rows[i + 1]?.fill)} lag ${rows[i + 1]?.lag} ct ${JSON.stringify(rows[i + 1]?.ct)} tl ${rows[i + 1]?.tl}; glide's largest share ${r3(most)}`);
            } else if (kind === "notches" || kind === "flick") {
                const m0 = cell.marks.find((x) => x.n === "notches"), m1 = cell.marks.find((x) => x.n === "notches-end");
                let behind = 0, lastGiven = m0.t, lastFill = m0.t;
                for (let k = 1; k < rows.length; k++) {
                    if (rows[k].t < m0.t) continue;
                    if (Math.abs(rows[k].given - rows[k - 1].given) > 1e-6) lastGiven = rows[k].t;
                    if (Math.abs(rows[k].fill - rows[k - 1].fill) > 5e-4) lastFill = rows[k].t;
                }
                for (const r of rows) if (r.t >= m0.t && r.t <= lastGiven) behind = Math.max(behind, Math.abs(r.given - r.fill));
                const t = (tally[`${key} streams`] ??= { cells: 0, behind: 0, on: 0 });
                t.cells++; t.behind = Math.max(t.behind, behind); t.on = Math.max(t.on, Math.max(0, lastFill - lastGiven));
                console.log(`${key} ${name}: behind ${r3(behind * 100)} %, moves on ${r3(Math.max(0, lastFill - lastGiven))} ms`);
            }
        }
    }
    for (const [k, t] of Object.entries(tally)) console.log(`TALLY ${k}: ${JSON.stringify(Object.fromEntries(Object.entries(t).map(([a, b]) => [a, r3(b)])))}`);
}
