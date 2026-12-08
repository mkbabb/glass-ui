// rejudge11.mjs [--engine webkit|chromium] [plant ...]: MEASURE-11 part H1 (RU-219 as amended by fold-10, measurement 2
// and 3; RU-196 as amended). MEASURE-10's WebKit plant rows, judged again with no browser from part M's rows only
// (rows/m10m-plant-<p>/ and rows/m10m-plant-tip-<p>/: the 698-file tree, fd6dc77cc, the tip read on the same server).
// Each plant's judges are m10/plantrun10.sh's (unchanged). Every failing clause the judges print is split out (a
// "FAIL: a; b" line clause by clause, a JSON `viol` list item by item, a "-> FAIL" line whole), keyed by its words with
// the numbers out, and classed (m11/clock11.mjs). A clause bites when the plant's rows fail it more often than the
// tip's. Each bite is then judged under RU-196 as amended on its own rows file's clock: a position fail counts at any
// interval; a time clause counts outside two intervals of its bound; a rate clause per ms; a share by its upper and
// lower readings. A bite counts for the plant only on the clause of the gate it claims (CLAIM); other added clauses are
// printed apart (measurement 2). Log: logs/m11-h1-rejudge.txt.
import { readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { load, clockOf, classOf, verdict } from "./clock11.mjs";
const H = dirname(dirname(fileURLToPath(import.meta.url))), R = join(H, "..", "rows");
const a = process.argv.slice(2);
const ENG = a.includes("--engine") ? a[a.indexOf("--engine") + 1] : "webkit";
// the gate each plant claims and the clause words that are that gate's (M3's table; RU-219; RU-211: g4-scroll for G-4)
export const CLAIM = {
    "g2-clock": ["G-2 (RU-70's fade under a 60 Hz clock)", /op60|fade/],
    "g2-curve": ["G-2 (the outline: content inside the plate's curve)", /outside the plate's curve|corner/],
    "g2-lane": ["G-2 (the lane corners, RU-152)", /lane|RED/],
    "g2-touch": ["G-2 (the transport under touch)", /folded under touch|restsOpen|touch/],
    "g2-rim": ["G-2 (the rim on the plate's outline)", /rim/],
    "g2-facehalf": ["G-2 (a face shows through the travel)", /no face showing|face/],
    "g2-nocut": ["G-2 (no seat hidden while it meets its lane)", /hidden|clip is off its lane|lane/],
    "g3-hold": ["G-3 (the turn)", /reverses|turn/],
    "g4-ghost": ["G-4 (the removed control)", /ghost|overlap|hidden/],
    "g4-scroll": ["G-4 (from rest, the last step, the outline)", /from rest|last|outside|law 7|step/],
    "g4-snap2": ["G-4 (the seat travel's steps)", /step|last|whole/],
    "s6-words": ["G-4 (two seats' inks overlap)", /overlap/],
    "s6-nogate": ["G-6 (a press moves nothing)", /box change|folded rows/],
    "g6-flow": ["G-6 (a hover moves nothing)", /box change/],
    "g9-scope": ["G-9 (the root's coordinate)", /root clause|op60/],
    "g9-three": ["G-9 (three readers of one coordinate)", /root clause|op60/],
    "g10-rm": ["G-10 (the reduced-motion fade)", /fade|geometry|still fading/],
    "hc3": ["hard cell 3 (the fixed edge)", /fixed edge/],
};
// m10/plantrun10.sh's judge() per plant, on one engine's rows
function judges(p, dir) {
    const all = existsSync(dir) ? readdirSync(dir).filter((f) => f.includes(`.${ENG}.`) && /\.rows\.json(\.gz)?$/.test(f)).map((f) => join(dir, f)) : [];
    if (!all.length) return [];
    const run = (s, ...x) => { try { return execFileSync("node", [join(H, s), ...x], { maxBuffer: 1 << 26 }).toString(); } catch (e) { return String(e.stdout || ""); } };
    const F = all;
    switch (p) {
        case "g2-clock": case "g3-hold": case "g10-rm": case "g2-nocut": case "g2-facehalf": return [run("m8/judge8.mjs", ...F)];
        case "g9-scope": case "g9-three": return [run("m9/op9.mjs", ...F)];
        case "g4-snap2": return [run("m3/seat4.mjs", ...F), run("m6/read6.mjs", ...F)];
        case "g4-scroll": return [run("m3/seat4.mjs", ...F), run("m6/read6.mjs", ...F), run("m10/law10.mjs", "--q", "seat#0.x,seat#1.x,seat#2.x,seat#3.x,seat#4.x,seat#5.x,seat#6.x,seat#7.x", ...F)];
        case "g4-ghost": case "s6-words": return [run("m10/ink10.mjs", ...F), run("m6/read6.mjs", ...F)];
        case "g6-flow": return [run("m7/g6c.mjs", ...F)];
        case "s6-nogate": return [run("m9/g6d.mjs", ...F)];
        case "g2-curve": return [run("m6/read6.mjs", ...F), run("m9/corner9.mjs", ...F)];
        case "g2-lane": return [run("m10/lane10.mjs", ...F)];
        case "hc3": return [run("m10/edge10.mjs", ...F)];
        default: return [run("m6/read6.mjs", ...F)];
    }
}
const strip = (s) => s.replace(/\x1b\[[0-9;]*m/g, "");
// a judge line -> [scen, clause text] for each failing clause in it
function clauses(text) {
    const out = [];
    for (let l of strip(text).split("\n")) {
        if (!l.trim()) continue;
        const scen = (l.match(/\b(p\d+-[a-z0-9-]+)/) || [])[1] || "?";
        const js = l.match(/(\[\{.*\}\])\s*$/);
        if (js) { try { for (const m of JSON.parse(js[1])) for (const v of m.viol || []) out.push([scen, `${m.mark}: ${v}`, l]); } catch { /* not JSON */ } continue; }
        const f = l.indexOf("FAIL: ");
        if (f >= 0) { for (const c of l.slice(f + 6).split(/; (?![^(]*\))/)) out.push([scen, c.trim(), l]); continue; }
        if (/-> FAIL|clause FAIL|^FAIL |\bRED\b(?! \()/.test(l) && !/\b0 RED\b/.test(l)) {
            for (const m of l.matchAll(/(ink overlap|carriage held) ([\d.]+) RED/g)) out.push([scen, `${m[1]} ${m[2]} RED`, l]);
            const rc = l.indexOf("root --dock-expand-t");
            if (rc >= 0 && /root clause FAIL/.test(l)) { out.push([scen, l.slice(rc).slice(0, 220), l]); continue; }
            if (!/ink overlap|carriage held/.test(l)) out.push([scen, l.replace(/^.*?(rows \d+ ms\)|1440-[a-z-]+|390-[a-z-]+|360-[a-z-]+)\s*/, "").slice(0, 220), l]);
        }
    }
    return out;
}
const key = (s) => s.replace(/-?\d+(\.\d+)?/g, "#").replace(/\s+/g, " ").trim();
const num = (s) => (s.match(/-?\d+(\.\d+)?/g) || []).map(Number);
const bnd = (s) => { const m = /bound ([\d.]+)/.exec(s) || />\s*([\d.]+)/.exec(s) || /against ([\d.]+)/.exec(s); return m ? +m[1] : null; };
function clockFor(dir, scen) {
    if (!existsSync(dir)) return null;
    const f = readdirSync(dir).find((x) => x.startsWith(scen + ".") && x.includes(`.${ENG}.`) && /\.rows\.json(\.gz)?$/.test(x));
    return f ? clockOf(load(join(dir, f))) : null;
}
const plants = a.filter((x, i) => !x.startsWith("--") && a[i - 1] !== "--engine");
const list = plants.length ? plants : Object.keys(CLAIM);
console.log(`rejudge11 (${ENG}): part M's rows (m10m-plant-<p>, m10m-plant-tip-<p>), RU-196 as amended, the claimed clause alone counted`);
for (const p of list) {
    const dp = join(R, `m10m-plant-${p}`), dt = join(R, `m10m-plant-tip-${p}`);
    if (!existsSync(dp)) { console.log(`${p.padEnd(12)} no rows (rows/m10m-plant-${p} absent)`); continue; }
    const P = judges(p, dp).flatMap(clauses), T = judges(p, dt).flatMap(clauses);
    const cnt = (L) => { const m = new Map(); for (const [s, c, l] of L) { const k = `${s} ${key(c)}`; if (!m.has(k)) m.set(k, []); m.get(k).push([s, c, l]); } return m; };
    const mp = cnt(P), mt = cnt(T);
    const [gate, re] = CLAIM[p] || ["?", /./];
    const bites = [], apart = [];
    for (const [k, v] of mp) {
        const n0 = mt.get(k)?.length ?? 0;
        if (v.length <= n0) continue;
        const [scen, c] = v[0], cls = classOf(c), ck = clockFor(dp, scen);
        let r = num(c), b = bnd(c);
        const ms = [...c.matchAll(/([\d.]+) ?ms\b/g)].map((m) => +m[1]).filter((x) => x !== b);
        if (cls === "time" && ms.length) r = [ms[0]];
        // a count of rows or frames is a duration of that many rows (bound one row); a reduced-motion fade's length
        // against R-11's 144 ms rest (judge8's own bound for it)
        const fr = /on (\d+) (frames|rows)/.exec(c), fd = /fade (\d+) values over ([\d.]+) ms/.exec(c);
        if (fr && ck?.median) { r = [+fr[1] * ck.median]; b = ck.median; }
        else if (fd) { r = [+fd[2]]; b = 144; }
        const vd = verdict({ cls, fail: true, reading: r[0], bound: b, interval: ck?.median, maxGap: ck?.max, lower: null, upper: null });
        const row = `${scen} [${cls}; rows median ${ck?.median ?? "?"} largest ${ck?.max ?? "?"} ms] ${v.length} against the tip's ${n0}: ${c.slice(0, 170)} -> ${vd.word}: ${vd.why}`;
        (re.test(c) ? bites : apart).push([vd.counts && vd.word === "RED", row]);
    }
    const counted = bites.filter(([x]) => x).length;
    const word = counted ? "BITES" : bites.length ? "bite printed (inside the margin or a pass that does not count)" : "does not bite on its clause";
    console.log(`${p.padEnd(12)} ${gate}: ${word} (${counted} counted of ${bites.length} added on the claimed clause; ${apart.length} other added clause(s) printed apart; tip ${T.length} failing clauses, plant ${P.length})`);
    for (const [, r] of bites) console.log(`    claimed  ${r}`);
    for (const [, r] of apart.slice(0, 6)) console.log(`    apart    ${r}`);
    if (apart.length > 6) console.log(`    apart    (+${apart.length - 6} more)`);
}
