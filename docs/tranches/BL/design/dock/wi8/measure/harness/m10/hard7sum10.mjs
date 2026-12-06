// hard7sum10.mjs <tag>...: MEASURE-10 part H3 (RU-129). Per build and cell, at 1x and over the five 4x runs: hard cell
// 7's two clauses (any of the first three frames over twice the rest's median; the arm's forced style recalculations
// against 1) per morph (unfold by hover, fold by a press outside), beside the layout-count clause (the trigger frame's
// layouts over its bound) and "none under a script stack in the two frames after".
import { readFileSync } from "node:fs";
const L = new URL("../../logs/", import.meta.url);
for (const tag of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(new URL(`m10-cost.${tag}.chromium.json`, L), "utf8"));
    console.log(`== ${tag} (${d.renderer})`);
    const cells = {};
    for (const [k, v] of Object.entries(d)) {
        if (!Array.isArray(v.triggerFrames)) continue;
        const [cell, rate] = k.split("@");
        const r = rate.startsWith("4x") ? "4x" : "1x";
        v.triggerFrames.forEach((t, i) => {
            const m = i === 0 ? "unfold" : "fold";
            const c = ((cells[`${cell} ${r}`] ??= {})[m] ??= { n: 0, hitch: 0, armOver: 0, armForced: [], headMax: [], tailMed: [], countOver: 0, afterForced: 0 });
            c.n++; if (t.hard7.hitch) c.hitch++; if (t.hard7.armOver) c.armOver++;
            c.armForced.push(t.hard7.armStyleForced); c.headMax.push(t.hard7.headMax); c.tailMed.push(t.hard7.tailMedian);
            if (t.over) c.countOver++; c.afterForced += t.afterForced;
        });
    }
    // per rate: the restated clause's two parts, the layout-count clause (RULINGS-8's: the trigger frame over RU-74's
    // bound; none forced in the two frames after; the landing frame and two after), and the rest clause
    for (const r of ["1x", "4x"]) {
        const tf = Object.entries(d).filter(([k, v]) => Array.isArray(v.triggerFrames) && (r === "1x" ? k.endsWith("@1x") : k.includes("@4x")));
        const ts = tf.flatMap(([, v]) => v.triggerFrames);
        const after = {};
        for (const t of ts) for (const f of t.after) for (const st of f.forcedStacks) { const top = st.split(" < ")[0].replace(/-[A-Za-z0-9_]{8}\.js/, ".js"); after[top] = (after[top] ?? 0) + 1; }
        const land = tf.reduce((n, [, v]) => n + (v.landingForced ?? 0), 0), lands = tf.reduce((n, [, v]) => n + (v.landings?.length ?? 0), 0);
        const rest = tf.filter(([, v]) => v.rest && (v.rest.rafCalls || v.rest.mutations || v.rest.runningAnimations)).length;
        console.log(`  ${r}: ${ts.length} morphs | restated: hitch ${ts.filter((t) => t.hard7.hitch).length}, arm over one ${ts.filter((t) => t.hard7.armOver).length} -> ${ts.some((t) => t.hard7.fail) ? "RED" : "GREEN"} | layout count: trigger frames over the bound ${ts.filter((t) => t.over).length}, forced in the two frames after ${ts.reduce((n, t) => n + t.afterForced, 0)} ${JSON.stringify(after)}, landings ${lands} with ${land} forced | rest: ${rest} of ${tf.length} cells moving`);
    }
    for (const [cell, ms] of Object.entries(cells))
        for (const [m, c] of Object.entries(ms))
            console.log(`${cell.padEnd(30)} ${m.padEnd(6)} hard7 ${c.hitch || c.armOver ? "RED" : "GREEN"} (hitch ${c.hitch}/${c.n}, arm over ${c.armOver}/${c.n}, arm forced ${c.armForced.join(",")}, head max ${c.headMax.join(",")} vs 2 x ${c.tailMed.join(",")}) | layout count over ${c.countOver}/${c.n} | forced in the two frames after ${c.afterForced}`);
}
