// rimsteps.mjs <json...>: per read, at the open box, the steps (share of the jump) over the frames
// from the hand-off on, each with the frame's length in ms, as sum9.mjs reads them. Shows where
// the largest step after the hand-off lands, and on how long a frame.
import { readFileSync } from "node:fs";
const r3 = (x) => +(+x).toFixed(3);
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine})`);
    for (const [key, v] of Object.entries(j.cells)) {
        if (!v.rows) continue;
        const rows = v.rows;
        const fi = rows.findIndex((r) => r.collapsed);
        const open = rows[fi - 1].rims.find((x) => !x.copy);
        const jump = Math.abs(rows.at(-1).v - rows[fi - 1].v) || 1;
        const painted = rows.map((r) => ({ ...r }));
        let k = -1;
        for (const ro of v.ro ?? []) {
            if (ro.label !== "reopen") continue;
            const m = v.marks.find((x) => x.n === ro.label);
            for (let i = 0; i < rows.length; i++) if (rows[i].t <= m.t) k = i;
            if (k >= 0) painted[k] = { ...ro, t: rows[k].t };
        }
        if (k < 0) continue;
        const at = (r) => { const h = r.rims.filter((x) => Math.abs(x.x - open.x) < 1 && Math.abs(x.w - open.w) < 1); h.sort((a, b) => b.op - a.op || (a.copy ? 1 : -1)); return h[0] ?? null; };
        const s = painted.map(at);
        const out = [];
        for (let i = k; i < Math.min(s.length, k + 10); i++) {
            const p = s[i - 1], q = s[i];
            if (!p || !q) { out.push("-"); continue; }
            out.push(`${r3(Math.abs(q.s - p.s) / jump)}/${Math.round(rows[i].t - rows[i - 1].t)}`);
        }
        console.log(`${key}: step/frame ms from the hand-off: ${out.join(" ")}`);
    }
}
