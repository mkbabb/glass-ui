// covmap12.mjs selectors <tree> <out.json> | map <tree> <unit-raw-dir> <tour.json> <dist-dir> <selectors.json> <out-prefix>
// MEASURE-12 part H.4, the resume (RU-268 (c) as amended M10): the coverage table over src/components/dock.
//   selectors  every selector of the dock's own style files (src/components/dock/styles/**/*.css), comments out, each
//              rule's selector list split, nested rules joined to their parent, and each selector stripped of the
//              state pseudo-classes and pseudo-elements it styles through (:hover, :active, :focus*, ::before, ...),
//              so querySelector can test whether the element it styles exists. Out: [{ file, line, sel, test }].
//   map        the table. Units: V8 coverage that Node wrote while the 45 dock unit files ran under Vitest (NODE_V8_COVERAGE
//              with --enable-source-maps, so each transformed module carries its source map in the file's
//              source-map-cache). The harness tour: Playwright's JS coverage of the demo build's bundles (m12/covtour12.mjs),
//              mapped through each bundle's .map. A byte's count is its innermost V8 range's; a source line is run where any
//              of its mapped segments ran, unrun where it has segments and none ran, and not reported where nothing maps to
//              it (types, comments). Each .ts and .vue code line (s8/codelines.mjs's rule) is printed per file as run by the
//              units, by the tour, by neither (the candidates, with their text). CSS by selector use: each rule whose
//              selectors matched nothing in any state the tour reached. The G-14 specs' own coverage is not in this table.
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { TraceMap, eachMapping } = require("@jridgewell/trace-mapping");
const [mode, tree] = process.argv.slice(2);
const D = "src/components/dock";
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
if (mode === "selectors") {
    const out = [];
    const STRIP = /::?(?:hover|active|focus-visible|focus-within|focus|visited|before|after|backdrop|marker|selection|placeholder|-webkit-[a-z-]+|-moz-[a-z-]+|popover-open|target)(?![\w-])/g;
    for (const f of walk(join(tree, D, "styles")).filter((x) => x.endsWith(".css"))) {
        const src = readFileSync(f, "utf8");
        // blank comments out, keeping offsets
        const text = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
        const stack = []; let i = 0, start = 0;
        const lineAt = (k) => text.slice(0, k).split("\n").length;
        while (i < text.length) {
            const ch = text[i];
            if (ch === "{") {
                const pre = text.slice(start, i).trim(); const lastSemi = pre.lastIndexOf(";"); const prelude = (lastSemi >= 0 ? pre.slice(lastSemi + 1) : pre).trim();
                const parent = [...stack].reverse().find((s) => s.style);
                if (prelude && !prelude.startsWith("@") && !/^(from|to|\d+%)/.test(prelude)) {
                    const sels = prelude.split(/,(?![^()]*\))/).map((s) => s.trim()).filter(Boolean);
                    const full = sels.map((s) => (parent ? (s.includes("&") ? s.replace(/&/g, `:is(${parent.sel})`) : `:is(${parent.sel}) ${s}`) : s));
                    for (const s of full) { let t = s.replace(STRIP, "").replace(/:is\(\s*\)/g, "").replace(/\s+/g, " ").trim(); if (!t || /[>+~]$/.test(t)) t = t.replace(/[>+~]\s*$/, "").trim(); out.push({ file: f.slice(tree.length + 1), line: lineAt(i), sel: s, test: t || "*" }); }
                    stack.push({ style: true, sel: full.join(", ") });
                } else stack.push({ style: false });
                i++; start = i; continue;
            }
            if (ch === "}") { stack.pop(); i++; start = i; continue; }
            if (ch === ";") { start = i + 1; }
            i++;
        }
    }
    writeFileSync(process.argv[4], JSON.stringify(out));
    console.log(`${out.length} selectors from ${new Set(out.map((x) => x.file)).size} files`);
    process.exit(0);
}
// ---- map
const [, , unitDir, tourFile, distDir, selFile, prefix] = process.argv.slice(2);
const files = walk(join(tree, D)).filter((f) => /\.(ts|vue)$/.test(f) && !/\.test\.ts$/.test(f) && !f.includes("/styles/"));
const codeLines = (src) => { const lines = src.split("\n"); let inBlock = false, inHtml = false; return lines.map((line) => { const t = line.trim(); let kind = inBlock || inHtml ? "c" : t === "" ? "b" : t.startsWith("//") || t.startsWith("/*") || t.startsWith("<!--") ? "c" : "code"; let i = 0; while (i < line.length) { if (inBlock) { const j = line.indexOf("*/", i); if (j < 0) break; inBlock = false; i = j + 2; continue; } if (inHtml) { const j = line.indexOf("-->", i); if (j < 0) break; inHtml = false; i = j + 3; continue; } const a = line.indexOf("/*", i), h = line.indexOf("<!--", i), s = line.indexOf("//", i); const c = [[a, "a"], [h, "h"], [s, "s"]].filter(([k]) => k >= 0).sort((x, y) => x[0] - y[0]); if (!c.length) break; const [k, w] = c[0]; if (w === "s") { if (k > 0 && line[k - 1] === ":") { i = k + 2; continue; } break; } if (w === "a") { inBlock = true; i = k + 2; } else { inHtml = true; i = k + 4; } } return kind === "code"; }); };
// per absolute source path, per 1-based line: { run: bool, seen: bool } for each source kind
const table = new Map(); // path -> { unit: Map<line,bool>, tour: Map<line,bool> }
const mark = (kind, path, line, ran) => { const p = resolve(path); if (!p.includes(`/${D}/`)) return; let t = table.get(p); if (!t) table.set(p, (t = { unit: new Map(), tour: new Map() })); const m = t[kind]; m.set(line, (m.get(line) ?? false) || ran); };
const countsOf = (len, functions) => { const c = new Int32Array(len).fill(-1); const ranges = functions.flatMap((f) => f.ranges).sort((a, b) => (b.endOffset - b.startOffset) - (a.endOffset - a.startOffset)); for (const r of ranges) c.fill(r.count, Math.max(0, r.startOffset), Math.min(len, r.endOffset)); return c; };
const lineStarts = (lens) => { const s = [0]; for (let i = 0; i < lens.length; i++) s.push(s[i] + lens[i] + 1); return s; };
let unitScripts = 0, unitMapped = 0;
// Vitest runs each module as `'use strict';async (<11 names>)=>{{` + code + `\n}}` through vm (vitest
// module-evaluator.js:192), so a V8 offset less the prefix's length is an offset into the code. Node keeps no map for
// it; Vitest's module cache (COV_CACHE, `experimental.fsModuleCache`) holds each module's code as the worker ran it with
// its inline map, then `\n//# vitestCache=` and the module's metadata in base64; the worker evaluates the whole file.
const PREFIX = `'use strict';async (${["__vite_ssr_exports__", "__vite_ssr_import_meta__", "__vite_ssr_import__", "__vite_ssr_dynamic_import__", "__vite_ssr_exportAll__", "__vite_ssr_exportName__", "__filename", "__dirname", "module", "exports", "require"].join(",")})=>{{`.length;
const cached = new Map(); // file -> [{ code, map }]
if (process.env.COV_CACHE && existsSync(process.env.COV_CACHE)) {
    for (const f of walk(process.env.COV_CACHE)) {
        const text = readFileSync(f, "utf8"); const k = text.lastIndexOf("\n//# vitestCache="); if (k < 0) continue;
        const code = text.slice(0, k); let meta; try { meta = JSON.parse(Buffer.from(text.slice(k + 17), "base64").toString("utf8")); } catch { continue; }
        // the metadata is flatted's form: an array whose first entry names the others by index
        const file = Array.isArray(meta) ? meta[+meta[0].file] : (meta.file ?? meta.id); if (typeof file !== "string" || !file.includes(`/${D}/`)) continue;
        const m = code.match(/\/\/# sourceMappingURL=data:application\/json;base64,([A-Za-z0-9+/=]+)\s*$/); if (!m) continue;
        // the worker evaluates the cache file whole (the code, then the cache comment), so its length is the file's
        const list = cached.get(file) ?? []; list.push({ code, whole: text.length, map: JSON.parse(Buffer.from(m[1], "base64").toString("utf8")) }); cached.set(file, list);
    }
}
let unitFromCache = 0, unitNoMatch = 0;
if (unitDir && existsSync(unitDir)) {
    for (const f of readdirSync(unitDir).filter((x) => x.endsWith(".json"))) {
        const raw = JSON.parse(readFileSync(join(unitDir, f), "utf8"));
        const cache = raw["source-map-cache"] ?? {};
        for (const r of raw.result ?? []) {
            const url = r.url.startsWith("file://") ? fileURLToPath(r.url) : r.url;
            if (!url.includes(`/${D}/`)) continue;
            unitScripts++;
            const sm = cache[r.url] ?? cache[`file://${url}`];
            if (!sm?.data || !sm.lineLengths) {
                const total = r.functions[0]?.ranges[0]?.endOffset ?? 0;
                const hit = (cached.get(url) ?? []).find((e) => PREFIX + e.whole + 3 === total);
                if (!hit) { unitNoMatch++; continue; }
                unitMapped++; unitFromCache++;
                const lens = hit.code.split("\n").map((l) => l.length); const starts = lineStarts(lens); const len = hit.code.length;
                const all = countsOf(total, r.functions);
                const tm = new TraceMap(hit.map, url);
                eachMapping(tm, (m) => { if (m.source == null || m.originalLine == null) return; const off = starts[m.generatedLine - 1] + m.generatedColumn; if (off >= len) return; const src = m.source.startsWith("file://") ? fileURLToPath(m.source) : m.source.startsWith("/") ? m.source : resolve(dirname(url), m.source); mark("unit", src, m.originalLine, all[PREFIX + off] > 0); });
                continue;
            }
            unitMapped++;
            const starts = lineStarts(sm.lineLengths); const len = starts.at(-1);
            const counts = countsOf(len, r.functions);
            const tm = new TraceMap(sm.data, url);
            eachMapping(tm, (m) => { if (m.source == null || m.originalLine == null || m.generatedLine <= 1) return; const off = starts[m.generatedLine - 1] + m.generatedColumn; if (off >= len) return; const src = resolve(dirname(url), m.source.startsWith("/") ? m.source : m.source); mark("unit", m.source.startsWith("/") ? m.source : src, m.originalLine, counts[off] > 0); });
        }
    }
}
let tourScripts = 0;
const tour = existsSync(tourFile) ? JSON.parse(readFileSync(tourFile, "utf8")) : { js: [], matched: [] };
for (const e of tour.js) {
    const name = new URL(e.url).pathname.split("/").pop(); const file = join(distDir, "assets", name);
    if (!existsSync(file) || !existsSync(`${file}.map`)) continue;
    const text = readFileSync(file, "utf8"); const lens = text.split("\n").map((l) => l.length); const starts = lineStarts(lens); const len = text.length;
    const counts = countsOf(len, e.functions);
    const map = JSON.parse(readFileSync(`${file}.map`, "utf8")); if (!map.sources?.some((s) => s.includes(`${D}/`))) continue;
    tourScripts++;
    const tm = new TraceMap(map, `file://${file}`);
    eachMapping(tm, (m) => { if (m.source == null || m.originalLine == null) return; const off = starts[m.generatedLine - 1] + m.generatedColumn; if (off >= len) return; mark("tour", m.source.startsWith("file://") ? fileURLToPath(m.source) : resolve(dirname(file), m.source), m.originalLine, counts[off] > 0); });
}
const rows = []; const cand = [];
let T = { code: 0, mapped: 0, unit: 0, tour: 0, neither: 0 };
for (const f of files.sort()) {
    const src = readFileSync(f, "utf8"); const isCode = codeLines(src); const lines = src.split("\n");
    const t = table.get(resolve(f)) ?? { unit: new Map(), tour: new Map() };
    const r = { file: f.slice(tree.length + D.length + 2), code: 0, mapped: 0, unit: 0, tour: 0, neither: 0, ranges: [] };
    let run = null;
    for (let i = 0; i < lines.length; i++) {
        if (!isCode[i]) continue; r.code++;
        const ln = i + 1; const seen = t.unit.has(ln) || t.tour.has(ln); if (!seen) continue; r.mapped++;
        const u = t.unit.get(ln) === true, w = t.tour.get(ln) === true;
        if (u) r.unit++; if (w) r.tour++;
        if (!u && !w) { r.neither++; if (run && run[1] === ln - 1) run[1] = ln; else r.ranges.push((run = [ln, ln])); }
    }
    for (const [a, b] of r.ranges) cand.push(`${r.file}:${a}${b > a ? "-" + b : ""}  ${lines[a - 1].trim().slice(0, 110)}`);
    for (const k of ["code", "mapped", "unit", "tour", "neither"]) T[k] += r[k];
    rows.push(r);
}
const sels = existsSync(selFile) ? JSON.parse(readFileSync(selFile, "utf8")) : [];
const matched = new Set(tour.matched ?? []);
const rules = new Map(); for (const s of sels) { const k = `${s.file}:${s.line}`; const r = rules.get(k) ?? { file: s.file, line: s.line, sels: [], hit: false }; r.sels.push(s.sel); if (matched.has(s.test)) r.hit = true; rules.set(k, r); }
const cssUnused = [...rules.values()].filter((r) => !r.hit);
const txt = [
    `RU-268 (c), the coverage table over ${D} (code lines by s8/codelines.mjs's rule; .ts and .vue; styles by selector use)`,
    `units: ${unitScripts} dock modules seen in Node's coverage, ${unitMapped} with a source map (${unitFromCache} through Vitest's module cache, ${unitNoMatch} with no cached code of the run's length); harness tour: ${tourScripts} bundles holding dock code, ${tour.cells?.length ?? 0} cell loads, ${tour.states ?? 0} states sampled for selectors`,
    `in all: ${T.code} code lines, ${T.mapped} with mapped code, run by the units ${T.unit}, by the tour ${T.tour}, by neither ${T.neither}`,
    ...rows.map((r) => `  ${String(r.code).padStart(5)} code ${String(r.mapped).padStart(5)} mapped ${String(r.unit).padStart(5)} units ${String(r.tour).padStart(5)} tour ${String(r.neither).padStart(4)} neither  ${r.file}`),
    `CSS: ${rules.size} rules, ${rules.size - cssUnused.length} matched in some state of the tour, ${cssUnused.length} never matched:`,
    ...cssUnused.map((r) => `  ${r.file}:${r.line}  ${r.sels.join(", ").slice(0, 140)}`),
    `code lines run by neither (the candidates; each is read for its asker before it goes):`,
    ...cand.map((c) => `  ${c}`),
];
writeFileSync(`${prefix}.txt`, txt.join("\n") + "\n");
writeFileSync(`${prefix}.json`, JSON.stringify({ totals: T, rows, cssUnused, candidates: cand }));
console.log(txt.slice(0, 3).join("\n"));
