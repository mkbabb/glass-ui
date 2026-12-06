// clock10.mjs [--void] [--since <epoch-ms>] <rows file or dir>...: MEASURE-10 part H4 (RU-150). Each WebKit cell asserts
// its row interval: the median gap between successive rows' `now` over the whole recording. Over 12 ms the cell is void.
// Printed per cell: the median, the 90th percentile and the largest gap, and the verdict. With --void, a void cell's
// rows file is renamed <base>.rows-void-<ms>ms[-<n>].json(.gz) (never over an earlier one): the reading is kept and printed, the judges (which read
// *.rows.json*) no longer see it, and a queue's done-glob reads it as not read, so the cell is taken again. --since
// limits a directory to files written at or after that time. Chromium cells are printed, never voided (RU-150 is
// WebKit's). Exit 0; the last line counts the void cells.
import { readFileSync, readdirSync, statSync, renameSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, basename } from "node:path";
const a = process.argv.slice(2);
const doVoid = a.includes("--void");
const since = a.includes("--since") ? +a[a.indexOf("--since") + 1] : 0;
const paths = a.filter((x, i) => !x.startsWith("--") && a[i - 1] !== "--since");
const BOUND = 12;
const files = paths.flatMap((p) => statSync(p).isDirectory()
    ? readdirSync(p).filter((f) => /\.rows\.json(\.gz)?$/.test(f)).map((f) => join(p, f)).filter((f) => statSync(f).mtimeMs >= since)
    : [p]);
let voids = 0;
for (const f of files.sort()) {
    const b = readFileSync(f);
    const d = JSON.parse(f.endsWith(".gz") ? gunzipSync(b) : b);
    const ts = (d.rows || []).map((r) => r.now).filter((x) => typeof x === "number");
    const gaps = ts.slice(1).map((t, i) => t - ts[i]).sort((p, q) => p - q);
    const q = (x) => (gaps.length ? +gaps[Math.min(gaps.length - 1, Math.floor(gaps.length * x))].toFixed(2) : null);
    const med = q(0.5), engine = d.meta?.engine ?? (/\.webkit\./.test(f) ? "webkit" : "chromium");
    const isVoid = engine === "webkit" && (med === null || med > BOUND);
    let note = "";
    if (isVoid) {
        voids++;
        if (doVoid) {
            let n = 1, to;
            do to = f.replace(/\.rows\.json(\.gz)?$/, (_, gz) => `.rows-void-${med}ms${n > 1 ? `-${n}` : ""}.json${gz ?? ""}`); while (existsSync(to) && ++n);
            renameSync(f, to); note = ` -> ${basename(to)}`;
        }
    }
    console.log(`${basename(f).padEnd(64)} ${engine.padEnd(8)} rows ${String(ts.length).padStart(4)}  interval median ${med} p90 ${q(0.9)} max ${q(1)} ms  load ${d.meta?.load ?? "?"}  ${engine !== "webkit" ? "(Chromium: not asserted)" : isVoid ? `VOID (over ${BOUND} ms)` : "counts"}${note}`);
}
console.log(`clock10: ${files.length} cells, ${voids} void`);
