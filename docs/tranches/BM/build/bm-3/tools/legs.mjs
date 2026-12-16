// legs.mjs <tree> [out.json]: every `transition` leg glass ships in src/ (CSS files and Vue
// <style> blocks), comments stripped, one record per comma item: file, line, selector context,
// the property, the duration expression, and the clock it reads (a `--spring-<row>-*` token, a
// `--duration-*` token, another custom property, a literal or none). Read-only.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
const tree = process.argv[2];
const out = process.argv[3];
const src = join(tree, "src");
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const at = join(dir, e.name);
    if (e.isDirectory()) return files(at);
    return /\.(css|vue)$/.test(e.name) ? [at] : [];
  });
}
const SPATIAL = /^(transform|translate|scale|rotate|width|height|inline-size|block-size|min-|max-|inset|top|left|right|bottom|margin|padding|grid-template|filter|backdrop-filter|-webkit-backdrop-filter|clip-path|border-radius|offset|font-size|gap|flex)/;
const EFFECT = /^(opacity|color|background|border-color|outline|box-shadow|fill|stroke|text-decoration-color|caret-color|visibility|text-shadow|--)/;
function splitTop(value) {
  const parts = []; let depth = 0, from = 0;
  for (let i = 0; i <= value.length; i++) {
    const c = value[i];
    if (c === "(") depth++; else if (c === ")") depth--;
    else if ((c === "," && depth === 0) || i === value.length) { parts.push(value.slice(from, i).trim()); from = i + 1; }
  }
  return parts.filter(Boolean);
}
function tokens(item) { // top-level whitespace split
  const t = []; let depth = 0, cur = "";
  for (const c of item) { if (c === "(") depth++; if (c === ")") depth--; if (/\s/.test(c) && depth === 0) { if (cur) t.push(cur); cur = ""; } else cur += c; }
  if (cur) t.push(cur); return t;
}
const isTime = (s) => /^(-?[\d.]+m?s|calc\(|var\(--[a-z0-9-]*(duration|clock|settle|dur|time|delay|instant)[a-z0-9-]*|min\(|max\(|clamp\()/i.test(s);
const records = [];
for (const file of files(src)) {
  let text = readFileSync(file, "utf8");
  if (file.endsWith(".vue")) text = [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const stripped = text.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
  for (const m of stripped.matchAll(/(?:^|[;{\s])(transition)\s*:\s*([^;{}]+);/g)) {
    const line = stripped.slice(0, m.index).split("\n").length;
    const before = stripped.slice(0, m.index);
    const sel = (before.match(/([^{};]+)\{[^{}]*$/) || [, ""])[1].replace(/\s+/g, " ").trim().slice(-90);
    const value = m[2].replace(/\s+/g, " ").trim();
    if (/^(none|var\(--[a-z0-9_-]+\))$/i.test(value)) { records.push({ file: relative(tree, file), line, sel, prop: "(whole)", dur: value, clock: "list-var" }); continue; }
    for (const item of splitTop(value)) {
      const tk = tokens(item);
      const prop = tk[0] && !isTime(tk[0]) ? tk[0] : "all";
      const dur = tk.find((x) => isTime(x)) || "";
      let clock = "none";
      const spring = dur.match(/--spring-([a-z]+)-(duration|exit-duration|arrival-duration|settle)/);
      if (spring) clock = `spring-${spring[1]}-${spring[2]}`;
      else if (/--duration-[a-z-]+/.test(dur)) clock = dur.match(/--duration-[a-z-]+/)[0].slice(2);
      else if (/var\(--/.test(dur)) clock = "var:" + dur.match(/var\((--[a-z0-9_-]+)/)[1];
      else if (/^[\d.]+m?s$/.test(dur)) clock = "literal:" + dur;
      else if (dur) clock = "expr";
      const kind = SPATIAL.test(prop) ? "spatial" : EFFECT.test(prop) ? "effect" : prop === "all" ? "all" : "other";
      records.push({ file: relative(tree, file), line, sel, prop, kind, dur, clock });
    }
  }
}
const summary = {};
for (const r of records) { const k = `${r.kind}|${r.clock.replace(/^literal:.*/, "literal").replace(/^var:.*/, "var")}`; summary[k] = (summary[k] || 0) + 1; }
if (out) writeFileSync(out, JSON.stringify({ tree, count: records.length, summary, records }, null, 1));
console.log(records.length, "legs"); console.log(Object.entries(summary).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${v}\t${k}`).join("\n"));
