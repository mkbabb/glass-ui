// Writes CENSUS.md from the readings and the per-name notes in tools/notes.mjs.
// node tools/gen.mjs
import fs from "node:fs";
import path from "node:path";
import { SECTIONS, HEAD, TAIL, CHANGES } from "./notes.mjs";
const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const BUILT = /(^|\/)www\/glass\/|^bench\/paired\/sheets\/|^bench\/corpus\//;
const read = (f) => fs.readFileSync(path.join(D, "readings", f), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const siteRows = fs.readFileSync(path.join(D, "tools/sites.tsv"), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const refName = Object.fromEntries(siteRows.map((s) => [s[3], s[2]]));
const hits = read("hits.tsv");
const props = read("props.tsv");
const SITE_LABEL = { atlas: "atlas", sci: "sci dashboards", hassio: "Home Assistant", valuejs: "value.js", keyframes: "keyframes.js", fourier: "fourier", daraksha: "daraksha", gaggle: "gaggle", slides: "slides", wedding: "invitation and tracker", speedtest: "speedtest", dns: "dns-analysis" };
const ORDER = Object.keys(SITE_LABEL);
const md = (s) => s.replace(/\|/g, "\\|").replace(/`/g, "'");

function rowsFor(sec) {
  const rx = sec.filter ? new RegExp(sec.filter) : null;
  const out = [];
  for (const k of sec.keys || []) {
    for (const r of hits) if (r[0] === k && (!rx || rx.test(r[6]))) out.push({ site: r[2], sha: r[3], p: r[4], ln: r[5], text: r[6] });
    for (const r of props) if (r[0] === k && (!rx || rx.test(`${r[7]}=${r[8]}`))) out.push({ site: r[2], sha: r[3], p: r[4], ln: r[5], text: `<${r[6]} ${r[7]}${r[8] ? `="${r[8]}"` : ""}> (${r[9]})` });
  }
  return out;
}

function glassBlock(rows, cap) {
  const g = rows.filter((r) => r.site === "glass");
  if (!g.length) return "Glass readers on the tree: none.\n";
  const area = {};
  for (const r of g) { const a = r.p.startsWith("src/") ? "src" : r.p.split("/")[0]; (area[a] ??= new Set()).add(r.p); }
  const src = [...new Map(g.filter((r) => r.p.startsWith("src/") && !/^\s*(\/\/|\*|\/\*)/.test(r.text)).map((r) => [`${r.p}:${r.ln}`, r])).values()];
  let s = `Glass readers on the tree, by file: ${Object.entries(area).map(([a, set]) => `${a} ${set.size}`).join(", ")}.`;
  if (src.length) {
    s += ` Code lines in \`src\` (comments left out)${src.length > cap ? `, the first ${cap} of ${src.length}` : ""}:\n\n`;
    s += src.slice(0, cap).map((r) => `- \`${r.p}:${r.ln}\` ${md(r.text).slice(0, 140)}`).join("\n") + "\n";
  } else s += " No code line in `src` outside comments.\n";
  return s;
}

function siteBlock(rows, cap) {
  const by = {};
  const built = {};
  for (const r of rows) {
    if (r.site === "glass") continue;
    if (BUILT.test(r.p)) { (built[r.site] ??= new Set()).add(r.p); continue; }
    const m = (by[r.site] ??= new Map());
    const id = `${r.p}:${r.ln}:${r.text}`;
    if (!m.has(id)) m.set(id, { ...r, refs: new Set() });
    m.get(id).refs.add(refName[r.sha] || r.sha);
  }
  let s = "";
  const sitesWith = ORDER.filter((x) => by[x]);
  if (!sitesWith.length) s += "Site readers: none at any ref read.\n";
  for (const x of sitesWith) {
    const arr = [...by[x].values()];
    s += `\n**${SITE_LABEL[x]}** (${arr.length} line${arr.length > 1 ? "s" : ""}):\n\n`;
    s += arr.slice(0, cap).map((r) => `- \`${r.p}:${r.ln}\` ${md(r.text).slice(0, 150)} [${[...r.refs].join(", ")}]`).join("\n") + "\n";
    if (arr.length > cap) s += `- and ${arr.length - cap} more lines (\`readings/hits.tsv\`, \`readings/props.tsv\`)\n`;
  }
  const b = ORDER.filter((x) => built[x]);
  if (b.length) s += `\nBuilt copies of glass, not readers: ${b.map((x) => `${SITE_LABEL[x]} ${built[x].size} file${built[x].size > 1 ? "s" : ""}`).join(", ")}.\n`;
  return s;
}

let out = "";
const summary = [];
for (const sec of SECTIONS) {
  if (sec.part) { out += `\n## ${sec.part}\n\n${sec.intro ? sec.intro + "\n" : ""}`; continue; }
  out += `\n### ${sec.title}\n\n`;
  if (sec.def) out += `**Definition on release/11.2.0.** ${sec.def}\n\n`;
  const rows = rowsFor(sec);
  const readers = ORDER.filter((x) => rows.some((r) => r.site === x && !BUILT.test(r.p)));
  const ch = (CHANGES.find(([pre]) => sec.title.startsWith(pre)) || [null, "?"])[1];
  summary.push(`| ${sec.title} | ${sec.group} | ${sec.keys && sec.keys.length ? (readers.length ? readers.map((x) => SITE_LABEL[x]).join(", ") : "none") : "read in prose"} | ${ch} |`);
  if (sec.keys && sec.keys.length) {
    out += glassBlock(rows, sec.glassCap ?? 6) + "\n";
    out += siteBlock(rows, sec.cap ?? 14) + "\n";
    out += `*Keys:* ${sec.keys.map((k) => `\`${k}\``).join(", ")}${sec.filter ? ` (lines matching \`${sec.filter}\`)` : ""}.\n\n`;
  }
  if (sec.extra) out += sec.extra + "\n\n";
  if (sec.finding) out += `**Reading.** ${sec.finding}\n\n`;
  if (sec.migration) out += `**MIGRATION.** ${sec.migration}\n`;
}
out = HEAD() + "## 0. Every name, and the sites that read it\n\nThe third column lists a site where at least one ref carries a line matching the name's key, comments and same-named site code included; the sections separate glass's names from a site's own. The fourth column is the sites whose code changes for the MIGRATION row.\n\n| name | row | sites with a matching line | sites that change a line |\n| --- | --- | --- | --- |\n" + summary.join("\n") + "\n" + out + TAIL();
fs.writeFileSync(path.join(D, "CENSUS.md"), out);
console.log(`CENSUS.md: ${out.split("\n").length} lines`);
