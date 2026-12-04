// summary.mjs <readings.json>: one line per cell and label, the fields round 5's tables use.
import { readFileSync } from "node:fs";
const r = JSON.parse(readFileSync(process.argv[2], "utf8"));
console.log(r.engine, r.version);
const keys = ["paintsAfterPick", "lastPaintMs", "framesBeforePause", "paintsAfterPause", "framesBeforeHide", "paintsAfterReturn", "paintsAfterChange", "framesMoving", "largestStep", "largestStepOfPath", "path", "bodyMotionMax", "heldGapMedianMs", "heldGapMaxMs", "lastMovingMs", "longTasks", "longTaskMs", "largestStepWhileMoving", "largestStepWhileStill", "leftOfChord", "restToPlay"];
for (const [k, v] of Object.entries(r.cells)) {
    const o = {};
    for (const x of keys) if (v[x] !== undefined) o[x] = typeof v[x] === "number" ? +v[x].toFixed(4) : v[x];
    console.log(k, JSON.stringify(o), v.status?.last?.engine ?? "", `errors ${(v.errors ?? []).length}`, v.failed ?? "");
}
