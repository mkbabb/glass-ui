// clock11.mjs: MEASURE-11 part H1 (RU-196 as amended by fold-10, measurement 3 and 4; RU-247; RU-249). RU-150 restated
// in three classes. A library (imported by m11/rejudge11.mjs, m11/thin11.mjs, m11/law11.mjs) and a CLI:
//     node m11/clock11.mjs <rows file or dir>...      every cell's row interval: median, 90th percentile, largest gap
// Nothing is voided and nothing is renamed: m10/clock10.mjs's 12 ms void is gone (RU-196).
//   position  where a box, an edge or an ink lies in a row, an overlap, a cut, whether a face shows, a computed value, a
//             direction, and any clause that expects 0 movement (a leaving face, the held carriage). A pass counts only
//             where the cell's largest row gap is under 25 ms (1.5 frames); a fail counts at any interval (a cut seen is
//             a cut). With a gap of 25 ms or more a pass is printed, not counted.
//   rate      a bound on a displacement between rows where the thing is meant to move (a first-row move of a moving
//             thing, seat3's `last`, law 10's last step against the median, any px-per-row figure). Judged per ms: the
//             reading over the row's own interval against the bound over the interval the bound was set on (REF_MS,
//             Chromium's rows on this machine, 8.33 ms unless the caller passes the paired Chromium cell's median). The
//             per-ms form is the one built; the margin rule is time's.
//   time      a clause on a duration (a fade's length, a leg, a turn late by rows, a response). It counts where its
//             reading lies more than two of its own row intervals from its bound; within that margin it is printed.
//   share     law 7's share in a 16.7 ms window: the upper reading is the largest move over the fewest consecutive rows
//             that span 16.7 ms or more; the lower is the largest move over consecutive rows that span less. A pass
//             counts where the upper reading meets the bound, a fail where the lower exceeds it; between them, printed.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, basename } from "node:path";
import { fileURLToPath } from "node:url";

export const GAP_MS = 25;
export const WINDOW_MS = 16.7;
export const REF_MS = 8.33;

export function load(f) {
    const b = readFileSync(f);
    return JSON.parse(f.endsWith(".gz") ? gunzipSync(b) : b);
}
// the row clock of one cell: probe rows carry `now` (performance.now in the page) and `t` (ms from the cell's start)
export function clockOf(d) {
    const ts = (d.rows || []).map((r) => (typeof r.now === "number" ? r.now : r.t)).filter((x) => typeof x === "number");
    const g = ts.slice(1).map((t, i) => t - ts[i]).sort((p, q) => p - q);
    const q = (x) => (g.length ? +g[Math.min(g.length - 1, Math.floor(g.length * x))].toFixed(2) : null);
    return { rows: ts.length, median: q(0.5), p90: q(0.9), max: g.length ? +g.at(-1).toFixed(2) : null };
}
// the largest gap between rows inside [i0, i1] (a clause's own window), else the cell's
export function gapIn(d, i0 = 0, i1 = Infinity) {
    const R = d.rows || [];
    let m = 0;
    for (let i = Math.max(1, i0 + 1); i <= Math.min(R.length - 1, i1); i++) m = Math.max(m, (R[i].now ?? R[i].t) - (R[i - 1].now ?? R[i - 1].t));
    return +m.toFixed(2);
}
// the class of a clause, from the judge's own words (judge8, read6, ink10, law10, seat4, g6c, g6d, edge10, op9, mark10)
export function classOf(text) {
    const s = String(text);
    if (/root --dock-expand-t/.test(s)) return "position"; // op9's root coordinate: a computed value per row
    if (/16\.7 ms move|% of travel|law 7|share/.test(s)) return "share";
    if (/no face showing for|reverses \d.* ms after|late by|turn at|fade .*values over|still fading|leg \d+ ms|first row \d+ ms after|response|ms after|\bfade\b.*ms|shortest fade|-> root clause/.test(s)) return "time";
    // judge8's step clauses ("L step 47.7% > 31.1% (f35, 84.0 ms)", "R last 0.39 px (6.4%, f60)"): a step between rows
    if (/(\b[LRTB]|seat#\d+) (step|last|first|from rest) /.test(s) || /\bfrom rest \d/.test(s)) return "rate";
    // the reduced-motion form: the geometry lands in one row; a count of rows or frames is a duration
    if (/geometry (moves )?on \d+ (frames|rows)/.test(s)) return "time";
    if (/moves .* in the window's first row|first-row move|last step|against the median|px per row|largest step|step\(s\)/.test(s)) {
        // a leaving face and the held carriage expect 0: a position clause (RU-196 as amended)
        if (/leaving face|carriage held|held \d|still clause/.test(s)) return "position";
        return "rate";
    }
    return "position";
}
// a verdict under RU-196 as amended. o: { cls, fail, reading, bound, interval, maxGap, refMs, lower, upper }
export function verdict(o) {
    const iv = o.interval ?? null, gap = o.maxGap ?? iv;
    if (o.cls === "position") {
        if (o.fail) return { counts: true, word: "RED", why: `position, a fail counts at any interval (largest gap ${gap} ms)` };
        if (gap != null && gap >= GAP_MS) return { counts: false, word: "printed", why: `position pass with a largest gap of ${gap} ms (>= ${GAP_MS})` };
        return { counts: true, word: "GREEN", why: `position, largest gap ${gap} ms (< ${GAP_MS})` };
    }
    if (o.cls === "time") {
        if (o.reading == null || o.bound == null || iv == null) return { counts: !!o.fail, word: o.fail ? "RED" : "GREEN", why: "time, no numbers to set the margin (judged as the judge read it)" };
        const off = Math.abs(o.reading - o.bound), margin = 2 * iv;
        if (off > margin) return { counts: true, word: o.fail ? "RED" : "GREEN", why: `time, ${o.reading} against ${o.bound} is ${off.toFixed(1)} ms off, past two intervals (${margin.toFixed(1)} ms)` };
        return { counts: false, word: "printed", why: `time, ${o.reading} against ${o.bound} is within two intervals (${margin.toFixed(1)} ms)` };
    }
    if (o.cls === "rate") {
        if (o.reading == null || o.bound == null || iv == null) return { counts: !!o.fail, word: o.fail ? "RED" : "GREEN", why: "rate, no numbers (judged as the judge read it)" };
        const ref = o.refMs ?? REF_MS, perMs = o.reading / iv, boundMs = o.bound / ref;
        const fail = perMs > boundMs;
        return { counts: true, word: fail ? "RED" : "GREEN", why: `rate, ${o.reading} px over ${iv} ms = ${perMs.toFixed(4)} px/ms against ${o.bound} px over ${ref} ms = ${boundMs.toFixed(4)} px/ms` };
    }
    if (o.cls === "share") {
        if (o.upper == null || o.lower == null) return { counts: !!o.fail, word: o.fail ? "RED" : "GREEN", why: "share, no readings" };
        if (o.upper <= o.bound) return { counts: true, word: "GREEN", why: `share, upper ${o.upper} meets ${o.bound}` };
        if (o.lower > o.bound) return { counts: true, word: "RED", why: `share, lower ${o.lower} exceeds ${o.bound}` };
        return { counts: false, word: "printed", why: `share, lower ${o.lower} and upper ${o.upper} straddle ${o.bound}` };
    }
    return { counts: false, word: "printed", why: `class ${o.cls}?` };
}
// law 7's share of one quantity's series pts = [[t, v], ...] over its travel: the upper and lower readings in % of travel
export function share(pts, win = WINDOW_MS) {
    if (pts.length < 2) return { upper: null, lower: null };
    const at = Math.abs(pts.at(-1)[1] - pts[0][1]) || 1;
    let upper = 0, lower = 0;
    for (let i = 0; i < pts.length; i++) {
        // the fewest rows from i that span the window or more
        let j = i + 1;
        while (j < pts.length && pts[j][0] - pts[i][0] < win) {
            lower = Math.max(lower, Math.abs(pts[j][1] - pts[i][1]));
            j++;
        }
        if (j < pts.length) upper = Math.max(upper, Math.abs(pts[j][1] - pts[i][1]));
    }
    return { upper: +((100 * upper) / at).toFixed(1), lower: +((100 * lower) / at).toFixed(1), upperPx: +upper.toFixed(2), lowerPx: +lower.toFixed(2) };
}
export function filesOf(paths) {
    return paths.flatMap((p) => (statSync(p).isDirectory() ? readdirSync(p).filter((f) => /\.rows\.json(\.gz)?$/.test(f)).map((f) => join(p, f)) : [p]));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
    const fs = filesOf(process.argv.slice(2).filter((x) => !x.startsWith("--")));
    let under = 0;
    for (const f of fs.sort()) {
        const d = load(f), c = clockOf(d), eng = d.meta?.engine ?? (/\.webkit\./.test(f) ? "webkit" : "chromium");
        const pos = c.max != null && c.max < GAP_MS;
        if (pos) under++;
        console.log(`${basename(f).replace(/\.rows\.json(\.gz)?$/, "").padEnd(62)} ${eng.padEnd(8)} rows ${String(c.rows).padStart(4)}  median ${c.median} p90 ${c.p90} largest ${c.max} ms  load ${d.meta?.load ?? "?"}  position passes ${pos ? "count" : "print (largest gap >= 25 ms)"}`);
    }
    console.log(`clock11: ${fs.length} cells, ${under} with every gap under ${GAP_MS} ms`);
}
