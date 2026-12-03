// sum.mjs <json...>: the round-5 critic's figures from probe.mjs output, one line per read.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (v.error) { console.log(k, "ERROR", v.error.slice(0, 160)); continue; }
        if (k.includes("/fold/")) {
            const parts = Object.entries(v.parts ?? {}).filter(([p]) => p !== "plate").map(([p, [d, g]]) => `${p} ${d}@${g}`).join(", ");
            const ff = v.firstFrame ?? {};
            const worst = Math.max(...Object.entries(v.parts ?? {}).filter(([p]) => p !== "plate").map(([, [d]]) => d));
            console.log(`${k}: fold ${v.foldFrameAfterWheel} ms after wheel; gaps ${v.frameGapsAroundFold.join(" ")}; worst ${worst}; first frame seat ${ff.seat} copy ${ff.seatCopy} glass ${JSON.stringify(ff.glass)} edge ${JSON.stringify(ff.edge)} hold ${ff.hold} rim ${ff.rim} rimCopy ${ff.rimCopy} faces ${JSON.stringify(ff.faces)}; move-shown ${v.seatMoveWhileShown}; copies ${v.copiesMost}\n    ${parts}`);
        } else if (k.includes("/chev/")) {
            console.log(`${k}: ${v.transition.property} ${v.transition.duration}; open ${v.open.most} over ${v.open.framesMoving}; close ${v.close.most} over ${v.close.framesMoving}; listOpened ${v.listOpened}`);
        } else if (k.includes("/rimx/")) {
            console.log(`${k}: change ${v.change}%; largest frame share ${v.largestFrameShare}; behind ${v.behind}% (after first ${v.behindAfterFirst}%); runs on ${v.runsOn} ms`);
        } else console.log(k, JSON.stringify(v).slice(0, 300));
    }
}
