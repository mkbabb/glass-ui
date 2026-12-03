// summ.mjs <json>...: one line per cell reading, the numbers ROOT cites.
import { readFileSync } from "node:fs";
const f2 = (p) => (p && p.moved !== false ? `peak+${p.overshootPct}% dip${p.dipPct}% cross${p.crossMs} last${p.lastMoveMs}` : "still");
for (const file of process.argv.slice(2)) {
    for (const x of JSON.parse(readFileSync(file, "utf8"))) {
        const m = [x.vp, x.scheme, x.motion === "reduce" ? "reduce" : "", x.forced ? "forced" : ""].filter(Boolean).join(" ");
        let d = "";
        if (x.cell === "chev") d = `sel ${x.select?.min}..${x.select?.max} @${x.select?.reach180ms} acc ${x.accordion?.min}..${x.accordion?.max} @${x.accordion?.reach180ms}`;
        if (x.cell === "punch") d = `leg ${x.leg?.dur} ${f2(x.scale)}`;
        if (x.cell === "cast") d = `leg ${x.legT?.dur} travel ${f2(x.travel)} spread ${f2(x.spread)}`;
        if (x.cell === "cel") d = `${x.fn} ${x.dur} sx ${x.sx} sy ${x.sy} cast ${x.cast} last${x.lastMoveMs}`;
        if (x.cell === "slider-rel") d = `leg ${x.leg?.dur} sy ${f2(x.scaleY)}`;
        if (x.cell === "chip-pick") d = ["rim", "fill", "ink"].map((k) => `${k} ${x[k]?.state}(${x[k]?.distinct}/${x[k]?.spanMs}ms) ${String(x[k]?.last).replace(/^.*\/\s*([\d.]+)\)$/, "$1")}`).join(" ");
        if (x.cell === "range-ring") {
            const s = (k) => (x[k] ? `${k}:${x[k].end}${x[k].fv ? "fv" : "-"}${x[k].thumbOutline.startsWith("solid") ? "ring" : ""}` : "");
            d = [s("pressed"), s("key"), s("pressedFar"), s("single"), s("cross"), x.arc ? `arc min ${x.arc.min} med ${x.arc.median} under3 ${x.arc.under3.length}` : ""].filter(Boolean).join(" ");
        }
        console.log(`${x.engine} ${x.label} ${x.cell} [${m}] ${x.verdict} ${d}${x.errors?.length ? " ERR " + x.errors.join("|").slice(0, 120) : ""}${x.error ? " ERROR " + x.error.slice(0, 160) : ""}`);
    }
}
