// judge.mjs: reads readings/{red,green}[-lift].{chromium,webkit}.json and judges every
// cell again with two corrections to witness.mjs's first judges, then prints one table
// row per row, engine, scheme and width (readings/SUMMARY.md).
//   dip     the strip rests on member 1's own snap position, which an engine may put a
//           few pixels from the members' offset difference on a centred strip (WebKit
//           rests glass's stage 20 px from it on v11.3.0 and on the cure alike): within a
//           tenth of that offset.
//   moving  the frame the strip arrives in may already read rest (its `scrollend` fired
//           before the frame painted), so the travel frames judged are those before it.
// Round 1 (`node judge.mjs`): the lift cells come from the `-lift` films (the 0.75 carry),
// LF-20's from the `-toggle` films (built with it), the rest from the full ones; it writes
// readings/SUMMARY.md. Round 2 (`node judge.mjs r2`): every cell from `red-r2` and `green-r2`,
// and the swap cell on round 1's cure from `r1-swap`, as a third column; it writes
// readings/SUMMARY-r2.md.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = resolve(dirname(fileURLToPath(import.meta.url)), "../readings");
const load = (name) => (existsSync(`${DIR}/${name}`) ? JSON.parse(readFileSync(`${DIR}/${name}`, "utf8")).out : []);

function judge(r) {
    switch (r.cell) {
        case "dip":
            return Math.abs(r.rest - r.goal) <= 0.1 * r.goal && r.active === 1 && r.seats <= 1 && r.inkStep <= 0.4 && (r.hiddenAtSeat ?? 1) <= 0.05;
        case "moving": {
            const after = r.rows.filter((x, i) => i > 0 && x.x !== r.rows[i - 1].x && x.t > 0);
            const travel = after.slice(0, -1).map((x) => x.mv);
            const ok = r.reduce || (travel.length >= 1 && travel.every((x) => x === "true"));
            return r.before.length === 1 && r.before[0] === "false" && r.atRest === "false" && ok && r.active === 1;
        }
        case "coarse": {
            // Round 2's first Chromium film judged a 50 px Button too; the shared touch floor
            // sets a Button's height on a touch screen, so the scale and the glyph are judged.
            const scale = r.read.coarse ? 1.25 : 1;
            return Number(r.read.scale) === scale && Math.abs(r.read.svg - 16 * scale) < 0.5;
        }
        default:
            return r.holds;
    }
}

const R2 = process.argv[2] === "r2";
const ROWS = { toggle: "LF-20", dip: "F-13", moving: "F-16", lift: "F-17", card: "205, LF-27", format: "F-89", glyph: "LF-35", coarse: "G9", select: "G7", swap: "F-17, the lost lift" };
const lines = R2
    ? ["| row | cell | engine | scheme | width | RED (v11.3.0) holds | round 1's cure holds | GREEN holds |", "| --- | --- | --- | --- | --- | --- | --- | --- |"]
    : ["| row | cell | engine | scheme | width | RED holds | GREEN holds |", "| --- | --- | --- | --- | --- | --- | --- |"];
const total = {};
for (const engine of ["chromium", "webkit"]) {
    const pick = (lab) => [...load(`${lab}.${engine}.json`).filter((r) => r.cell !== "lift"), ...load(`${lab}-lift.${engine}.json`), ...load(`${lab}-toggle.${engine}.json`)];
    const red = R2 ? load(`red-r2.${engine}.json`) : pick("red");
    const green = R2 ? load(`green-r2.${engine}.json`) : pick("green");
    const r1 = R2 ? load(`r1-swap.${engine}.json`) : [];
    const key = (r) => `${r.cell}|${r.scheme}|${r.w}`;
    const groups = new Map();
    for (const [lab, rows] of [["red", red], ["green", green], ["r1", r1]])
        for (const r of rows) {
            const k = key(r);
            if (!groups.has(k)) groups.set(k, { cell: r.cell, scheme: r.scheme, w: r.w, red: [0, 0], green: [0, 0], r1: [0, 0] });
            const g = groups.get(k);
            g[lab][0] += judge(r) ? 1 : 0;
            g[lab][1] += 1;
        }
    for (const g of groups.values()) {
        const r1col = R2 ? ` ${g.r1[1] ? `${g.r1[0]} of ${g.r1[1]}` : "not filmed"} |` : "";
        lines.push(`| ${ROWS[g.cell]} | ${g.cell} | ${engine} | ${g.scheme} | ${g.w} | ${g.red[0]} of ${g.red[1]} |${r1col} ${g.green[0]} of ${g.green[1]} |`);
        const t = (total[`${engine}`] ??= { red: [0, 0], green: [0, 0] });
        for (const lab of ["red", "green"]) for (const i of [0, 1]) t[lab][i] += g[lab][i];
    }
}
lines.push("");
for (const [engine, t] of Object.entries(total)) lines.push(`${engine}: RED ${t.red[0]} of ${t.red[1]} hold, GREEN ${t.green[0]} of ${t.green[1]}.`);
writeFileSync(`${DIR}/${R2 ? "SUMMARY-r2.md" : "SUMMARY.md"}`, `# The films${R2 ? ", round 2" : ""}, judged (tools/judge.mjs)\n\n${lines.join("\n")}\n`);
console.log(lines.join("\n"));
