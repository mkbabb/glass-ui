// Round 3: every mount of each named component at every ref the census reads, whatever form it takes.
// Round 2's tags.mjs read literal tags and h() mounts in files that import the component from "@mkbabb/glass-ui",
// at the newest ref only. This pass also reads:
//   - a dynamic `<component :is="…">` tag whose :is expression names the component;
//   - `h(Comp, { … })`, on one line or several, and `h(wrap(Comp), { … })`;
//   - a tag whose name ends its line (`<Chip` with its attributes on the lines below);
//   - an import of the component through any path that holds `@mkbabb/glass-ui` (a node_modules dist path),
//     and through one relative re-export (a test's `lib.ts` that re-exports glass's dist file);
//   - each bound attribute whose value is a bare identifier (`:side="sheetSide"`, `v-bind="attrs"`): the line that
//     declares that identifier in the same file, with the two lines after it.
// node tools/r3/tags.mjs Comp [Comp ...]   (read-only: git grep only; writes readings/tags-<Comp>.tsv)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const comps = process.argv.slice(2);
const git = (repo, a) => {
  const r = spawnSync("git", ["-C", repo, ...a], { maxBuffer: 1 << 30, encoding: "utf8" });
  if (r.status !== 0 && r.status !== 1) throw new Error(`git ${a.slice(0, 3).join(" ")} in ${repo}: ${r.stderr}`);
  return r.stdout;
};
const SPEC = ["*.vue", "*.ts", "*.tsx", "*.js", "*.mjs", "*.jsx", "*.html",
  ":(exclude)dist/*", ":(exclude)*/dist/*", ":(exclude)*node_modules*", ":(exclude)docs/*", ":(exclude)*/docs/*",
  ":(exclude).claude/*", ":(exclude)*.min.js", ":(exclude)*/.u-build/*", ":(exclude)www/glass/*", ":(exclude)*/www/glass/*"];
const sites = fs.readFileSync(path.join(D, "tools/sites.tsv"), "utf8").trim().split("\n").slice(1).map((l) => {
  const [site, repo, ref, sha] = l.split("\t");
  return { site, repo, ref, sha };
});
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const esc = (s) => String(s).replace(/\s+/g, " ").trim();

function readFiles(s, files) {
  const texts = new Map();
  for (let i = 0; i < files.length; i += 200) {
    const out = git(s.repo, ["grep", "-n", "-I", "--no-color", "-e", "^", s.sha, "--", ...files.slice(i, i + 200).map((f) => `:(literal)${f}`)]);
    for (const line of out.split("\n")) {
      const m = line.slice(s.sha.length + 1).match(/^(.*?):(\d+):(.*)$/);
      if (!m) continue;
      if (!texts.has(m[1])) texts.set(m[1], []);
      texts.get(m[1])[Number(m[2]) - 1] = m[3];
    }
  }
  return new Map([...texts].map(([p, arr]) => [p, Array.from(arr, (x) => x ?? "").join("\n")]));
}

// Where a file takes `comp` from: the import's specifier, or "relative → <spec>" through one re-export hop.
function sourceOf(s, p, text, comp) {
  const rx = new RegExp(String.raw`(?:import|export)\s+(?:type\s+)?(?:\{[^}]*\b${comp}\b[^}]*\}|${comp})\s+from\s+["']([^"']+)["']`);
  const m = text.match(rx);
  if (!m) return "no import of it in this file";
  const spec = m[1];
  if (spec.includes("@mkbabb/glass-ui")) return spec;
  if (!spec.startsWith(".")) return `other: ${spec}`;
  // one hop: the relative module's own import or re-export of the name
  const base = path.posix.normalize(path.posix.join(path.posix.dirname(p), spec));
  const cands = [base, `${base}.ts`, `${base}.js`, `${base}/index.ts`, `${base}/index.js`];
  for (const c of cands) {
    const t = git(s.repo, ["grep", "-h", "-I", "--no-color", "-e", "^", s.sha, "--", `:(literal)${c}`]);
    if (!t) continue;
    const mm = t.match(rx);
    return mm ? `relative ${c} → ${mm[1]}` : `relative ${c} (no import of it there)`;
  }
  return `relative ${spec} (unresolved)`;
}

function tagEnd(text, i) {
  let q = null, depth = 0;
  while (i < text.length) {
    const ch = text[i];
    if (q) { if (ch === q) q = null; }
    else if (ch === '"' || ch === "'" || ch === "`") q = ch;
    else if (ch === "{") depth++;
    else if (ch === "}") depth--;
    else if (ch === ">" && depth <= 0) break;
    i++;
  }
  return i;
}

function resolveIdents(text, body) {
  const out = [];
  const lines = text.split("\n");
  for (const a of body.matchAll(/(?:^|\s)(?::|v-bind:|v-bind)([\w-]*)\s*=\s*"\s*([A-Za-z_$][\w$]*)(?:\.value)?\s*"/g)) {
    const id = a[2];
    if (["true", "false", "null", "undefined"].includes(id)) continue;
    const decl = new RegExp(String.raw`\b(?:const|let|var)\s+${id}\b|\b${id}\s*[:=]\s*computed\(|function\s+${id}\b`);
    const at = lines.findIndex((l) => decl.test(l));
    if (at < 0) { out.push(`${a[1] || "v-bind"}=${id}: (declared elsewhere: a prop or an import)`); continue; }
    out.push(`${a[1] || "v-bind"}=${id} @${at + 1}: ${esc(lines.slice(at, at + 3).join(" ")).slice(0, 300)}`);
  }
  return out.join(" | ");
}

for (const comp of comps) {
  const rows = [];
  const k = kebab(comp);
  const pat = String.raw`<(?:${comp}|${k})(?=[\s/>]|$)|\bh\(\s*(?:\w+\(\s*)?${comp}\b|^\s*(?:\w+\()?${comp}\)?(?:\s+as\s+\w+)?\s*,\s*$|:is="[^"]*\b${comp}\b`;
  for (const s of sites) {
    const files = git(s.repo, ["grep", "-l", "-I", "-P", "-e", pat, s.sha, "--", ...SPEC]).split("\n").filter(Boolean).map((l) => l.slice(s.sha.length + 1));
    if (!files.length) continue;
    for (const [p, text] of readFiles(s, files)) {
      const src = sourceOf(s, p, text, comp);
      const push = (idx, kind, body) => {
        const ln = text.slice(0, idx).split("\n").length;
        rows.push([s.site, s.ref, s.sha, `${p}:${ln}`, src, kind, esc(body).slice(0, 600), resolveIdents(text, body)]);
      };
      for (const m of text.matchAll(new RegExp(`<(${comp}|${k})(?=[\\s/>])`, "g"))) {
        const end = tagEnd(text, m.index + m[0].length);
        push(m.index, "tag", text.slice(m.index + m[0].length, end).replace(/\/$/, ""));
      }
      for (const m of text.matchAll(/<component\b/g)) {
        const end = tagEnd(text, m.index + m[0].length);
        const body = text.slice(m.index + m[0].length, end);
        if (new RegExp(String.raw`:is="[^"]*\b${comp}\b`).test(body)) push(m.index, "component :is", body);
      }
      for (const m of text.matchAll(new RegExp(String.raw`\bh\(\s*(?:\w+\(\s*)?${comp}\s*\)?(?:\s+as\s+\w+)?\s*,\s*\{`, "g"))) {
        let i = m.index + m[0].length, depth = 1;
        while (i < text.length && depth) { const ch = text[i]; if (ch === "{") depth++; else if (ch === "}") depth--; i++; }
        push(m.index, "h()", text.slice(m.index + m[0].length, i - 1));
      }
    }
  }
  fs.writeFileSync(path.join(D, `readings/tags-${comp}.tsv`), ["site\tref\tsha\tat\tsource\tkind\tattributes\tresolved", ...rows.map((r) => r.join("\t"))].join("\n") + "\n");
  console.log(`${comp}: ${rows.length} mounts`);
}
