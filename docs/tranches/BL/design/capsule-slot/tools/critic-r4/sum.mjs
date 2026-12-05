// sum.mjs <engine.json>: the critic's round-3 figures from one run's readings.
import { readFileSync } from "node:fs";
const o = JSON.parse(readFileSync(process.argv[2], "utf8"));
const keys = Object.keys(o).filter((k) => typeof o[k] === "object" && !Array.isArray(o[k]));
const pick = (pre) => keys.filter((k) => k.startsWith(pre));
const errs = keys.filter((k) => o[k]?.error);
console.log("engine", o.engine, "at", o.at, "cells", keys.length, "errors", errs.length, errs.map((k) => `${k}: ${o[k].error.slice(0, 160)}`));
// ident
for (const k of pick("ident")) console.log(k, `differing ${o[k].differing}/${o[k].frames} distinct ${o[k].distinctFrames} morph ${o[k].morphingFrames} fade ${o[k].fadeFrames}`);
// phases: worst checks and largest step share across all series
let worst = {}, share = 0, shareAt = "", seamRest = new Set(), travel = {};
for (const k of pick("phases")) for (const dir of Object.keys(o[k]).filter((d) => o[k][d] && typeof o[k][d] === "object" && "worst" in o[k][d])) {
    const p = o[k][dir]; if (!p || p.error) { console.log(k, dir, p?.error); continue; }
    for (const [n, v] of Object.entries(p.worst)) worst[n] = Math.max(worst[n] ?? 0, v);
    for (const [n, s] of Object.entries(p.steps)) if (s?.share != null && s.share > share) { share = s.share; shareAt = `${k} ${dir} ${n}`; }
    if (p.runVsMain?.share != null && p.runVsMain.share > share) { share = p.runVsMain.share; shareAt = `${k} ${dir} runVsMain`; }
    seamRest.add(p.checks.seamRest);
    travel[`${k} ${dir}`] = p.capsuleTravel;
    const bad = Object.entries(p.checks).filter(([n, v]) => n !== "seamRest" && v);
    if (bad.length) console.log("phases checks", k, dir, JSON.stringify(bad));
}
if (pick("phases").length) console.log("phases worst", JSON.stringify(worst), "largest step share", share, shareAt, "seamRest", [...seamRest], "capsule travel", JSON.stringify(travel));
for (const k of [...pick("rm"), ...pick("press"), ...pick("presstap"), ...pick("restcap"), ...pick("keys"), ...pick("pad"), ...pick("leave"), ...pick("stage"), ...pick("twin"), ...pick("realrule")])
    console.log(k, JSON.stringify(o[k]).slice(0, 1400));
for (const k of pick("veil")) console.log(k, JSON.stringify(o[k]).slice(0, 2400));
