// sumh.mjs <json...> (round 11): probe-xh.mjs's hold cells, per read. At the open box (the seat's place
// before the fold, where it comes back), the time the copy there held of the page's animation in the
// last painted frame before the reopen, and the real seat's time in the reopen's painted frame (the
// first painted after the reopen's mark): the step the animation makes at the hand-off, in ms of its
// time and in px of its 6 px travel. Also the time from the fold's painted frame to the reopen, and
// the animation's time in the frame before the fold, and the seat's time over the 3 painted frames after
// the reopen's (the page's clock, which the copy does not carry).
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (v.error) { console.log(`${k}: ERROR ${v.error}`); continue; }
        const rows = v.rows.filter((r) => r.pa);
        const reopen = v.marks.find((m) => m.n === "reopen");
        const fi = rows.findIndex((r) => r.collapsed);
        const dur = /lead|late/.test(f) ? 3000 : 600;
        const ki = rows.findIndex((r) => r.t > reopen.t);
        const before = rows[ki - 1], at = rows[ki];
        const openX = at?.pl;
        const near = (x) => x != null && openX != null && Math.abs(x - openX) < 1;
        const copy = before?.ca?.find((c) => near(c[0]));
        const step = copy && at ? +(at.pa[1] - copy[1]).toFixed(1) : null;
        const tr = rows.slice(Math.max(0, fi - 1), ki + 4).map((r) => `${r.t}${r.collapsed ? "C" : "E"}:${r.pa[1]}@${r.pl}${r.ca?.length ? "[" + r.ca.map((c) => `${c[1]}@${c[0]}`).join(",") + "]" : ""}`).join(" ");
        console.log(`${k}: fold painted ${rows[fi]?.t} ms, reopen ${reopen?.t} ms (${(reopen.t - rows[fi].t).toFixed(1)} after the fold's frame); before the fold ${rows[fi - 1]?.pa[1]}; ` +
            `copy at the open box before the reopen ${copy ? copy[1] : "none"}; the seat in the reopen's frame ${at?.pa[1]} at ${at?.pl}; step ${step == null ? "-" : `${step} ms, ${(6 * step / dur).toFixed(3)} px`}; ` +
            `the seat's time over the next 3 painted frames ${rows.slice(ki + 1, ki + 4).map((r) => r.pa[1]).join(", ")}`);
        console.log(`   trace ${tr}`);
    }
}
