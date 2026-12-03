// fill.mjs: puts tables-r4.mjs's tables into ROOT.md where it holds {{NAME}}, and writes
// readings/r4/tables.txt. A marker whose table is not in the output is left as it is.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const LANE = join(HERE, "../..");
const text = execFileSync("node", [join(HERE, "tables-r4.mjs")], { encoding: "utf8" });
writeFileSync(join(LANE, "readings/r4/tables.txt"), text);
const sections = {};
let cur = null;
for (const line of text.split("\n")) {
    if (/^[A-Z][A-Z' ,]+/.test(line) && !line.startsWith("|")) { cur = line.split(" (")[0].trim(); sections[cur] = []; continue; }
    if (cur && line.startsWith("|")) sections[cur].push(line);
}
// The seat's streams as a table.
const load = (f) => (existsSync(join(LANE, "readings/r4", f)) ? JSON.parse(readFileSync(join(LANE, "readings/r4", f), "utf8")) : null);
const rim = {};
for (const e of ["chromium", "webkit"]) { rim[e] = {}; for (const p of ["", "-o29"]) Object.assign(rim[e], load(`${e}${p}-figures.json`)?.rim ?? {}); }
const seat = (trees, names) => {
    const rows = [`| page | case | ${["Chromium", "WebKit"].flatMap((n) => names.map((t) => `${n} ${t}`)).join(" | ")} |`, `| --- | --- | ${["Chromium", "WebKit"].flatMap(() => names.map(() => "---")).join(" | ")} |`];
    for (const h of [3000, 3930, 9000]) for (const c of ["notches", "flick"]) {
        rows.push(`| ${h} px | ${c === "notches" ? "twelve notches" : "the flick"} | ${["chromium", "webkit"].flatMap((e) => trees.map((t) => { const r = rim[e][`${t}/motion/h${h}-${c}`]; return r ? `${r.behind} % / ${r.on} ms` : "-"; })).join(" | ")} |`);
    }
    return rows;
};
sections.SEATTABLE = seat(["r4-base", "r5-cure"], ["rc.3", "cure"]);
sections.O29SEATTABLE = seat(["o29-base", "r5-o29"], ["the line", "with the port"]);
const MAP = { STREAMS: "STREAMS", ARIM: "ARIM", JUMPS: "JUMPS", DOCK: "DOCK", RUN: "RUN", FOCUS: "FOCUS", VEIL: "VEIL", SEATS: "SEATS", O29STREAMS: "STREAMS ON ATLAS'S LINE", SEATSTREAMS: "SEATTABLE", O29SEAT: "O29SEATTABLE" };
const p = process.argv[2] ?? join(LANE, "ROOT.md");
let root = readFileSync(p, "utf8");
for (const [marker, name] of Object.entries(MAP)) {
    const rows = sections[name];
    if (rows?.length && root.includes(`{{${marker}}}`)) root = root.replace(`{{${marker}}}`, rows.join("\n"));
}
writeFileSync(p, root);
console.log("left:", [...root.matchAll(/\{\{([A-Z0-9]+)\}\}/g)].map((m) => m[1]).join(", "));
