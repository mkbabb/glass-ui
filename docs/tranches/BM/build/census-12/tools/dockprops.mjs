// Round 2: RULINGS-6's "about 104 unused custom properties", counted on the base. Every --dock-*, --radius-dock* and
// --shadow-dock* name glass declares under src (a `--name:` line or an @property rule), against every site line that
// names it at every ref read. Read-only: git grep only. Writes readings/dockprops.tsv.
// node tools/dockprops.mjs
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const TREE = process.env.TREE || path.join(D, "trees/r3-24cb192d1");
const BUILT = /(^|\/)www\/glass\/|^bench\/paired\/sheets\/|^bench\/corpus\//;
const NAME = String.raw`--(?:dock|radius-dock|shadow-dock)(?:-[\w]+)*`;
const git = (repo, a) => {
  const r = spawnSync("git", ["-C", repo, ...a], { maxBuffer: 1 << 30, encoding: "utf8" });
  if (r.status !== 0 && r.status !== 1) throw new Error(`git ${a.slice(0, 3).join(" ")} in ${repo}: ${r.stderr}`);
  return r.stdout;
};
// glass: declared names (a declaration or an @property registration), with the first declaring line
const decl = new Map();
const out = git(TREE, ["grep", "-n", "-I", "-P", "-e", String.raw`(?:^|[\s;{])(${NAME})\s*:|@property\s+(${NAME})\b`, "HEAD", "--", "src", ":(exclude)*.test.*"]);
for (const line of out.split("\n")) {
  const m = line.match(/^HEAD:(.*?):(\d+):(.*)$/);
  if (!m) continue;
  for (const n of m[3].matchAll(new RegExp(String.raw`(?:^|[\s;{])(${NAME})\s*:|@property\s+(${NAME})\b`, "g"))) {
    const name = n[1] || n[2];
    if (!decl.has(name)) decl.set(name, `${m[1]}:${m[2]}`);
  }
}
// glass readers (var() reads in src, comments included) per name
const readsOut = git(TREE, ["grep", "-h", "-o", "-I", "-P", "-e", String.raw`var\(\s*${NAME}`, "HEAD", "--", "src", ":(exclude)*.test.*"]);
const glassReads = new Map();
for (const l of readsOut.split("\n")) { const n = l.replace(/^HEAD:/, "").replace(/^var\(\s*/, ""); if (n) glassReads.set(n, (glassReads.get(n) || 0) + 1); }
// sites: every name any line names, per site, at every ref
const sites = fs.readFileSync(path.join(D, "tools/sites.tsv"), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const SPEC = ["*.vue", "*.ts", "*.tsx", "*.js", "*.mjs", "*.cjs", "*.css", "*.scss", "*.html", ":(exclude)dist/*", ":(exclude)*/dist/*", ":(exclude)*node_modules*", ":(exclude)docs/*", ":(exclude)*/docs/*", ":(exclude).claude/*", ":(exclude)*.min.*"];
const bySite = new Map();
for (const [site, repo, ref, sha] of sites) {
  const o = git(repo, ["grep", "-n", "-o", "-I", "-P", "-e", NAME, sha, "--", ...SPEC]);
  for (const l of o.split("\n")) {
    const m = l.slice(sha.length + 1).match(/^(.*?):(\d+):(.*)$/);
    if (!m || BUILT.test(m[1])) continue;
    const name = m[3];
    if (!bySite.has(name)) bySite.set(name, new Map());
    const s = bySite.get(name);
    if (!s.has(site)) s.set(site, `${m[1]}:${m[2]} [${ref}]`);
  }
}
// a knob is a name glass reads with var() and never declares; it is public too (a site sets it)
for (const n of glassReads.keys()) if (!decl.has(n)) decl.set(n, "knob (read, never declared)");
const rows = [...decl.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([name, at]) => {
  const s = bySite.get(name);
  return [name, at, glassReads.get(name) || 0, s ? [...s.keys()].join(",") : "-", s ? [...s.values()][0] : ""];
});
fs.writeFileSync(path.join(D, "readings/dockprops.tsv"), ["name\tdeclared\tglassReads\tsites\tfirstSiteLine", ...rows.map((r) => r.join("\t"))].join("\n") + "\n");
const unread = rows.filter((r) => r[3] === "-");
const knobs = rows.filter((r) => r[1].startsWith("knob"));
console.log(`names ${rows.length} (declared ${rows.length - knobs.length}, knobs ${knobs.length}); named by a site ${rows.length - unread.length}; named by no site ${unread.length} (knobs ${unread.filter((r) => r[1].startsWith("knob")).length}); declared and read by no glass var() and no site ${unread.filter((r) => !r[2] && !r[1].startsWith("knob")).length}`);
