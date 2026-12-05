// veil-sum.mjs <engine.json>...: each veil cell's bands, expand and fold: the largest one-frame step,
// the frame it falls on, the travel and the share, then the values; and for the capsule beside a
// static plate, the copies on the change's first frame with their veil's alpha.
import { readFileSync } from "node:fs";
for (const path of process.argv.slice(2)) {
    const o = JSON.parse(readFileSync(path, "utf8"));
    console.log(`# ${path.replace(/^.*\/readings\//, "readings/")} (${o.engine}, ${o.at})`);
    for (const [k, v] of Object.entries(o)) {
        if (!k.startsWith("veil")) continue;
        if (v.error) { console.log(k, "ERROR", v.error); continue; }
        for (const act of ["expand", "collapse"]) for (const b of ["main", "cp"]) {
            const r = v[act]?.[b];
            if (!r) continue;
            console.log(`${k.padEnd(40)} ${act.padEnd(8)} ${b.padEnd(4)} most ${String(r.most).padEnd(5)} at ${String(r.at).padEnd(2)} travel ${String(r.travel).padEnd(6)} share ${r.share} ${JSON.stringify(r.vals.map((x) => +x.toFixed(1)))}`);
        }
        if (k.includes("cap1 static")) for (const act of ["expand", "collapse"]) {
            console.log(`   first frame's copies, ${act}: ${v[act].firstCopies.map((s) => s.replace(/linear-gradient\(color\(srgb [^/]+\/ ([0-9.]+)\).*$/, "veil $1")).join(" | ")}`);
        }
    }
}
