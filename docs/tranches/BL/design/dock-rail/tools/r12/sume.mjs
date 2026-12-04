// sume.mjs <json...> (round 12): probe-xe.mjs's ended cells, per read. From the fold's frame while a region
// copy shows, each icon in the copy at the seat's old place: what that place paints of the icon (the
// copy's opacity times the icon's), per frame, its step from the frame before the fold (where the real
// icon painted 1 at that place), the largest one-frame step, and the most CSS animations the copy's icon
// carried. The fade alone takes that place from 1 to 0 over 140 ms.
import { readFileSync } from "node:fs";
for (const f of process.argv.slice(2)) {
    const j = JSON.parse(readFileSync(f, "utf8"));
    console.log(`== ${f.split("/").pop()} (${j.engine} ${j.version ?? ""})`);
    for (const [k, v] of Object.entries(j.cells)) {
        if (v.error) { console.log(`${k}: ERROR ${v.error}`); continue; }
        const rows = v.rows;
        const fi = rows.findIndex((r) => r.collapsed);
        const before = rows[fi - 1];
        const seen = rows.slice(fi).filter((r) => r.ce?.length);
        const xs = [...new Set(seen.flatMap((r) => r.ce.map((c) => c[0])))];
        for (const x of xs) {
            const paint = seen.map((r) => { const c = r.ce.find((e) => e[0] === x); return c ? +(c[1] * c[2]).toFixed(3) : 0; });
            let prev = Math.min(...(before?.re ?? [1])), most = 0;
            for (const p of paint) { most = Math.max(most, Math.abs(p - prev)); prev = p; }
            const css = Math.max(...seen.map((r) => Math.max(0, ...r.ce.filter((e) => e[0] === x).map((e) => e[3]))));
            console.log(`${k} copy at ${x}: the real icons before the fold ${JSON.stringify(before?.re)}; painted per frame ${paint.slice(0, 10).join(", ")}; largest one-frame step ${most.toFixed(3)}; CSS animations on the copy's icon, most ${css}; icon opacity per frame ${seen.slice(0, 6).map((r) => r.ce.find((e) => e[0] === x)?.[2]).join(", ")}`);
        }
    }
}
