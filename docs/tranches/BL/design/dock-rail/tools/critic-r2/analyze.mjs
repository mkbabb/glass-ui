// analyze.mjs <probe.json>: the critic's figures from probe.mjs's frames.
//   rim cells: "behind" is the largest gap, in % of the sweep, between the value the rim
//   was given and the fraction its fill and its stroke draw, from the first scroll frame
//   to the page's last; "runs on" is the time from the page's last scroll frame to the
//   ring's last frame that moves by more than 0.05 % of the sweep.
//   pdock: per posture change, the largest one-frame move of each persistent seat and of
//   the rim's stroke box while it shows (opacity above 0.05), and the plate's copies.
//   Then the site seat's opacity through its own 144 ms fade: the largest one-frame share.
import { readFileSync } from "node:fs";

const d = JSON.parse(readFileSync(process.argv[2], "utf8"));
const f3 = (x) => (x == null ? "-" : (+x).toFixed(3));
console.log(`${d.engine} ${d.version}`);

function rimFigures(rec, from = "notches", to = "notches-end") {
    const rows = rec.rows.filter((r) => !r.err);
    const t0 = rec.marks.find((m) => m.n === from)?.t ?? 0;
    const tEnd = rec.marks.find((m) => m.n === to)?.t ?? Infinity;
    const live = rows.filter((r) => r.t >= t0);
    let lastScroll = live[0];
    for (let i = 1; i < live.length; i++) if (live[i].y !== live[i - 1].y) lastScroll = live[i];
    let behind = 0;
    for (const r of live) {
        if (r.t > lastScroll.t) break;
        behind = Math.max(behind, Math.abs(r.given - r.fill), Math.abs(r.given - r.stroke));
    }
    let lastMove = lastScroll;
    const after = live.filter((r) => r.t >= lastScroll.t);
    for (let i = 1; i < after.length; i++) {
        if (Math.abs(after[i].fill - after[i - 1].fill) > 0.0005 || Math.abs(after[i].stroke - after[i - 1].stroke) > 0.0005) lastMove = after[i];
    }
    const steps = [];
    for (let i = 1; i < live.length; i++) if (live[i].y !== live[i - 1].y) steps.push(+(100 * (live[i].given - live[i - 1].given)).toFixed(2));
    const frames = live.filter((r) => r.t <= lastScroll.t + 300).map((r) => r.t);
    let longest = 0;
    for (let i = 1; i < frames.length; i++) longest = Math.max(longest, frames[i] - frames[i - 1]);
    return { behind: +(100 * behind).toFixed(3), runsOn: +(lastMove.t - lastScroll.t).toFixed(1), steps, longest: +longest.toFixed(1), tEnd };
}

for (const [key, rec] of Object.entries(d.out)) {
    const [cell] = key.split("/");
    if (cell === "rimshort") {
        for (const [h, r] of Object.entries(rec)) {
            const f = rimFigures(r);
            console.log(`${key} ${h}: behind ${f.behind} %, runs on ${f.runsOn} ms, steps (% of sweep) ${f.steps.slice(0, 4).join(" ")} ..., longest frame ${f.longest} ms${r.errs?.length ? " ERR " + r.errs : ""}`);
        }
    } else if (cell === "flick") {
        const f = rimFigures(rec, "flick", "flick-end");
        console.log(`${key}: behind ${f.behind} %, runs on ${f.runsOn} ms, steps ${f.steps.join(" ")}, longest frame ${f.longest} ms${rec.errs?.length ? " ERR " + rec.errs : ""}`);
    } else if (cell === "pdock") {
        const rows = rec.rows.filter((r) => !r.err);
        if (rec.rows.some((r) => r.err)) console.log(key, "row errors", rec.rows.find((r) => r.err).err);
        const at = (n) => rec.marks.find((m) => m.n === n).t;
        for (const [name, a, b] of [["open", at("open"), at("fade")], ["close", at("close"), Infinity]]) {
            const w = rows.filter((r) => r.t >= a - 20 && r.t < b);
            const move = (k, ko) => {
                let m = 0, total = 0;
                for (let i = 1; i < w.length; i++) {
                    const p = w[i - 1][k], q = w[i][k];
                    if (!p || !q) continue;
                    const dx = Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1]), Math.abs(q[0] + q[2] - p[0] - p[2]));
                    total += dx;
                    const o = ko ? Math.min(w[i - 1][ko], w[i][ko]) : 1;
                    if (o > 0.05) m = Math.max(m, dx);
                }
                return { m: +m.toFixed(1), total: +total.toFixed(1) };
            };
            const copies = Math.max(...w.map((r) => r.plates.filter((p) => p.copy).length));
            const ps = move("ps", "pso"), pe = move("pe", "peo"), rim = move("rim", "rimo"), root = move("root");
            console.log(`${key} ${name}: root's edge moves ${root.total} px in all, at most ${root.m} px in a frame; while shown, the leading persistent seat moves at most ${ps.m} px in a frame (of ${ps.total}), the trailing ${pe.m} px (of ${pe.total}), the rim's stroke box ${rim.m} px (of ${rim.total}); plate copies up to ${copies}`);
        }
        const w = rows.filter((r) => r.t >= at("fade") && r.t < at("close"));
        const o0 = w[0].site, o1 = w[w.length - 1].site;
        let share = 0;
        for (let i = 1; i < w.length; i++) share = Math.max(share, Math.abs(w[i].site - w[i - 1].site) / Math.max(1e-9, Math.abs(o1 - o0)));
        console.log(`${key} site fade: opacity ${o0} -> ${o1}, the most of it in one frame ${f3(share)}, transition-property "${w[0].siteTr}"`);
    } else if (cell === "trig") {
        console.log(`${key}: rest ${rec.rest.bg} | hover ${rec.hover.bg} | pressed ${rec.press.bg} scale ${rec.press.scale} active ${rec.press.active}`);
    }
}
