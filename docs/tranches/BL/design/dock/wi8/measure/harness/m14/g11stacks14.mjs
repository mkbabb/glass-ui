// g11stacks14.mjs: MEASURE-14 part H.4 (RU-391 as amended R13-7). m10/g11stacks10.mjs reading m14/cost14.mjs's logs
// (logs/m14-cost.<tag>.chromium.json), with each trigger frame's duration and whether a frame dropped printed beside its
// count. Its header follows.
// g11stacks10.mjs <tag> <dist-dir> [rate] [all]: MEASURE-10 part H3 (RU-129). Each trigger frame at <rate> (default 1x)
// whose layouts are over the bound or that has a forced layout in the two frames after (every one with `all`), with every layout's stack mapped to
// source (m10/mapstack10.mjs); and the arm's forced style recalculations of every morph, mapped.
import { readFileSync } from "node:fs";
import { mapStack } from "../m10/mapstack10.mjs";
const [tag, dist, rate = "1x", all] = process.argv.slice(2);
const d = JSON.parse(readFileSync(new URL(`../../logs/m14-cost.${tag}.chromium.json`, import.meta.url), "utf8"));
const arm = {};
for (const [k, v] of Object.entries(d)) {
    if (!Array.isArray(v.triggerFrames)) continue;
    v.triggerFrames.forEach((t, i) => {
        for (const s of t.hard7.armStyleStacks) { const m = mapStack(dist, s).split(" < ").slice(0, 2).join(" < "); const key = `${i === 0 ? "unfold" : "fold"}: ${m}`; arm[key] = (arm[key] ?? 0) + 1; }
        if (!k.endsWith(`@${rate}`) && !(rate === "4x" && k.includes("@4x"))) return;
        if (!all && !t.over && !t.afterForced) return;
        console.log(`${k} ${i === 0 ? "unfold" : "fold"}: ${t.layouts} layouts (bound ${t.bound}${t.over ? ", OVER" : ""}), ${t.afterForced} forced in the two frames after; the frame ${t.frameMs} ms${t.dropped ? " (a frame DROPPED" + (t.droppedEvents ? `, ${t.droppedEvents} DroppedFrame event(s)` : "") + ")" : ", none dropped"}`);
        for (const s of t.stacks) { const [by, rest] = [s.split(": ")[0], s.slice(s.indexOf(": ") + 2)]; const st = rest.replace(/ \[[^\]]*\]$/, ""); console.log(`    ${by}: ${st === "(no stack)" ? st : mapStack(dist, st).split(" < ").slice(0, 3).join(" < ")} ${rest.match(/\[[^\]]*\]$/)?.[0] ?? ""}`); }
        t.after.forEach((f, j) => f.forcedStacks.forEach((s) => console.log(`    after +${j + 1}: ${mapStack(dist, s).split(" < ").slice(0, 3).join(" < ")}`)));
    });
}
console.log("arm forced style recalculations (all cells and rates):");
for (const [k, n] of Object.entries(arm).sort((p, q) => q[1] - p[1])) console.log(`  ${n} × ${k}`);
