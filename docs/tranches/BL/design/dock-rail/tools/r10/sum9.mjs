// sum9.mjs <json...>: round 9's sum of the rj8 cells, per tree and cell kind, ranges over reads:
// at the open box (where the rim comes back on a reopen), what that place draws per painted frame
// (the copy there, then the real rim; a scripted change's own frame paints its `ro` read, as the
// round-8 critic's rj8sum.mjs reads it): the hand-off frame's step and strength, the largest step
// over the 9 frames after it (both where the place shows, strength over 0.05 on both sides), and
// the lowest and highest value it draws from the fold to 16 frames after the reopen. Values and
// steps are shares of the sweep; steps also as a share of the jump.
import { readFileSync } from "node:fs";
const r3 = (x) => +(+x).toFixed(3);
const rng = (xs) => (xs.length ? (Math.min(...xs) === Math.max(...xs) ? `${r3(xs[0])}` : `${r3(Math.min(...xs))} to ${r3(Math.max(...xs))}`) : "-");
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    const groups = {};
    for (const [key, v] of Object.entries(j.cells)) {
        if (!v.rows) continue;
        const [tree, kind] = key.split("/");
        const rows = v.rows;
        const fi = rows.findIndex((r) => r.collapsed);
        const realOf = (r) => r.rims.find((x) => !x.copy);
        const open = realOf(rows[fi - 1]);
        const jump = Math.abs(rows.at(-1).v - rows[fi - 1].v) || 1;
        const painted = rows.map((r) => ({ ...r }));
        let k = -1;
        for (const ro of v.ro ?? []) {
            if (ro.label !== "reopen") continue;
            const m = v.marks.find((x) => x.n === ro.label);
            for (let i = 0; i < rows.length; i++) if (rows[i].t <= m.t) k = i;
            if (k >= 0) painted[k] = { ...ro };
        }
        if (k < 0) continue;
        const at = (r) => { const h = r.rims.filter((x) => Math.abs(x.x - open.x) < 1 && Math.abs(x.w - open.w) < 1); h.sort((a, b) => b.op - a.op || (a.copy ? 1 : -1)); return h[0] ?? null; };
        const s = painted.map(at);
        const a = s[k - 1], b = s[k];
        const hand = a && b ? Math.abs(b.s - a.s) / jump : null;
        let most = 0;
        for (let i = k + 1; i < Math.min(s.length, k + 10); i++) { const p = s[i - 1], q = s[i]; if (p && q && Math.min(p.op, q.op) > 0.05) most = Math.max(most, Math.abs(q.s - p.s) / jump); }
        const shown = s.slice(fi, k + 17).filter((e) => e && e.op > 0.05).map((e) => e.s);
        const g = (groups[`${tree} ${kind.replace(/^rj8-/, "")}`] ??= { n: 0, hand: [], op: [], most: [], lo: [], hi: [] });
        g.n++; if (hand != null) g.hand.push(hand); if (b) g.op.push(b.op); g.most.push(most);
        if (shown.length) { g.lo.push(Math.min(...shown)); g.hi.push(Math.max(...shown)); }
    }
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, g] of Object.entries(groups)) console.log(`${k}: ${g.n} reads; at the open box: hand-off step ${rng(g.hand)} of the jump at ${rng(g.op)}; largest step over the 9 frames after ${rng(g.most)}; drawn from ${rng(g.lo)} (lowest) to ${rng(g.hi)} (highest)`);
}
