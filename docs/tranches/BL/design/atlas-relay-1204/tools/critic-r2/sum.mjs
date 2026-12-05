// sum.mjs <reading.json>: one line per cell.
import { readFileSync } from "node:fs";
const r = JSON.parse(readFileSync(process.argv[2], "utf8"));
console.log(r.engine, r.when);
for (const c of r.cells) {
    const k = `${c.label.padEnd(6)} ${c.scene.padEnd(5)} ${(c.variant ?? "").padEnd(22)} ${(c.path ?? c.mode ?? "").padEnd(7)}${c.path ? (c.mode ?? "").padEnd(7) : ""}`;
    if (c.error) { console.log(k, "ERROR", c.error.slice(0, 120)); continue; }
    if (c.scene === "dock") console.log(k, `moved ${c.enlargeMoved}/${c.tableMoved} step ${c.maxStep} w ${c.width} max ${c.widthMax} opened ${c.opened} errs ${c.errs}`);
    else if (c.scene === "sweep") console.log(k, `natural ${c.natural} jumps ${c.jumps.map((j) => `${j.from}->${j.to} ${j.fits.map(Number).join("")} ${j.seat1Step}`).join("; ")} errs ${c.errs}`);
    else if (c.scene === "film") console.log(k, `seat1 ${c.seat1.step}@${c.seat1.at} run ${c.run.step} enlarge ${c.enlarge.step} flips ${c.flips.map((f) => `${f.t}:${Number(f.fits)} ${f.seat1.join(">")}`).join("; ")} errs ${c.errs}`);
    else if (c.scene === "seamfit") console.log(k, `s${c.scale} dx${c.dx} fits ${c.fits} room ${(c.runL - c.enlargeR).toFixed(3)} points ${c.points.map((p) => p[1]).join(",")} hits ${c.hits.map((h) => h[0][0] + ":" + h[1]).join(",")}`);
    else console.log(k, `fits ${c.fits.map(Number).join("")} seat1 ${c.seat1.join(",")} step ${c.seat1Step.step} errs ${JSON.stringify(c.errs)}`);
}
