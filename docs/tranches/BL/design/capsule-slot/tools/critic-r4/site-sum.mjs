// site-sum.mjs <engine.json>...: the site cell in one line a host: with motion, each seam edge's worst
// alpha against the top edge x the neck, the first frame's seam alpha and the strip's first and
// largest step; under reduced motion, the fade's frames, the cast's step, frames with two casts or
// none, glass copies with a shadow, the seats' least strength, a body's shadow, and the strip
// across the seam and the band under the dock, each as its largest step over its travel.
import { readFileSync } from "node:fs";
const f = (s) => (s ? `${s.most}/${s.travel}${s.share != null ? ` (${s.share})` : ""}` : "-");
for (const path of process.argv.slice(2)) {
    const o = JSON.parse(readFileSync(path, "utf8"));
    console.log(`# ${path.replace(/^.*\/readings\//, "readings/")} (${o.engine}, ${o.at})`);
    for (const [k, v] of Object.entries(o)) {
        if (!k.startsWith("site ")) continue;
        if (v.error) { console.log(k, "ERROR", v.error); continue; }
        if (k.startsWith("site motion")) {
            const row = ["expand", "collapse"].map((a) => {
                const x = v[a];
                return `${a}: worst ${x.worstMain}/${x.worstCp}, first seam ${x.first.mainSeam}/${x.first.cpSeam} (top ${x.first.mainTop}), strip first ${x.strip.first}, step ${f(x.strip)}`;
            });
            console.log(k.padEnd(32), row.join(" | "));
        } else {
            const row = ["expand", "collapse"].map((a) => {
                const x = v[a];
                return `${a}: ${x.frames} fr, cast step ${x.castStep}, two ${x.doubleCast}, none ${x.noCast}, glass shadow ${x.glassShadow}, seats ${x.seatsMin}, body shadow ${Math.max(...x.bodyShadow)}, seam ${f(x.seam)}, under ${f(x.under)}`;
            });
            console.log(k.padEnd(32), row.join(" | "));
        }
    }
}
