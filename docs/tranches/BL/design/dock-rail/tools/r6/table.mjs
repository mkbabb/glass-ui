// table.mjs <fold.json...>: per file, each read's largest one-frame step of the leaving face's
// painted strength (face0: 0 when hidden, else its opacity), of the entering face, and of every
// other faded part (the copies, the held overlap; the real seat and rim are 0 at their new place
// from the first frame, their copies 1 at the old, so their own one step there is the swap); and
// the leaving face's strength the frame before it hides; the first frame: seat new / copy old,
// glass new / old; then the worst of each column.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    const rows = Object.entries(j.cells).filter(([k]) => k.includes("/fold"));
    const leave = [], enter = [], other = [], first = [], hid = [], errs = [];
    for (const [k, v] of rows) {
        if (v.error) { errs.push(`${k}: ${v.error.slice(0, 80)}`); continue; }
        const p = v.parts ?? {};
        leave.push(p.face0?.[0] ?? null);
        enter.push(p.face1?.[0] ?? null);
        other.push(Math.max(...Object.entries(p).filter(([n]) => !["seat", "rim", "plate", "face0", "face1"].includes(n)).map(([, [d]]) => d)));
        // the leaving face's strength in the frame before it hides, and when it hides (ms after the wheel)
        const tr = v.trace ?? [];
        const h = tr.findIndex((r, i) => i > 0 && r[8]?.[0] === "h" && tr[i - 1][8]?.[0] === "v");
        hid.push(h > 0 ? `${+(+tr[h - 1][7][0]).toFixed(3)}@${tr[h][0]}` : "not in trace");
        const ff = v.firstFrame;
        first.push(`${ff.seat}/${ff.seatCopy} ${ff.glass?.join("/")}`);
    }
    const worst = (a) => Math.max(...a.filter((x) => x != null));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version}), ${leave.length} reads${errs.length ? `, errors: ${errs.join("; ")}` : ""}`);
    console.log(`  leaving face: ${leave.join(", ")} (worst ${worst(leave)})`);
    console.log(`  entering face: ${enter.join(", ")} (worst ${worst(enter)})`);
    console.log(`  every other part: ${other.join(", ")} (worst ${worst(other)})`);
    console.log(`  leaving face, strength the frame before it hides @ ms it hides: ${hid.join(", ")}`);
    console.log(`  first frame seat new/old, glass new/old: ${[...new Set(first)].join(" | ")}`);
}
