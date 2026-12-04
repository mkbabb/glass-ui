// brief.mjs <json...>: one line per tree and cell kind from rj8sum's reading of the rj8 cells: per
// change (the reopen, the close again), at the box the rim comes back to, the hand-off frame's step
// (share of the jump) and strength, and the largest step over the 9 frames after; the range over reads.
import { readFileSync } from "node:fs";
const r3 = (x) => +(+x).toFixed(3);
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    const groups = {};
    for (const [key, v] of Object.entries(j.cells)) {
        if (!v.rows) continue;
        const [tree, kind] = key.split("/");
        const rows = v.rows;
        const fi = rows.findIndex((r) => r.collapsed);
        const realOf = (r) => r.rims.find((x) => !x.copy);
        const open = realOf(rows[fi - 1]), fold = realOf(rows[fi]);
        const jump = Math.abs(rows.at(-1).v - rows[fi - 1].v) || 1;
        const painted = rows.map((r) => ({ ...r }));
        const ks = [];
        for (const ro of v.ro ?? []) {
            const m = v.marks.find((x) => x.n === ro.label);
            let k = -1;
            for (let i = 0; i < rows.length; i++) if (rows[i].t <= m.t) k = i;
            if (k >= 0) { painted[k] = { ...ro }; ks.push([ro.label, k]); }
        }
        const at = (r, box) => { const h = r.rims.filter((x) => Math.abs(x.x - box.x) < 1 && Math.abs(x.w - box.w) < 1); h.sort((a, b) => b.op - a.op || (a.copy ? 1 : -1)); return h[0] ?? null; };
        for (const [label, k] of ks) {
            const box = label === "reopen" ? open : fold;
            const s = painted.map((r) => at(r, box));
            const a = s[k - 1], b = s[k];
            const hand = a && b ? Math.abs(b.s - a.s) / jump : null;
            let most = 0;
            for (let i = k + 1; i < Math.min(s.length, k + 10); i++) { const p = s[i - 1], q = s[i]; if (p && q && Math.min(p.op, q.op) > 0.05) most = Math.max(most, Math.abs(q.s - p.s) / jump); }
            const gap = rows[k + 1] ? rows[k + 1].t - (rows[k]?.t ?? 0) : null;
            const g = (groups[`${tree} ${kind.replace(/^rj8-/, "")} ${label}`] ??= { n: 0, hand: [], op: [], most: [], gap: [] });
            g.n++; if (hand != null) g.hand.push(hand); if (b) g.op.push(b.op); g.most.push(most); if (gap != null) g.gap.push(gap);
        }
    }
    console.log(`== ${f.split("/").pop()} (${j.engine})`);
    const rng = (xs) => (xs.length ? `${r3(Math.min(...xs))} to ${r3(Math.max(...xs))}` : "-");
    for (const [k, g] of Object.entries(groups)) console.log(`${k}: ${g.n} reads; hand-off step ${rng(g.hand)} at ${rng(g.op)}; largest step over the 9 frames after ${rng(g.most)}`);
}
