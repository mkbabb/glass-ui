// pfold-frames.mjs <reading.json>...: the fold on scroll's frames, from the first frame the
// dock's box changes to the fade's end. For each persistent seat and the rim: the real one's
// opacity at its box, and each copy's opacity at its box. A frame where one of them shows at
// 0.9 or more at both its places is marked "twice".
import { readFileSync } from "node:fs";

const near = (a, b) => a && b && a.every((v, i) => Math.abs(v - b[i]) < 0.5);
for (const file of process.argv.slice(2)) {
    const out = JSON.parse(readFileSync(file, "utf8")).out;
    for (const [key, cells] of Object.entries(out)) {
        const fold = cells?.pfold?.fold;
        if (!key.startsWith("dock/") || !fold?.rows) continue;
        const rows = fold.rows;
        const start = rows.findIndex((r, i) => i > 0 && !near(r.root, rows[i - 1].root));
        let twice = 0;
        const lines = [];
        for (const r of rows.slice(Math.max(0, start - 1), start + 14)) {
            const parts = [];
            let both = false;
            for (const name of ["ps", "pe", "rim"]) {
                const copies = r[`${name}c`] ?? [];
                const copy = copies.map((c) => (typeof c === "object" ? (c.o ?? c[1]) : c));
                const top = Math.max(0, ...copy.filter((o) => typeof o === "number"));
                if (r[name]?.o >= 0.9 && top >= 0.9) both = true;
                parts.push(`${name} ${r[name]?.o ?? "-"}${copy.length ? ` [${copy.join(", ")}]` : ""}`);
            }
            if (both) twice++;
            lines.push(`  t ${r.t} n ${r.n} ${parts.join("; ")}${both ? "  twice" : ""}`);
        }
        console.log(`${file.split("/").pop()} ${key}: change at row ${start}, frames with a seat twice: ${twice}`);
        console.log(lines.join("\n"));
    }
}
