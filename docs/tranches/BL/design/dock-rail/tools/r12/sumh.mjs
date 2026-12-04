// sumh.mjs <json...> (round 12, round 11's with two fields more and the busy cells' length): probe-xh.mjs's
// hold cells, per read. At the open box (the seat's place before the fold, where it comes back), the time
// the copy there showed of the page's animation in the last frame before the reopen, against the page's
// own time in that frame (how far the copy is behind the page), and the real seat's time in the reopen's
// frame (the first read after the reopen's mark): the step the animation makes at the hand-off, in ms of
// its time and in px of its 6 px travel, beside the page's own advance over that frame (what the page's
// clock carried its animation from the frame before to the reopen's) and that frame's length as read.
// The step is the copy's lag behind the page plus the page's own advance. Also the time from the fold's frame
// to the reopen, the animation's time in the frame before the fold, and the seat's time over the 3
// frames after the reopen's. The animation is 3000 ms long in the lead, late and busy cells, else 600.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (v.error) { console.log(`${k}: ERROR ${v.error}`); continue; }
        const rows = v.rows.filter((r) => r.pa);
        const reopen = v.marks.find((m) => m.n === "reopen");
        const fi = rows.findIndex((r) => r.collapsed);
        const dur = /lead|late|busy/.test(f) ? 3000 : 600;
        const ki = rows.findIndex((r) => r.t > reopen.t);
        const before = rows[ki - 1], at = rows[ki];
        const openX = at?.pl;
        const near = (x) => x != null && openX != null && Math.abs(x - openX) < 1;
        const copy = before?.ca?.find((c) => near(c[0]));
        const step = copy && at ? +(at.pa[1] - copy[1]).toFixed(1) : null;
        const behind = copy && before ? +(before.pa[1] - copy[1]).toFixed(1) : null;
        const gap = at && before ? +(at.t - before.t).toFixed(1) : null;
        const advance = at && before ? +(at.pa[1] - before.pa[1]).toFixed(1) : null;
        const tr = rows.slice(Math.max(0, fi - 1), ki + 4).map((r) => `${r.t}${r.collapsed ? "C" : "E"}:${r.pa[1]}@${r.pl}${r.ca?.length ? "[" + r.ca.map((c) => `${c[1]}@${c[0]}`).join(",") + "]" : ""}`).join(" ");
        console.log(`${k}: fold ${rows[fi]?.t} ms, reopen ${reopen?.t} ms (${(reopen.t - rows[fi].t).toFixed(1)} after the fold's frame); before the fold ${rows[fi - 1]?.pa[1]}; ` +
            `the frame before the reopen: the page ${before?.pa[1]}, the copy at the open box ${copy ? copy[1] : "none"} (behind by ${behind ?? "-"}); the seat in the reopen's frame ${at?.pa[1]} at ${at?.pl}; ` +
            `step ${step == null ? "-" : `${step} ms, ${(6 * step / dur).toFixed(3)} px`}; the page's own advance over that frame ${advance} ms, in a frame read ${gap} ms after the one before; ` +
            `the seat over the next 3 frames ${rows.slice(ki + 1, ki + 4).map((r) => r.pa[1]).join(", ")}`);
        console.log(`   trace ${tr}`);
    }
}
