// The census's grep pass: read-only git grep, ls-tree and cat-file at each site's pinned sha, and on the glass tree.
// node tools/run.mjs   (writes readings/hits.tsv, readings/props.tsv, readings/imports.tsv, readings/refs.tsv)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { KEYS, COMP_PROPS } from "./keys.mjs";

const D = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12";
const TREE = process.env.TREE || path.join(D, "trees/r1-544f552aa");
const OUT = path.join(D, "readings");
fs.mkdirSync(OUT, { recursive: true });

const git = (repo, args, input) => {
  const r = spawnSync("git", ["-C", repo, ...args], { input, maxBuffer: 1 << 30, encoding: "utf8" });
  if (r.status !== 0 && r.status !== 1) throw new Error(`git ${args.slice(0, 3).join(" ")} in ${repo}: ${r.stderr}`);
  return r.stdout;
};

const SITE_SPEC = ["*.vue", "*.ts", "*.tsx", "*.js", "*.mjs", "*.cjs", "*.jsx", "*.css", "*.scss", "*.postcss", "*.html", "*.svelte",
  ":(exclude)dist/*", ":(exclude)*/dist/*", ":(exclude)*node_modules*", ":(exclude)docs/*", ":(exclude)*/docs/*",
  ":(exclude).claude/*", ":(exclude)*.min.js", ":(exclude)*.min.css", ":(exclude)*/.u-build/*"];
const GLASS_SPEC = ["src", "demo", "tests", "tests-visual", "scripts", "package.json", "vite.*.ts", "vitest*.ts", "index.html"];

const sites = fs.readFileSync(path.join(D, "tools/sites.tsv"), "utf8").trim().split("\n").slice(1).map((l) => {
  const [site, repo, ref, sha, date, glass] = l.split("\t");
  return { site, repo, ref, sha, date, glass, spec: SITE_SPEC };
});
const treeSha = git(TREE, ["rev-parse", "--short", "HEAD"]).trim();
const refs = [{ site: "glass", repo: TREE, ref: "release/11.2.0@544f552aa (tree)", sha: treeSha, date: "2026-12-05 03:44", glass: "self", spec: GLASS_SPEC }, ...sites];

const esc = (s) => String(s).replace(/\t/g, " ").replace(/\s+/g, " ").trim();
const hits = [];
const props = [];
const imports = [];

const compNames = [...new Set(COMP_PROPS.flatMap((c) => c.comp))];
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const tagRe = new RegExp(`<(${compNames.map((c) => `${c}|${kebab(c)}`).join("|")})(?=[\\s/>])`, "g");

// imports: import ... from "@mkbabb/glass-ui[/sub]", export ... from, import("…"), CSS @import
const impRe = /(?:^|[;\n])\s*(import|export)\s+(type\s+)?((?:(?!\bfrom\s*["'])(?!\bimport\b)[^;"'`])*?)\s*from\s*["'](@mkbabb\/glass-ui(?:\/[^"']*)?)["']/g;
const bareRe = /(?:^|[;\n])\s*import\s*["'](@mkbabb\/glass-ui(?:\/[^"']*)?)["']/g;
const dynRe = /import\(\s*["'](@mkbabb\/glass-ui(?:\/[^"']*)?)["']\s*\)/g;
const cssRe = /@import\s+(?:url\()?["']([^"']*@mkbabb\/glass-ui[^"']*)["']/g;
const lineOf = (text, idx) => text.slice(0, idx).split("\n").length;

function parseImports(r, p, text) {
  for (const m of text.matchAll(impRe)) {
    const [, verb, typeKw, clause, spec] = m;
    const line = lineOf(text, m.index + m[0].indexOf(verb));
    const sub = spec.replace("@mkbabb/glass-ui", ".") .replace(/^\.\//, "./");
    const subpath = sub === "." ? "." : sub;
    let names = [];
    const brace = clause.match(/\{([\s\S]*)\}/);
    if (brace) {
      for (let part of brace[1].split(",")) {
        part = part.replace(/\/\/.*$/gm, "").trim();
        if (!part) continue;
        const isType = !!typeKw || /^type\s+/.test(part);
        const nm = part.replace(/^type\s+/, "").split(/\s+as\s+/)[0].trim();
        names.push({ nm, kind: isType ? "type" : "value" });
      }
    }
    const def = clause.replace(/\{[\s\S]*\}/, "").replace(/,/g, " ").trim();
    if (def && !/^\*/.test(def) && verb === "import") names.push({ nm: "default", kind: typeKw ? "type" : "value" });
    if (/\*\s+as\s+(\w+)/.test(clause)) names.push({ nm: "*", kind: "namespace" });
    if (verb === "export" && /^\*/.test(clause.trim())) names.push({ nm: "*", kind: "reexport" });
    for (const n of names) imports.push([r.site, r.sha, p, line, subpath, n.nm, n.kind]);
  }
  for (const m of text.matchAll(bareRe)) imports.push([r.site, r.sha, p, lineOf(text, m.index + 1), m[1].replace("@mkbabb/glass-ui", "."), "", "side-effect"]);
  for (const m of text.matchAll(dynRe)) imports.push([r.site, r.sha, p, lineOf(text, m.index), m[1].replace("@mkbabb/glass-ui", "."), "", "dynamic"]);
  for (const m of text.matchAll(cssRe)) imports.push([r.site, r.sha, p, lineOf(text, m.index), m[1].replace(/^.*@mkbabb\/glass-ui/, "."), "", "css"]);
}

function glassNamesIn(text) {
  // the component names a file imports from glass (any subpath), or that the glass tree's own files reach
  const s = new Set();
  for (const m of text.matchAll(impRe)) {
    const brace = m[3].match(/\{([\s\S]*)\}/);
    if (brace) for (const part of brace[1].split(",")) { const a = part.trim().replace(/^type\s+/, "").split(/\s+as\s+/); if (a[0]) s.add((a[1] || a[0]).trim()); }
  }
  return s;
}

function parseTags(r, p, text) {
  const fromGlass = glassNamesIn(text);
  for (const m of text.matchAll(tagRe)) {
    const tagName = m[1];
    const comp = compNames.find((c) => c === tagName || kebab(c) === tagName);
    // scan to the tag's end, honouring quotes
    let i = m.index + m[0].length, q = null;
    while (i < text.length) { const ch = text[i]; if (q) { if (ch === q) q = null; } else if (ch === '"' || ch === "'") q = ch; else if (ch === ">") break; i++; }
    const body = text.slice(m.index + m[0].length, i);
    const startLine = lineOf(text, m.index);
    const attrRe = /([:@#]?[\w.:\-\[\]]+)(?:\s*=\s*("[^"]*"|'[^']*'))?/g;
    let attrs = [];
    for (const a of body.matchAll(attrRe)) {
      const raw = a[1];
      if (raw === "/" ) continue;
      const line = startLine + body.slice(0, a.index).split("\n").length - 1;
      let name = raw.replace(/^(v-bind:|:)/, "").replace(/^v-model:/, "v-model:").replace(/^(v-on:|@)/, "@");
      attrs.push({ raw, name, value: a[2] ? a[2].slice(1, -1) : "", line });
    }
    const glassy = r.site === "glass" ? "glass" : (fromGlass.has(comp) ? "imported from glass" : "not imported from glass in this file");
    for (const spec of COMP_PROPS.filter((c) => c.comp.includes(comp))) {
      for (const a of attrs) {
        const nm = a.name.startsWith("@") ? "update:" + camel(a.name.slice(1)).replace(/^update:/, "") : camel(a.name.replace(/^v-model:/, ""));
        const evt = a.name.startsWith("@") ? a.name.slice(1) : null;
        const want = spec.props;
        const hit = want.includes("*") ||
          want.some((w) => w === nm || (w.startsWith("update:") && (evt === w || evt === "update:" + kebab(w.slice(7)) || a.name === "v-model:" + w.slice(7) || a.name === "v-model:" + kebab(w.slice(7)))) || (w === nm && a.name.startsWith("v-model:")));
        if (hit) props.push([spec.id, spec.group, r.site, r.sha, p, a.line, comp, a.raw, esc(a.value).slice(0, 120), glassy]);
      }
      if (spec.props.includes("*") && attrs.length === 0) props.push([spec.id, spec.group, r.site, r.sha, p, startLine, comp, "(no attributes)", "", glassy]);
    }
  }
}

const keyRes = KEYS.map((k) => ({ ...k, rx: new RegExp(k.re), ctxRx: k.ctx ? new RegExp(k.ctx) : null }));
const refRows = [];
for (const r of refs) {
  const t0 = Date.now();
  // 1. the key grep
  const args = ["grep", "-n", "-I", "-P"];
  for (const k of KEYS) args.push("-e", k.re);
  const out = git(r.repo, [...args, r.sha, "--", ...r.spec]);
  const ctxFiles = new Map();
  for (const ctx of [...new Set(KEYS.filter((k) => k.ctx).map((k) => k.ctx))]) {
    ctxFiles.set(ctx, new Set(git(r.repo, ["grep", "-l", "-I", "-P", "-e", ctx, r.sha, "--", ...r.spec]).split("\n").filter(Boolean).map((l) => l.slice(r.sha.length + 1))));
  }
  let n = 0;
  for (const line of out.split("\n")) {
    if (!line) continue;
    const rest = line.slice(r.sha.length + 1);
    const m = rest.match(/^(.*?):(\d+):(.*)$/);
    if (!m) continue;
    const [, p, ln, text] = m;
    for (const k of keyRes) {
      if (!k.rx.test(text)) continue;
      if (k.ctxRx && !ctxFiles.get(k.ctx).has(p)) continue;
      hits.push([k.id, k.group, r.site, r.sha, p, ln, esc(text).slice(0, 220)]);
      n++;
    }
  }
  // 2. files to read whole: glass imports and component tags
  const pat = `@mkbabb/glass-ui|<(?:${compNames.map((c) => `${c}|${kebab(c)}`).join("|")})(?=[\\s/>])`;
  const files = git(r.repo, ["grep", "-l", "-I", "-P", "-e", pat, r.sha, "--", ...r.spec]).split("\n").filter(Boolean).map((l) => l.slice(r.sha.length + 1));
  if (files.length) {
    const batch = spawnSync("git", ["-C", r.repo, "cat-file", "--batch"], { input: files.map((f) => `${r.sha}:${f}`).join("\n") + "\n", maxBuffer: 1 << 30 });
    const buf = batch.stdout;
    let off = 0, fi = 0;
    while (off < buf.length && fi < files.length) {
      const nl = buf.indexOf(10, off);
      const header = buf.slice(off, nl).toString();
      const size = Number(header.split(" ")[2]);
      if (Number.isNaN(size)) { off = nl + 1; fi++; continue; }
      const text = buf.slice(nl + 1, nl + 1 + size).toString("utf8");
      off = nl + 1 + size + 1;
      const p = files[fi++];
      if (r.site !== "glass") parseImports(r, p, text);
      parseTags(r, p, text);
    }
  }
  refRows.push([r.site, r.ref, r.sha, r.date, r.glass, n, files.length, Date.now() - t0]);
  process.stderr.write(`${r.site} ${r.ref} ${r.sha}: ${n} key lines, ${files.length} files read, ${Date.now() - t0} ms\n`);
}
const w = (f, head, rows) => fs.writeFileSync(path.join(OUT, f), [head.join("\t"), ...rows.map((x) => x.join("\t"))].join("\n") + "\n");
w("hits.tsv", ["key", "group", "site", "sha", "path", "line", "text"], hits);
w("props.tsv", ["key", "group", "site", "sha", "path", "line", "comp", "attr", "value", "source"], props);
w("imports.tsv", ["site", "sha", "path", "line", "subpath", "name", "kind"], imports);
w("refs.tsv", ["site", "ref", "sha", "date", "glass", "keyLines", "filesRead", "ms"], refRows);
