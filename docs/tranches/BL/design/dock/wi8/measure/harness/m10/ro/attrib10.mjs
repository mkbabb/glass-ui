// attrib10.mjs <hold-out-dir> <dist-dir>: MEASURE-10 part H1 (RU-123). Each loop error's forcer (FINDING.md: the first
// callback in the error frame to run 2 ms or more) attributed by stack: its observer's creation stack, each /assets/
// frame mapped through the build's source maps to a source file and line. An error counts against the dock only when
// the forcer's first mapped frame is in useDockBody. Prints one line per error and a tally per row.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
const req = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { SourceMapConsumer } = req("source-map-js");
const [dir, dist] = process.argv.slice(2);
const maps = new Map();
function consumer(file) {
    if (!maps.has(file)) { const p = join(dist, "assets", file + ".map"); maps.set(file, existsSync(p) ? new SourceMapConsumer(JSON.parse(readFileSync(p, "utf8"))) : null); }
    return maps.get(file);
}
function mapFrame(line) {
    const m = /\/assets\/([^/:?#\s)]+\.js):(\d+):(\d+)/.exec(line);
    if (!m) return null;
    const c = consumer(m[1]);
    if (!c) return { chunk: m[1], src: null };
    const o = c.originalPositionFor({ line: +m[2], column: +m[3] - 1 });
    return { chunk: m[1], src: o.source ? o.source.replace(/^.*?\/(src|demo|node_modules)\//, "$1/") + ":" + o.line : null, name: o.name ?? null };
}
const out = {};
for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const rows = JSON.parse(readFileSync(join(dir, f), "utf8"));
    const row = f.replace(/\.json$/, "");
    const t = (out[row] = { cells: 0, red: 0, errors: 0, dock: 0, forcers: {} });
    for (const r of rows) {
        if (r.noReading) { console.log(row, r.cell, "NO READING", r.noReading); continue; }
        t.cells++; if ((r.forcers ?? []).length) t.red++;
        for (const e of r.forcers ?? []) {
            t.errors++;
            const frames = (e.stack ?? []).map(mapFrame).filter(Boolean);
            const first = frames.find((x) => x.src) ?? frames[0] ?? null;
            const who = e.forcer ? (first?.src ?? first?.chunk ?? "unmapped") : "no callback >= 2 ms in the error frame";
            const dock = /useDockBody/.test(who);
            if (dock) t.dock++;
            const key = who.replace(/:\d+$/, "");
            t.forcers[key] = (t.forcers[key] ?? 0) + 1;
            console.log(`${row} | ${r.cell} | error frame ${e.errFrame} t=${e.t} | forcer ${e.forcer ? `obs#${e.forcer.id} ${e.forcer.ms} ms on ${(e.forcer.entries ?? []).slice(0, 2).map((x) => `${x.el} ${x.bb.join("x")}`).join(", ")}` : "none"} | ${who}${dock ? "  << DOCK" : ""} | stack ${frames.slice(0, 3).map((x) => x.src ?? x.chunk).join(" < ")} | targets ${(e.targets ?? []).slice(0, 2).join(" ; ")}`);
        }
    }
}
for (const [row, t] of Object.entries(out)) console.log(`TALLY ${row}: ${t.red}/${t.cells} cells red, ${t.errors} loop errors, ${t.dock} attributed to useDockBody; forcers ${JSON.stringify(t.forcers)}`);
// The dock's own deliveries per row: observers whose first mapped creation frame is in src/components/dock/, their
// deliveries, the longest callback, and how many ran 2 ms or more.
for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const rows = JSON.parse(readFileSync(join(dir, f), "utf8"));
    let obs = 0, del = 0, max = 0, long = 0; const files = {};
    for (const r of rows) {
        if (r.noReading) continue;
        const dockIds = new Set();
        for (const o of r.obs ?? []) {
            const fr = (o.stack ?? []).map(mapFrame).filter((x) => x?.src);
            const src = fr.find((x) => /src\/components\/dock\//.test(x.src))?.src;
            if (src && /src\/components\/dock\//.test(fr[0]?.src ?? "")) { dockIds.add(o.id); obs++; const k = src.replace(/:\d+$/, ""); files[k] = (files[k] ?? 0) + 1; }
        }
        for (const l of r.log ?? []) if (dockIds.has(l.id)) { del++; max = Math.max(max, l.ms ?? 0); if ((l.ms ?? 0) >= 2) long++; }
    }
    console.log(`DOCK ${f.replace(/\.json$/, "")}: ${obs} dock observers over the cells ${JSON.stringify(files)}, ${del} deliveries, longest ${max} ms, ${long} at 2 ms or more`);
}
