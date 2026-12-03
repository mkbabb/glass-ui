// summ.mjs <prefix>: prints the numbers the critique cites from <prefix>-rows.json and
// <prefix>-motion.json.
import { readFileSync } from "node:fs";
const p = process.argv[2];
const H = new URL(".", import.meta.url).pathname;
const rows = JSON.parse(readFileSync(`${H}${p}-rows.json`, "utf8"));
const mot = JSON.parse(readFileSync(`${H}${p}-motion.json`, "utf8"));
const tag = (r) => `${r.label.padEnd(10)} ${r.vp}${r.scheme === "dark" ? " dark" : ""}${r.motion === "reduce" ? " reduce" : ""}${r.how ? " " + r.how : ""}`;
const err = (r) => (r.error ? ` ERROR ${r.error.slice(0, 120)}` : "") + (r.errors?.length ? ` pageerrors=${r.errors.length}` : "");
console.log("== chip (state distinct spanMs): wake rim | fill | label || durham rim | fill | label");
for (const r of rows.filter((r) => r.cell === "chip")) {
    if (r.error) { console.log(tag(r), err(r)); continue; }
    const f = (c) => `${c.state[0]}${c.distinct}/${c.spanMs}`;
    console.log(tag(r).padEnd(34), `picked=${r.picked}`, f(r.wake.rim), f(r.wake.fill), f(r.wake.label), "||", f(r.durham.rim), f(r.durham.fill), f(r.durham.label), r.jumps.length ? "JUMPS " + r.jumps.join(",") : "", err(r));
}
console.log("== rest rims");
for (const r of rows.filter((r) => r.cell === "rest")) console.log(tag(r).padEnd(24), r.sel, "|", r.wake, "|", r.durham, err(r));
console.log("== ring: step -> after (fv, endRing) / key (fv, endRing, value)");
for (const r of rows.filter((r) => r.cell === "ring")) {
    if (r.error) { console.log(tag(r), err(r)); continue; }
    const s = (x) => (x ? `fv=${+x.fv} ring=${x.endRing.map(Number).join("")} act=${x.active}` : "-");
    const parts = [];
    if (r.tabNear) parts.push(`tabNear[${s(r.tabNear)}] tabFar[${s(r.tabFar)}]`);
    for (const k of ["near", "far", "single", "track", "cross", "kbThenPress"]) if (r[k]) parts.push(`${k}[${s(r[k].after)}${r[k].key ? " ; key " + s(r[k].key) + " v=" + (k === "single" ? r[k].key.single : r[k].key.value) : ""}]`);
    console.log(tag(r).padEnd(22), parts.join(" "), err(r));
}
for (const r of rows.filter((r) => r.cell === "dlg")) console.log("dlg", tag(r), JSON.stringify({ after: [r.after?.fv, r.after?.active], key: [r.key?.fv, r.key?.active, r.key?.value], inDlg: r.inDlg, open: r.open }), err(r));
console.log("== motion");
for (const r of mot) console.log(r.cell.padEnd(5), tag(r).padEnd(26), JSON.stringify(Object.fromEntries(Object.entries(r).filter(([k]) => !["label", "cell", "engine", "vp", "scheme", "motion", "errors"].includes(k)))), err(r));
