// sitesum10.mjs <json...> (round 10, the round-9 critic's sitesum9.mjs with the css cell's hold time): the site cells of probe-s.mjs, per read: the reopen's
// time after the jump, when the fade's copies were last seen, and the site's animations as the page
// left them (css: playState and time of the trailing seat's loop and the leading seat's once-through
// at 700 and 800 ms after the reopen, the page having paused both at 400 ms; fin: the finish events
// and finished promises counted, and its state in the reopen's task; pause: its state at the end,
// the page having paused it two frames after the reopen).
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (v.error) { console.log(`${k}: ERROR ${v.error}`); continue; }
        const s = v.site ?? {};
        const reopen = v.marks?.find((m) => m.n === "reopen")?.t;
        let what = "";
        if (s.mode === "css") what = `paused by the page's stylesheet at ${s.at?.holdBy ?? 400} ms after the reopen; loop ${JSON.stringify(s.at?.r700?.[0])} -> ${JSON.stringify(s.at?.r800?.[0])}; once ${JSON.stringify(s.at?.r700?.[1])} -> ${JSON.stringify(s.at?.r800?.[1])}`;
        if (s.mode === "fin") what = `finish events ${s.fin?.events}, finished promises ${s.fin?.promises}; at the reopen ${JSON.stringify(s.at?.reopen)}; end ${JSON.stringify(s.finEnd)}`;
        if (s.mode === "pause") what = `paused by the page at ${s.at?.pausedBy} ms after the reopen, then ${JSON.stringify(s.at?.pauseCalled)}; end ${JSON.stringify(s.pauseEnd)}`;
        if (!s.mode && s.paused) what = `paused one ${JSON.stringify(s.paused)}; 600 ms one ${JSON.stringify(s.running)} finished at ${s.runEnd}`;
        console.log(`${k}: reopen ${reopen} ms; copies last ${v.copiesUntil}; ${what}`);
    }
}
