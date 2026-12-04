// refold.mjs <file>...: for each refold read, the trailing seat's composite strength at its own
// place (885, 1 - prod(1 - opacity) over the seat and its copies there) each frame: its lowest
// over the read, its lowest from the reopen on, and whether it only rises from the reopen on.
import fs from "node:fs";
for (const file of process.argv.slice(2)) {
    const j = JSON.parse(fs.readFileSync(file));
    console.log(`== ${file.split("/").at(-1)} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (!v.trace || v.reopenAt == null) continue;
        const at = v.trace.map((f) => {
            const s = f[f.length - 1].filter((p) => Math.abs(p[0] - 885) < 2).map((p) => p[1]);
            return s.length ? +(1 - s.reduce((a, o) => a * (1 - o), 1)).toFixed(3) : null;
        });
        const ri = v.trace.findIndex((f) => f[0] > v.reopenAt);
        const after = at.slice(ri).filter((x) => x != null);
        let rising = true;
        for (let i = 1; i < after.length; i++) if (after[i] < after[i - 1] - 0.002) rising = false;
        const all = at.filter((x) => x != null);
        console.log(`${k}: lowest ${Math.min(...all)}; from the reopen lowest ${Math.min(...after)}, ${rising ? "only rises" : "falls"}; first frames ${at.slice(0, 8).join(" ")}`);
    }
}
