// sum.mjs <json...>: the round-6 critic's figures from probe.mjs and tools/r4/probe-c.mjs output.
// fold reads: per read, the largest one-frame step of each face's painted strength (face0 is the
// run, the face a fold takes away; face1 the folded face), of every other faded part (the copies
// and the held overlap; the real seat and rim swap 0/1 at their new place in the first frame and
// are left out, as the record does), the leaving face's strength the frame before it hides, the
// first frame, the overlap's lowest strength, and the frame gaps.
import { readFileSync } from "node:fs";
const r3 = (x) => (x == null ? x : +(+x).toFixed(3));
for (const f of process.argv.slice(2)) {
    let j;
    try { j = JSON.parse(readFileSync(f, "utf8")); } catch (e) { console.log(`== ${f.split("/").pop()}: unreadable (${e.message})`); continue; }
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    const worst = {};
    for (const [k, v] of Object.entries(j.cells ?? {})) {
        if (v?.error) { console.log(`${k}: ERROR ${String(v.error).slice(0, 160)}`); continue; }
        if (/\/fold[^/]*\/\d+$/.test(k)) {
            const p = v.parts ?? {};
            const other = Math.max(...Object.entries(p).filter(([n]) => !["seat", "rim", "plate", "face0", "face1"].includes(n)).map(([, [d]]) => d));
            const tr = v.trace ?? [];
            const hides = [];
            for (let i = 1; i < tr.length; i++) for (const fi of [0, 1]) if (tr[i][8]?.[fi] === "h" && tr[i - 1][8]?.[fi] === "v") hides.push(`face${fi} ${r3(tr[i - 1][7][fi])}->hidden @${tr[i][0]}`);
            const ff = v.firstFrame ?? {};
            const kind = k.split("/")[1];
            (worst[kind] ??= []).push([p.face0?.[0], p.face1?.[0], other]);
            console.log(`${k}: fold @${v.foldFrameAfterWheel}${v.reopenAt != null ? ` reopen @${v.reopenAt}` : ""}; gaps ${v.frameGapsAroundFold.join(" ")}; face0 ${p.face0?.join("@")} face1 ${p.face1?.join("@")} other ${other}; hold lowest ${v.holdLowest}; ${hides.join(", ") || "no hide in trace"}; first: seat ${ff.seat}/${ff.seatCopy} glass ${JSON.stringify(ff.glass)} faces ${JSON.stringify(ff.faces)}; move-shown ${v.seatMoveWhileShown}${v.places ? `; per place ${JSON.stringify(v.places)}` : ""}`);
            if (process.env.TRACE && k.includes(process.env.TRACE)) for (const r of tr) console.log("   ", JSON.stringify(r));
        } else if (k.includes("/kfade/")) {
            for (const [name, x] of Object.entries(v)) console.log(`${k} ${name}: worst ${x.worst}; hold lowest ${x.holdLowest}; width one frame ${x.widthOneFrame} of ${x.widthChange}; gaps ${x.gaps?.join(" ")}; first faces ${JSON.stringify(x.first?.faces)}`);
        } else if (k.includes("/rimx/")) {
            console.log(`${k}: change ${v.change}%; largest frame share ${v.largestFrameShare}; behind ${v.behind}% (after first ${v.behindAfterFirst}%); runs on ${v.runsOn} ms`);
        } else if (k.includes("/rjump/")) {
            const o = v.oldBoxFirstFrame;
            console.log(`${k}: value ${v.valueChange} in the frame ${v.jumpAfter} ms on; the old box before: stroke ${v.oldBoxBefore.s} at ${v.oldBoxBefore.op}; the old box in the first frame: ${o ? `${o.who}, stroke ${o.s} at ${o.op}` : "nothing there"}; its stroke step ${v.oldBoxStrokeStepInFirstFrame}; the real rim in the first frame: stroke ${v.realFirstFrame?.s} at ${v.realFirstFrame?.op}, x ${v.realFirstFrame?.x} w ${v.realFirstFrame?.w} (was x ${v.oldBoxBefore.x} w ${v.oldBoxBefore.w}); real largest stroke step ${v.realLargestStrokeStep}`);
            if (process.env.TRACE && k.includes(process.env.TRACE)) for (const r of v.trace) console.log("   ", JSON.stringify(r));
        } else if (k.includes("/chev/")) {
            console.log(`${k}: ${v.transition.property} ${v.transition.duration}; open ${v.open.most} over ${v.open.framesMoving}; close ${v.close.most} over ${v.close.framesMoving}; listOpened ${v.listOpened}`);
        } else if (k.includes("/trig/")) {
            console.log(`${k}: ${Object.entries(v).map(([n, x]) => `${n} moves ${x.moves} px over ${x.frames} frames, scale down to ${x.minScale}`).join("; ")}`);
        } else if (/\/(run|focus|kfocus)\//.test(k) || k.endsWith("/veil")) {
            console.log(k, JSON.stringify(v).slice(0, 600));
        } else console.log(k, JSON.stringify(v).slice(0, 420));
    }
    for (const [kind, rows] of Object.entries(worst)) {
        const col = (i) => Math.max(...rows.map((r) => r[i] ?? 0));
        console.log(`  ${kind}: ${rows.length} reads; worst face0 ${r3(col(0))}, face1 ${r3(col(1))}, other ${r3(col(2))}`);
    }
}
