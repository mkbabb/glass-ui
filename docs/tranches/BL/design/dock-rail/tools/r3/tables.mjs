// tables.mjs: ROOT.md's tables from analyze.mjs's figures, both engines
// (readings/r3/<engine>{,-quick,-leave,-o29}-figures.json; a missing file reads as "-").
import { existsSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const R = join(dirname(fileURLToPath(import.meta.url)), "../../readings/r3");
const ENGINES = ["chromium", "webkit"];
const NAME = { chromium: "Chromium", webkit: "WebKit" };
const fig = {};
for (const e of ENGINES) {
    fig[e] = { rim: {}, dock: {}, trig: {}, browser: "-" };
    for (const part of ["", "-quick", "-leave", "-o29"]) {
        const f = join(R, `${e}${part}-figures.json`);
        if (!existsSync(f)) continue;
        const d = JSON.parse(readFileSync(f, "utf8"));
        fig[e].browser = d.browser;
        for (const k of ["rim", "dock", "trig"]) Object.assign(fig[e][k], d[k] ?? {});
    }
}
const f3 = (x) => (x == null ? "-" : (+x).toFixed(3).replace(/\.?0+$/, "") || "0");
const pct = (x) => (x == null ? "-" : `${(+x).toFixed(2)} %`);
const row = (cells) => `| ${cells.join(" | ")} |`;
const head = (cells) => [row(cells), row(cells.map(() => "---"))].join("\n");
const both = (get) => ENGINES.map((e) => get(fig[e]) ?? "-").join(" · ");
const out = [];
out.push(`Browsers: ${ENGINES.map((e) => `${NAME[e]} ${fig[e].browser}`).join(", ")}.`, "");

// Rim streams.
out.push("RIM-STREAMS", head(["page (a notch, in % of the sweep)", "case", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`])]));
const notch = { 3000: 4.76, 3930: 3.3, 9000: 1.23 };
for (const h of [3000, 3930, 9000]) {
    for (const c of ["notches", "flick"]) {
        const cell = (e, t) => {
            const r = fig[e].rim[`${t}/motion/h${h}-${c}`];
            return r ? `${pct(r.behind)} / ${r.on} ms` : "-";
        };
        out.push(row([`${h} px (${notch[h]} %)`, c === "notches" ? "twelve notches" : "the 6.3 % flick", ...ENGINES.flatMap((e) => [cell(e, "r4-base"), cell(e, "r4-cure")])]));
    }
}
out.push("");

// Rim jumps: the largest share per page and mode, with the cell that took it.
out.push("RIM-JUMPS", head(["page", "mode", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure: all frames; on-time frames; the longest frame`])]));
const JUMPS = ["jw16", "jw50", "jw110", "jw150", "jj", "jn"];
const lands = {};
for (const [h, v] of [[3000, "motion"], [3930, "motion"], [9000, "motion"], [3000, "reduce"]]) {
    const cells = ENGINES.flatMap((e) =>
        ["r4-base", "r4-cure"].flatMap((t) => {
            const rs = JUMPS.map((j) => [j, fig[e].rim[`${t}/${v}/h${h}-${j}`]]).filter(([, r]) => r);
            if (!rs.length) return ["-"];
            for (const [, r] of rs) lands[`${e}/${t}`] = (lands[`${e}/${t}`] ?? true) && r.lands;
            const top = rs.reduce((a, b) => (b[1].share > a[1].share ? b : a));
            const timely = rs.reduce((a, b) => (b[1].timely > a[1].timely ? b : a));
            const longest = Math.max(...rs.map(([, r]) => r.longest));
            const s = `${f3(top[1].share)} (${top[0]})`;
            return t === "r4-cure" ? [`${s}; ${f3(timely[1].timely)} (${timely[0]}); ${longest} ms`] : [s];
        }),
    );
    out.push(row([`${h} px`, v === "motion" ? "motion" : "Reduce Motion", ...cells]));
}
out.push("", `Every jump cell lands on its value: ${Object.entries(lands).map(([k, v]) => `${k} ${v}`).join(", ")}.`, "");

// Rim on atlas's line.
out.push("RIM-O29", head(["page", "case", ...ENGINES.flatMap((e) => [`${NAME[e]} the line`, `${NAME[e]} with the port`])]));
for (const h of [3000, 3930, 9000]) {
    for (const c of ["notches", "flick"]) {
        const cell = (e, t) => {
            const r = fig[e].rim[`${t}/motion/h${h}-${c}`];
            return r ? `${pct(r.behind)} / ${r.on} ms` : "-";
        };
        out.push(row([`${h} px`, c, ...ENGINES.flatMap((e) => [cell(e, "o29-base"), cell(e, "r3-o29")])]));
    }
}
const o29j = (e, t, v) => {
    const rs = JUMPS.map((j) => fig[e].rim[`${t}/${v}/h3000-${j}`]).filter(Boolean);
    if (!rs.length) return "-";
    return `${f3(Math.max(...rs.map((r) => r.share)))}${rs.every((r) => r.lands) ? "" : " (one does not land)"}`;
};
for (const v of ["motion", "reduce"]) {
    out.push(row(["3000 px, the jump cells' largest share", v, ...ENGINES.flatMap((e) => [o29j(e, "o29-base", v), o29j(e, "r3-o29", v)])]));
}
out.push("");

// Dock changes.
const CH = [
    ["pdock-unmarked", "open"], ["pdock-unmarked", "close"], ["pdock-marked", "open"], ["pdock-marked", "close"],
    ["pfold", "fold"], ["kdock", "open"], ["kdock", "close"],
    ["rail-direct", "v-open"], ["rail-direct", "v-close"], ["rail-direct", "h-open"], ["rail-direct", "h-close"],
    ["rail-group", "v-open"], ["rail-group", "v-close"], ["rail-group", "h-open"], ["rail-group", "h-close"],
    ["pquick", "quick"],
];
out.push("DOCK", head(["dock, change", "rc.3: largest frame share outside the overlap", "cure: overlap's lowest alpha / most backdrops", "cure: largest frame share outside", "cure: seats and rim, largest step at either place", "cure: seats and rim, largest move while shown"]));
for (const [shape, name] of CH) {
    const g = (e, t) => fig[e].dock[`${t}/${shape}/${name}`];
    const places = (r) => {
        if (!r) return null;
        const ks = ["ps", "pe", "rim"].filter((k) => r[k]);
        if (!ks.length) return "none";
        return f3(Math.max(...ks.flatMap((k) => [r[k].old, r[k].new])));
    };
    const moves = (r) => {
        if (!r) return null;
        const ks = ["ps", "pe", "rim"].filter((k) => r[k]);
        if (!ks.length) return "none";
        return `${Math.max(...ks.map((k) => r[k].move))} px`;
    };
    out.push(row([
        `${shape} ${name}`,
        both((F) => (F.dock[`r4-base/${shape}/${name}`] ? f3(F.dock[`r4-base/${shape}/${name}`].xShare) : null)),
        both((F) => { const r = F.dock[`r4-cure/${shape}/${name}`]; return r ? `${f3(r.oMin)} / ${r.oBd ?? "-"}` : null; }),
        both((F) => { const r = F.dock[`r4-cure/${shape}/${name}`]; return r ? `${f3(r.xShare)}${r.xBd > 1 ? ` (${r.xBd} backdrops)` : ""}` : null; }),
        both((F) => places(F.dock[`r4-cure/${shape}/${name}`])),
        both((F) => moves(F.dock[`r4-cure/${shape}/${name}`])),
    ]));
}
out.push("", "Each cell is Chromium · WebKit.", "");

// Site fades and seat change.
out.push("SEATS", head(["seat", "rc.3: transition / largest frame share", "cure: transition / largest frame share"]));
for (const run of ["unmarked", "marked"]) {
    const s = (t) => both((F) => { const r = F.dock[`${t}/pdock-${run}/site`]; return r ? `${r.tr} / ${f3(r.share)}` : null; });
    out.push(row([`a site seat, ${run} run, its own \`opacity 144ms\``, s("r4-base"), s("r4-cure")]));
    const n = (t) => both((F) => { const r = F.dock[`${t}/pdock-${run}/name`]; return r ? `${r.tr} / ${f3(r.opacity.share)}, colour ${f3(r.red.share)}` : null; });
    out.push(row([`\`.hd-name\`, ${run} run`, n("r4-base"), n("r4-cure")]));
}
for (const run of ["direct", "group"]) {
    for (const ax of ["v", "h"]) {
        const k = (t) => both((F) => { const r = F.dock[`${t}/rail-${run}/${ax}-seat`]; return r ? f3(r.seatShare) : null; });
        out.push(row([`rail, run=${run}, ${ax === "v" ? "vertical" : "horizontal"}: a seat change, largest frame share of any seat's box`, k("r4-base"), k("r4-cure")]));
    }
}
out.push("", "Each cell is Chromium · WebKit.", "");

// Triggers.
out.push("TRIG", head(["opened by", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`, `${NAME[e]} over landing.patch`, `${NAME[e]} with GM-8.over-leave`])]));
for (const [v, sub, label] of [
    ["mouse-light", "select-key", "Select, keyboard"], ["mouse-light", "select-press", "Select, mouse press"],
    ["mouse-light", "dropdown-key", "DropdownMenu, keyboard"], ["mouse-light", "dropdown-press", "DropdownMenu, mouse press"],
    ["touch-light", "select-press", "Select, held touch"], ["touch-light", "dropdown-press", "DropdownMenu, held touch"],
]) {
    const c = (e, t) => {
        const r = fig[e].trig[`${t}/${v}/${sub}`];
        if (!r) return "-";
        const smallest = Math.min(...String(r.scales).split(" ").map(Number).filter(Number.isFinite));
        return `${r.listMove} px, scale ${smallest.toFixed(2)}`;
    };
    out.push(row([label, ...ENGINES.flatMap((e) => ["r4-base", "r4-cure", "r4-lbase", "r4-leave"].map((t) => c(e, t)))]));
}
out.push("");
out.push("PAINT", head(["", ...ENGINES.flatMap((e) => [`${NAME[e]} rc.3`, `${NAME[e]} cure`])]));
const alpha = (s) => { const m = /\/\s*([\d.]+)\)/.exec(s ?? ""); return m ? (+m[1]).toFixed(2) : s === "rgba(0, 0, 0, 0)" ? "0" : "-"; };
for (const scheme of ["light", "dark"]) {
    const c = (e, t) => {
        const r = fig[e].trig[`${t}/mouse-${scheme}/paint`];
        return r ? `hover ${alpha(r.hover.bg)}, press ${alpha(r.press.bg)}, scale ${r.press.scale}` : "-";
    };
    out.push(row([scheme, ...ENGINES.flatMap((e) => [c(e, "r4-base"), c(e, "r4-cure")])]));
}
console.log(out.join("\n"));

// Pixels: the overlap at the change's first frame, and "toward" through the fade.
console.log("\nPIX");
console.log(head(["change", ...ENGINES.flatMap((e) => [`${NAME[e]}: the first frame off the old rest frame (of the page's own difference)`, `${NAME[e]}: "toward" through the fade`])]));
const pix = {};
for (const e of ENGINES) {
    const f = join(R, `${e}-pix-figures.json`);
    pix[e] = existsSync(f) ? (Object.values(JSON.parse(readFileSync(f, "utf8")).cells)[0] ?? {}) : {};
}
for (const [k, label] of [["built-v-open", "vertical, open"], ["built-v-close", "vertical, close"], ["built-h-open", "horizontal, open"], ["built-h-close", "horizontal, close"]]) {
    console.log(row([label, ...ENGINES.flatMap((e) => {
        const r = pix[e][k];
        if (!r) return ["-", "-"];
        const tw = r.seeks.map((s) => s.toward);
        return [`${r.seeks[0].dev.toFixed(2)} (${(r.seeks[0].dev / r.page).toFixed(3)})`, `${Math.min(...tw).toFixed(3)} to ${Math.max(...tw).toFixed(3)}`];
    })]));
}
