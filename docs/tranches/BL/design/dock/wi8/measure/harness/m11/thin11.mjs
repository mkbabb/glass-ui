// thin11.mjs <rows dir> <scratch dir>: MEASURE-11 part H1, RU-196's witness as amended (fold-10, measurement 4). Each
// rows file of <rows dir> (rows/m9m-wk10, the ninth's WebKit rows taken 10 ms apart) is thinned to every second row
// (about 20 ms apart; the marks keep their times, the pointer log is kept), written to <scratch dir> (not durable: the
// log is the record), and both forms are judged by judge8, read6 and ink10 (unchanged, m8/, m6/, m10/). For each cell:
//   - every position clause's verdict on the 10 ms rows against the thinned rows: unchanged is the witness; a change is
//     printed with both readings (a position clause that fails only on the thinned rows is a cut the 20 ms rows hide
//     or invent, and that is the reading);
//   - every rate clause's verdict both ways, with its per-ms reading (m11/clock11.mjs);
//   - every time clause both ways, with the two-interval margin.
// A clause is keyed by its words with the numbers taken out. The last lines count the cells and the changes per class.
import { readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { load, clockOf, classOf, verdict } from "./clock11.mjs";
const H = dirname(dirname(fileURLToPath(import.meta.url)));
const [src, scratch] = process.argv.slice(2);
mkdirSync(scratch, { recursive: true });
const key = (s) => s.replace(/-?\d+(\.\d+)?/g, "#").replace(/\s+/g, " ").trim();
const num = (s) => (s.match(/-?\d+(\.\d+)?/g) || []).map(Number);
function judge(file) {
    const out = [];
    const j8 = JSON.parse(execFileSync("node", [join(H, "m8/judge8.mjs"), file, "--json"], { maxBuffer: 1 << 26 }).toString() || "[]");
    for (const r of j8) for (const s of r.segs || []) for (const v of s.viol || []) out.push(["judge8", v]);
    const r6 = JSON.parse(execFileSync("node", [join(H, "m6/read6.mjs"), file, "--json"], { maxBuffer: 1 << 26 }).toString() || "[]");
    for (const s of r6) for (const v of s.viol || []) out.push(["read6", v]);
    const i10 = execFileSync("node", [join(H, "m10/ink10.mjs"), file]).toString();
    for (const l of i10.split("\n")) for (const m of l.matchAll(/(ink overlap|carriage held) ([\d.]+) RED \(([^)]*\)?)\)/g)) out.push(["ink10", `${m[1]} ${m[2]} RED (${m[3]})`]);
    return out;
}
const cnt = { position: [0, 0], rate: [0, 0], time: [0, 0], share: [0, 0] };
let cells = 0;
for (const f of readdirSync(src).filter((x) => /\.rows\.json(\.gz)?$/.test(x)).sort()) {
    const full = join(src, f), d = load(full);
    const t = { ...d, rows: d.rows.filter((_, i) => i % 2 === 0) };
    const tf = join(scratch, f.replace(/\.gz$/, "").replace(/\.rows\.json$/, ".thin20.rows.json"));
    writeFileSync(tf, JSON.stringify(t));
    const c10 = clockOf(d), c20 = clockOf(t);
    const A = judge(full), B = judge(tf);
    cells++;
    console.log(`== ${basename(f).replace(/\.rows\.json(\.gz)?$/, "")}: 10 ms rows median ${c10.median} largest ${c10.max}; thinned median ${c20.median} largest ${c20.max}`);
    const ka = new Map(A.map(([j, v]) => [j + " " + key(v), v])), kb = new Map(B.map(([j, v]) => [j + " " + key(v), v]));
    const all = new Set([...ka.keys(), ...kb.keys()]);
    if (!all.size) console.log("   every clause passes both ways");
    for (const k of [...all].sort()) {
        const cls = classOf(k), a = ka.get(k), b = kb.get(k);
        const same = !!a === !!b;
        cnt[cls][0]++; if (!same) cnt[cls][1]++;
        // the bound, where the clause states one ("(bound 34 ms)", "> 31.1%"); a rate clause's reading and bound in its own units
        const bnd = (v) => { const m = /bound ([\d.]+)/.exec(v) || />\s*([\d.]+)/.exec(v); return m ? +m[1] : null; };
        const va = a ? verdict({ cls, fail: true, interval: c10.median, maxGap: c10.max, reading: num(a)[0], bound: bnd(a) }) : null;
        const vb = b ? verdict({ cls, fail: true, interval: c20.median, maxGap: c20.max, reading: num(b)[0], bound: bnd(b), refMs: c10.median }) : null;
        console.log(`   ${cls.padEnd(8)} ${same ? "same    " : "CHANGES "} 10 ms: ${a ? `FAIL ${a.slice(0, 140)}` : "pass"} | 20 ms: ${b ? `FAIL ${b.slice(0, 140)}` : "pass"}${cls !== "position" ? ` | under RU-196: 10 ms ${va ? `${va.word} (${va.why})` : "GREEN"}; 20 ms ${vb ? `${vb.word} (${vb.why})` : "GREEN"}` : ""}`);
    }
}
console.log(`thin11: ${cells} cells; failing clause keys by class (both ways / verdict changed by thinning): ${Object.entries(cnt).map(([k, [n, c]]) => `${k} ${n}/${c}`).join(", ")}`);
console.log(`thin11: the witness holds where position's changed count is 0`);
