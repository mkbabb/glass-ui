// rj8sum.mjs <json...>: the round-8 critic's sum of the rj8 cells. Per painted frame and per place
// (the open box, the folded box), what that place draws: of the rims there (the real one and any
// copy), the strongest, its drawn value and strength. The frame a scripted change is made in
// (the reopen, the close again) paints what the ResizeObserver read after it (`ro`), not the
// sampler's row read before it in that frame, so `ro` stands in for that row. Each step as a share
// of the jump: the hand-off frame's, and the largest over the frames after it, both where the
// place shows (strength over 0.05 on both sides of the step).
import { readFileSync } from "node:fs";
const r3 = (x) => (x == null ? null : +(+x).toFixed(3));
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version})`);
    for (const [key, v] of Object.entries(j.cells)) {
        if (!v.rows) { console.log(key, v.error ?? "no rows"); continue; }
        const rows = v.rows.map((r) => ({ ...r }));
        const fi = rows.findIndex((r) => r.collapsed);
        const realOf = (r) => r.rims.find((x) => !x.copy);
        const open = realOf(rows[fi - 1]), fold = realOf(rows[fi]);
        const jump = Math.abs(rows.at(-1).v - rows[fi - 1].v) || 1;
        // painted series: a change's own frame paints its ro read
        const painted = rows.map((r) => ({ ...r, src: "row" }));
        const changes = [];
        for (const ro of v.ro ?? []) {
            const m = v.marks.find((x) => x.n === ro.label);
            let k = -1;
            for (let i = 0; i < rows.length; i++) if (rows[i].t <= m.t) k = i;
            if (k >= 0) { painted[k] = { ...ro, src: "ro:" + ro.label }; changes.push({ label: ro.label, k, post: (v.post ?? []).find((p) => p.label === ro.label) }); }
        }
        const at = (r, box) => {
            const here = r.rims.filter((x) => Math.abs(x.x - box.x) < 1 && Math.abs(x.w - box.w) < 1);
            if (!here.length) return null;
            here.sort((a, b) => b.op - a.op || (a.copy ? 1 : -1));
            return here[0];
        };
        console.log(`${key}: jump ${r3(jump)}; fold at ${rows[fi].t} ms; marks ${v.marks.map((m) => `${m.n}@${m.t}`).join(" ")}`);
        for (const [name, box] of [["open box", open], ["folded box", fold]]) {
            const series = painted.map((r) => { const e = at(r, box); return { t: r.t, src: r.src, e }; });
            const line = series.slice(Math.max(0, fi - 1), fi + 16).map((x) => `${x.e ? `${r3(x.e.s)}@${r3(x.e.op)}${x.e.copy ? "c" : ""}` : "-"}${x.src !== "row" ? "*" : ""}`).join(" ");
            console.log(`  ${name}: ${line}`);
            for (const c of changes) {
                const a = series[c.k - 1].e, b = series[c.k].e;
                const hand = a && b ? r3(Math.abs(b.s - a.s) / jump) : null;
                let most = 0, mostAt = null;
                for (let i = c.k + 1; i < Math.min(series.length, c.k + 10); i++) {
                    const p = series[i - 1].e, q = series[i].e;
                    if (!p || !q || Math.min(p.op, q.op) <= 0.05) continue;
                    const d = Math.abs(q.s - p.s) / jump;
                    if (d > most) { most = d; mostAt = series[i].t; }
                }
                const postE = c.post ? at(c.post, box) : null;
                console.log(`    ${c.label} (frame ${series[c.k].t} ms, next ${series[c.k + 1]?.t} ms): hand-off step ${hand} at ${r3(b?.op)} (${a ? (a.copy ? "copy" : "real") : "-"} -> ${b ? (b.copy ? "copy" : "real") : "-"}); largest step in the 9 frames after ${r3(most)} at ${mostAt} ms; post reads ${postE ? `${r3(postE.s)}@${r3(postE.op)}` : "-"} against ro ${b ? `${r3(b.s)}@${r3(b.op)}` : "-"}; copies at ro ${painted[c.k].copies}, at post ${c.post?.copies}`);
            }
        }
    }
}
