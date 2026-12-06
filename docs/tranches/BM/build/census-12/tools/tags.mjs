// Round 2: every tag of the named glass components at each site's newest ref, one line per tag with all its attributes.
// node tools/tags.mjs GlassDock [SegmentedTabs ...] [--all-refs]   (read-only: git grep only; writes readings/tags-<Comp>.tsv)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const args = process.argv.slice(2);
const allRefs = args.includes("--all-refs");
const comps = args.filter((a) => !a.startsWith("--"));
const git = (repo, a) => {
  const r = spawnSync("git", ["-C", repo, ...a], { maxBuffer: 1 << 30, encoding: "utf8" });
  if (r.status !== 0 && r.status !== 1) throw new Error(`git ${a.slice(0, 3).join(" ")} in ${repo}: ${r.stderr}`);
  return r.stdout;
};
const sites = fs.readFileSync(path.join(D, "tools/sites.tsv"), "utf8").trim().split("\n").slice(1).map((l) => {
  const [site, repo, ref, sha, date] = l.split("\t");
  return { site, repo, ref, sha, date };
});
// newest ref per site (by commit time), unless --all-refs
const pick = allRefs ? sites : Object.values(sites.reduce((m, s) => ((!m[s.site] || m[s.site].date < s.date) && (m[s.site] = s), m), {}));
const imports = fs.readFileSync(path.join(D, "readings/imports.tsv"), "utf8").trim().split("\n").slice(1).map((l) => l.split("\t"));
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

for (const comp of comps) {
  const rows = [];
  for (const s of pick) {
    const files = [...new Set(imports.filter((r) => r[0] === s.site && r[1] === s.sha && r[5] === comp).map((r) => r[2]))];
    if (!files.length) continue;
    const out = git(s.repo, ["grep", "-n", "-I", "--no-color", "-e", "^", s.sha, "--", ...files.map((f) => `:(literal)${f}`)]);
    const texts = new Map();
    for (const line of out.split("\n")) {
      const m = line.slice(s.sha.length + 1).match(/^(.*?):(\d+):(.*)$/);
      if (!m) continue;
      if (!texts.has(m[1])) texts.set(m[1], []);
      texts.get(m[1])[Number(m[2]) - 1] = m[3];
    }
    for (const [p, arr] of texts) {
      const text = Array.from(arr, (x) => x ?? "").join("\n");
      const tagRe = new RegExp(`<(${comp}|${kebab(comp)})(?=[\\s/>])`, "g");
      for (const m of text.matchAll(tagRe)) {
        let i = m.index + m[0].length, q = null;
        while (i < text.length) { const ch = text[i]; if (q) { if (ch === q) q = null; } else if (ch === '"' || ch === "'") q = ch; else if (ch === ">") break; i++; }
        const body = text.slice(m.index + m[0].length, i).replace(/\s+/g, " ").trim().replace(/\/$/, "").trim();
        const ln = text.slice(0, m.index).split("\n").length;
        rows.push([s.site, s.ref, s.sha, `${p}:${ln}`, body]);
      }
      // render-function mounts: h(Comp, { ... }) or h(Comp as Component, { ... })
      const hRe = new RegExp(`\\bh\\(\\s*${comp}(?:\\s+as\\s+\\w+)?\\s*,\\s*\\{`, "g");
      for (const m of text.matchAll(hRe)) {
        let i = m.index + m[0].length, depth = 1;
        while (i < text.length && depth) { const ch = text[i]; if (ch === "{") depth++; else if (ch === "}") depth--; i++; }
        const body = text.slice(m.index + m[0].length, i - 1).replace(/\s+/g, " ").trim();
        const ln = text.slice(0, m.index).split("\n").length;
        rows.push([s.site, s.ref, s.sha, `${p}:${ln}`, `h(): ${body.slice(0, 400)}`]);
      }
      // a component handed to h() through a variable: h(\n Comp as Component, {
      const hRe2 = new RegExp(`\\bh\\(\\s*\\n\\s*${comp}(?:\\s+as\\s+\\w+)?\\s*,\\s*\\n?\\s*\\{`, "g");
      for (const m of text.matchAll(hRe2)) {
        let i = m.index + m[0].length, depth = 1;
        while (i < text.length && depth) { const ch = text[i]; if (ch === "{") depth++; else if (ch === "}") depth--; i++; }
        const body = text.slice(m.index + m[0].length, i - 1).replace(/\s+/g, " ").trim();
        const ln = text.slice(0, m.index).split("\n").length;
        rows.push([s.site, s.ref, s.sha, `${p}:${ln}`, `h(): ${body.slice(0, 400)}`]);
      }
    }
  }
  fs.writeFileSync(path.join(D, `readings/tags-${comp}.tsv`), ["site\tref\tsha\tat\tattributes", ...rows.map((r) => r.join("\t"))].join("\n") + "\n");
  console.log(`\n## ${comp}: ${rows.length} mounts`);
  for (const r of rows) console.log(`${r[0]}\t${r[1]}\t${r[3]}\t${r[4].slice(0, 260)}`);
}
