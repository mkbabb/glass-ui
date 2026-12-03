// sum.mjs <probe.json>...: a line per cell of round 5's probe readings.
//   chev: the faces' transition, and the largest one-frame share of the open and the close.
//   fold, kfade: the largest one-frame share of any change (outside the overlap, at each
//     persistent seat's and the rim's old and new box, each face, each copy of the plate);
//     the overlap's lowest alpha and most backdrops; the change's first frame (new place /
//     old place of the trailing seat; the plate and its copies); the frame gaps after it.
//   rimx: the change, the largest one-frame share and move, behind, runs on.
import { readFileSync } from "node:fs";
for (const file of process.argv.slice(2)) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    console.log(`# ${file.split("/").at(-1)}: ${d.engine} ${d.version}`);
    for (const [key, v] of Object.entries(d.cells)) {
        if (v.error) { console.log(`${key}: ERROR ${v.error}`); continue; }
        if (key.includes("/chev/")) {
            console.log(`${key}: ${v.transition.property} ${v.transition.duration}; open ${v.open.most} over ${v.open.framesMoving} frames, close ${v.close.most} over ${v.close.framesMoving}`);
        } else if (key.includes("/rimx/")) {
            console.log(`${key}: change ${v.change} %, share ${v.largestFrameShare} (move ${v.largestFrameMove} %), behind ${v.behind} % (${v.behindAfterFirst} % after the first), on ${v.runsOn} ms`);
        } else {
            const one = (name, f) => {
                if (f.error) return console.log(`${key}${name}: ${f.error}`);
                const pe = f.pe ? ` seat first new/old ${f.pe.first.join("/")}` : "";
                console.log(`${key}${name}: largest ${f.largest}; overlap ${f.overlapMin ?? "-"}/${f.overlapBackdrops ?? "-"}; outside ${f.outside}; seats ${["ps", "pe", "rim"].filter((k) => f[k]).map((k) => `${k} ${f[k].old}/${f[k].new} mv${f[k].moveWhileShown}`).join(", ")}; faces ${f.faces.map((x) => x.step).join("/")}; copies ${f.copies.map((c) => `${c.kind}:${c.first}>${c.step}`).join(" ")};${pe}; first [${f.firstFrame.plate}]; gaps ${f.gaps.slice(0, 5).join(",")}`);
            };
            if (key.includes("/kfade")) for (const n of ["open", "close"]) one(` ${n}`, v[n]);
            else one("", v);
        }
    }
}
