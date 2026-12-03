// tables-r4.mjs: ROOT.md's round-4 tables, both engines, from readings/r4/:
//   <engine>-c.json, -c-r3.json, -c-o29.json  the critic's cells (probe-c.mjs), read as is;
//   <engine>-c5.json, -c5-o29.json, -rim5-figures.json, -o29-rim5-figures.json
//                                             the rim's cells on the cure and the port again,
//                                             after the stream rule lost its growth cap; they
//                                             replace the first reads of the same cells;
//   <engine>-figures.json, -quick-figures.json, -o29-figures.json, -pfold-<i>-figures.json
//                                             the seat's cells, through analyze.mjs.
// A missing file or cell reads as "-".
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const R = join(dirname(fileURLToPath(import.meta.url)), "../../readings/r4");
const ENGINES = ["chromium", "webkit"];
const NAME = { chromium: "Chromium", webkit: "WebKit" };
const load = (f) => (existsSync(join(R, f)) ? JSON.parse(readFileSync(join(R, f), "utf8")) : null);
const C = {}, F = {};
for (const e of ENGINES) {
    C[e] = {};
    for (const p of ["-c", "-c-r3", "-c-o29", "-c5", "-c5-o29"]) Object.assign(C[e], load(`${e}${p}.json`)?.cells ?? {});
    F[e] = { rim: {}, dock: {} };
    for (const p of ["", "-quick", "-o29", "-rim5", "-o29-rim5"]) {
        const d = load(`${e}${p}-figures.json`);
        if (d) for (const k of ["rim", "dock"]) Object.assign(F[e][k], d[k] ?? {});
    }
}
const f3 = (x) => (x == null ? "-" : (+x).toFixed(3).replace(/\.?0+$/, "") || "0");
const row = (cells) => `| ${cells.join(" | ")} |`;
const head = (cells) => [row(cells), row(cells.map(() => "---"))].join("\n");
const out = [];
const stream = (x) => (!x || x.error ? "-" : x.noBar ? "no bar" : !x.moved ? "did not move" : `${x.behind} % (${x.behindAfterFirst} %) / ${x.on} ms`);

out.push("STREAMS (behind, % of the sweep (behind from the stream's second frame) / ms the ring moves after the page stops)");
out.push(head(["page", "stream", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`])]));
const CASE = { notch: "twelve wheel notches", eo: "the page's ease-out, 80 % to 10 %", lin: "the page's +3 % a frame", smooth: "`scrollTo` smooth, 5 % to 70 %", pgdn: "Page Down three times", end: "End from 20 %" };
for (const h of [3000, 3930, 9000]) {
    for (const c of Object.keys(CASE)) {
        out.push(row([`${h} px`, CASE[c], ...ENGINES.flatMap((e) => ["r4-base", "r5-cure"].map((t) => stream(C[e][`${t}/rim/${h}/${c}`])))]));
    }
}
out.push("");
out.push("FIRST STEPS (the first frame's step, % of the sweep, cure)");
for (const e of ENGINES) out.push(`  ${e}: ${Object.entries(C[e]).filter(([k]) => k.startsWith("r5-cure/rim/") && !k.endsWith("drag")).map(([k, v]) => `${k.slice(12)} ${v.firstStep}`).join(", ")}`);
out.push("");

out.push("STREAMS ON ATLAS'S LINE");
out.push(head(["page", "stream", ...ENGINES.flatMap((e) => [`${NAME[e]} the line`, `${NAME[e]} with the port`])]));
for (const h of [3000, 3930, 9000]) {
    for (const c of Object.keys(CASE)) {
        out.push(row([`${h} px`, CASE[c], ...ENGINES.flatMap((e) => ["o29-base", "r5-o29"].map((t) => stream(C[e][`${t}/rim/${h}/${c}`])))]));
    }
}
out.push("");

out.push("ARIM (a jump from 20 % to 80 % with no wheel or touch: largest one-frame share / ms to land)");
out.push(head(["tree", "motion", ...ENGINES.flatMap((e) => [`${NAME[e]}: atlas's rule`, `${NAME[e]}: no host rule`])]));
for (const t of ["r4-base", "r5-cure", "o29-base", "r5-o29"]) {
    for (const m of ["no-preference", "reduce"]) {
        const a = (e, k) => { const x = C[e][`${t}/arim/${m}`]?.[k]; return x ? `${f3(x.share)} / ${x.landsIn} ms` : "-"; };
        out.push(row([t, m === "reduce" ? "Reduce Motion" : "allowed", ...ENGINES.flatMap((e) => [a(e, "atlasRule"), a(e, "noHostRule")])]));
    }
}
out.push("");

// The seat's jump cells.
const JUMPS = ["jw16", "jw50", "jw110", "jw150", "jj", "jn"];
out.push("JUMPS (the largest one-frame share of a jump, over all its frames; the cell; the longest frame)");
out.push(head(["page", "mode", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`])]));
const lands = {};
for (const [h, v] of [[3000, "motion"], [3930, "motion"], [9000, "motion"], [3000, "reduce"]]) {
    out.push(row([`${h} px`, v === "motion" ? "allowed" : "Reduce Motion", ...ENGINES.flatMap((e) => ["r4-base", "r5-cure"].map((t) => {
        const rs = JUMPS.map((j) => [j, F[e].rim[`${t}/${v}/h${h}-${j}`]]).filter(([, r]) => r);
        if (!rs.length) return "-";
        for (const [, r] of rs) lands[`${e}/${t}`] = (lands[`${e}/${t}`] ?? true) && r.lands;
        const top = rs.reduce((a, b) => (b[1].share > a[1].share ? b : a));
        return `${f3(top[1].share)} (${top[0]}); ${Math.max(...rs.map(([, r]) => r.longest))} ms`;
    }))]));
}
out.push(`Every jump cell lands: ${Object.entries(lands).map(([k, v]) => `${k} ${v}`).join(", ")}.`, "");
out.push("SEAT STREAMS (the seat's notches and flick, behind / on)");
for (const e of ENGINES) for (const t of ["r4-base", "r5-cure", "o29-base", "r5-o29"]) {
    const xs = [3000, 3930, 9000].flatMap((h) => ["notches", "flick"].map((c) => { const r = F[e].rim[`${t}/motion/h${h}-${c}`]; return r ? `${h} ${c} ${r.behind} % / ${r.on} ms` : null; })).filter(Boolean);
    if (xs.length) out.push(`  ${e} ${t}: ${xs.join("; ")}`);
}
for (const e of ENGINES) for (const t of ["o29-base", "r5-o29"]) {
    for (const v of ["motion", "reduce"]) {
        const rs = JUMPS.map((j) => F[e].rim[`${t}/${v}/h3000-${j}`]).filter(Boolean);
        if (rs.length) out.push(`  ${e} ${t} ${v} jumps on 3000 px: largest share ${f3(Math.max(...rs.map((r) => r.share)))}, all land ${rs.every((r) => r.lands)}`);
    }
}
out.push("");

out.push("RUN (mdock: a current seat appears, moves and leaves, 500 ms apart: the dock's width, largest one-frame share / any seat's width, largest one-frame share)");
out.push(head(["change", "motion", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`])]));
for (const [ch, label] of [["none-to-2nd", "none to the second"], ["2nd-to-4th", "the second to the fourth"], ["4th-to-none", "the fourth to none"]]) {
    for (const m of ["reduce", "no-preference"]) {
        out.push(row([label, m === "reduce" ? "Reduce Motion" : "allowed", ...ENGINES.flatMap((e) => ["r4-base", "r5-cure"].map((t) => {
            const x = (C[e][`${t}/run/${m}`] ?? []).find?.((r) => r.change === ch);
            return x ? `${x.rootShare == null ? "- (no change)" : f3(x.rootShare)} / ${f3(x.seatWidthShare)}` : "-";
        }))]));
    }
}
out.push("");

out.push("FOCUS (Escape from a run seat: where focus lands, 300 ms later)");
out.push(head(["dock", "motion", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`])]));
for (const [c, label] of [["kfocus", "keyframes' shape, from Back"], ["focus", "fourier's shape, from Colour"]]) {
    for (const m of ["reduce", "no-preference"]) {
        out.push(row([label, m === "reduce" ? "Reduce Motion" : "allowed", ...ENGINES.flatMap((e) => ["r4-base", "r5-cure"].map((t) => {
            const x = C[e][`${t}/${c}/${m}`];
            return x?.final ? `${x.final.name}${x.final.inCopy ? " (a copy)" : ""}` : "-";
        }))]));
    }
}
out.push("");

out.push("VEIL (Reduce Motion, daraksha's veil: the largest opacity of the plate or a copy of it / of a seat region or a copy; the most copies at once)");
out.push(head(["tree", ...ENGINES.map((e) => NAME[e])]));
for (const [t, label] of [["r4-base", "rc.3"], ["r4-cure", "round 3's cure"], ["r5-cure", "this round's cure"]]) {
    out.push(row([label, ...ENGINES.map((e) => { const x = C[e][`${t}/veil`]; return x && !x.error ? `${f3(x.plateMost)} / ${f3(x.regionMost)}; ${x.copiesMost}` : "-"; })]));
}
out.push("");

// The seat's dock cells.
const CH = [
    ["pdock-unmarked", "open"], ["pdock-unmarked", "close"], ["pdock-marked", "open"], ["pdock-marked", "close"],
    ["pfold", "fold"], ["kdock", "open"], ["kdock", "close"],
    ["rail-direct", "v-open"], ["rail-direct", "v-close"], ["rail-direct", "h-open"], ["rail-direct", "h-close"],
    ["rail-group", "v-open"], ["rail-group", "v-close"], ["rail-group", "h-open"], ["rail-group", "h-close"],
    ["pquick", "quick"],
];
const both = (get) => ENGINES.map((e) => get(F[e]) ?? "-").join(" · ");
out.push("DOCK (Reduce Motion; each cell Chromium · WebKit)");
out.push(head(["dock, change", "rc.3: largest frame share outside the overlap", "cure: overlap's lowest alpha / most backdrops", "cure: largest frame share outside", "cure: seats and rim, largest step at either place", "cure: seats and rim, largest move while shown"]));
const places = (r) => { if (!r) return null; const ks = ["ps", "pe", "rim"].filter((k) => r[k]); return ks.length ? f3(Math.max(...ks.flatMap((k) => [r[k].old, r[k].new]))) : "none"; };
const moves = (r) => { if (!r) return null; const ks = ["ps", "pe", "rim"].filter((k) => r[k]); return ks.length ? `${Math.max(...ks.map((k) => r[k].move))} px` : "none"; };
for (const [shape, name] of CH) {
    out.push(row([
        `${shape} ${name}`,
        both((G) => (G.dock[`r4-base/${shape}/${name}`] ? f3(G.dock[`r4-base/${shape}/${name}`].xShare) : null)),
        both((G) => { const r = G.dock[`r5-cure/${shape}/${name}`]; return r ? `${f3(r.oMin)} / ${r.oBd ?? "-"}` : null; }),
        both((G) => { const r = G.dock[`r5-cure/${shape}/${name}`]; return r ? f3(r.xShare) : null; }),
        both((G) => places(G.dock[`r5-cure/${shape}/${name}`])),
        both((G) => moves(G.dock[`r5-cure/${shape}/${name}`])),
    ]));
}
out.push("");
out.push("SEATS (each cell Chromium · WebKit)");
out.push(head(["seat", "rc.3: transition / largest frame share", "cure: transition / largest frame share"]));
for (const run of ["unmarked", "marked"]) {
    const s = (t) => both((G) => { const r = G.dock[`${t}/pdock-${run}/site`]; return r ? `${r.tr} / ${f3(r.share)}` : null; });
    out.push(row([`a site seat, ${run} run, its own \`opacity 144ms\``, s("r4-base"), s("r5-cure")]));
    const n = (t) => both((G) => { const r = G.dock[`${t}/pdock-${run}/name`]; return r ? `${r.tr} / ${f3(r.opacity.share)}, colour ${f3(r.red.share)}` : null; });
    out.push(row([`\`.hd-name\`, ${run} run`, n("r4-base"), n("r5-cure")]));
}
for (const run of ["direct", "group"]) for (const ax of ["v", "h"]) {
    const k = (t) => both((G) => { const r = G.dock[`${t}/rail-${run}/${ax}-seat`]; return r ? f3(r.seatShare) : null; });
    out.push(row([`rail, run=${run}, ${ax === "v" ? "vertical" : "horizontal"}: a seat change, any seat's box`, k("r4-base"), k("r5-cure")]));
}
out.push("");
out.push("PFOLD IN WEBKIT, READ AGAIN");
for (let i = 1; i <= 3; i++) {
    const d = load(`webkit-pfold-${i}-figures.json`);
    const r = d?.dock?.["r5-cure/pfold/fold"];
    out.push(`  run ${i}: ${r ? `outside ${f3(r.xShare)}, overlap ${f3(r.oMin)} / ${r.oBd}, at either place ${places(r)}, move while shown ${moves(r)}` : "-"}`);
}
console.log(out.join("\n"));
