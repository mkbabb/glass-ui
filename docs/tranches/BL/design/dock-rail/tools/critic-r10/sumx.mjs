// sumx.mjs <json...> (the round-10 critic): probe-x.mjs's cells, per read. From the page's write (`act`,
// two frames after the reopen), each painted frame's [time of the page's 600 ms animation, its
// playbackRate, the fade's copies]. rev: the frames after reverse() in which the animation still moved
// forward, and how far (ms of its time) it went past where the page reversed it. seek and restart: its
// time in the first painted frame after the write (the page asked for 0) and 150 ms after it, and when
// it finished. The fade's copies last seen, from the jump.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (v.error) { console.log(`${k}: ERROR ${v.error}`); continue; }
        const act = v.marks.find((m) => m.n === "act");
        const reopen = v.marks.find((m) => m.n === "reopen");
        if (!act) { console.log(`${k}: no act`); continue; }
        const rows = v.rows.filter((r) => r.pa && r.t >= act.t);
        const at = v.site?.at ?? {};
        const mode = v.site?.mode;
        let what = "";
        if (mode === "rev") {
            const t0 = at.after?.[1] ?? rows[0]?.pa[1];
            let fwd = 0, most = t0, prev = t0;
            for (const r of rows) { const t = r.pa[1]; if (t == null) continue; if (t > prev + 0.05) fwd++; most = Math.max(most, t); prev = t; }
            const firstBack = rows.find((r, i) => i > 0 && r.pa[1] < rows[i - 1].pa[1] - 0.05);
            what = `reversed at ${t0}; frames still moving forward ${fwd}; furthest ${most} (+${(most - t0).toFixed(1)} ms past the reverse); first frame moving back ${firstBack ? (firstBack.t - act.t).toFixed(1) + " ms after" : "none"}`;
        } else {
            const first = rows.find((r) => r.t > act.t + 0.5) ?? rows[0];
            const later = rows.find((r) => r.t >= act.t + 150);
            const fin = rows.find((r) => r.pa[0] === "finished");
            what = `before ${JSON.stringify(at.before)}, after the write ${JSON.stringify(at.after)}; first painted frame ${first ? `${(first.t - act.t).toFixed(1)} ms after: ${first.pa[1]}` : "-"}; 150 ms after: ${later ? `${later.pa[1]} at ${(later.t - act.t).toFixed(1)} ms` : "-"}; finished ${fin ? (fin.t - act.t).toFixed(1) + " ms after the write" : "not in the trace"}; end ${JSON.stringify(v.site?.pauseEnd)}`;
        }
        console.log(`${k}: reopen ${reopen?.t} ms, the write ${act.t} ms (${at.actBy} ms after the reopen); copies last ${v.copiesUntil}; ${what}`);
        console.log(`   trace ${rows.slice(0, 22).map((r) => `${(r.t - act.t).toFixed(0)}:${r.pa[1]}${r.pa[2] < 0 ? "r" : ""}${r.copies ? "c" : ""}`).join(" ")}`);
    }
}
