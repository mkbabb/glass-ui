// sitesum.mjs <json...>: the rj8-site cells (probe-p.mjs): where the site's paused animation and its
// running 600 ms one stand at the cell's end, when the running one finished, and the last frame the
// fade's copies were in the page (ms from the jump; the fold comes in the jump's first frame).
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version})`);
    for (const [key, v] of Object.entries(j.cells)) {
        if (!v.site) { console.log(key, v.error ?? "no site read"); continue; }
        const s = v.site;
        const fold = v.rows.find((r) => r.collapsed)?.t;
        console.log(`${key}: fold ${fold} ms; reopen ${v.marks.find((m) => m.n === "reopen")?.t ?? "none"} ms; paused one (set at 300 of 1000 ms) ends ${s.paused[0]} at ${s.paused[1] == null ? null : Math.round(s.paused[1])} ms; running one (600 ms from ${s.runStart} ms) ${s.running[0]}, finished at ${s.runEnd} ms; the fade's copies last seen ${v.copiesUntil} ms`);
    }
}
