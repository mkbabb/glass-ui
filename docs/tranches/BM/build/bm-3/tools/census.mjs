// census.mjs <tree> [out.json]: every transition leg glass ships in src/ (CSS files and Vue
// <style> blocks, and each `--_transition-reduced` list), with the clock it resolves to with
// motion on and under Reduce Motion. The :root tokens are read from the tree's own token
// sheets, the reduced ones from their `prefers-reduced-motion: reduce` blocks; a rule inside
// a `no-preference` block is left out of the reduced reading, a variable the :root does not
// declare is reported by name. Under Reduce Motion a leg is TRAVEL (a spatial property that
// still moves), LONG (an effect over 150 ms), CUT (an effect on a zero clock) or OK. Read-only.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { createRequire } from "node:module";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/node_modules/");
const postcss = require("postcss");
const tree = process.argv[2];
const out = process.argv[3];
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const at = join(dir, e.name);
  return e.isDirectory() ? files(at) : /\.(css|vue)$/.test(e.name) ? [at] : [];
});
const sheets = files(join(tree, "src")).map((file) => {
  let text = readFileSync(file, "utf8");
  if (file.endsWith(".vue")) text = [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  let root; try { root = postcss.parse(text); } catch { root = null; }
  return { file: relative(tree, file), root };
}).filter((s) => s.root);
const chain = (node) => { const m = []; for (let p = node.parent; p; p = p.parent) if (p.type === "atrule" && p.name === "media") m.push(p.params); return m.join(" & "); };
const isReduce = (c) => /prefers-reduced-motion:\s*reduce/.test(c);
const isFull = (c) => /prefers-reduced-motion:\s*no-preference/.test(c);
// :root tokens, base and reduced.
// `--motion-tempo` is a registered property whose initial value is the identity, 1.
const base = new Map([["--motion-tempo", "1"]]), red = new Map();
for (const { root } of sheets) root.walkDecls(/^--/, (d) => {
  if (d.parent.type !== "rule" || !/^:root$/.test(d.parent.selector.trim())) return;
  const c = chain(d);
  if (!c) { base.set(d.prop, d.value); if (!red.has(d.prop) || !red.get(d.prop).reduce) red.set(d.prop, { v: d.value, reduce: false }); }
  else if (isReduce(c)) red.set(d.prop, { v: d.value, reduce: true });
});
const redMap = new Map([...base].map(([k, v]) => [k, v]));
for (const [k, { v, reduce }] of red) if (reduce) redMap.set(k, v);
function subst(expr, map, depth = 0) {
  if (depth > 20) return null;
  let s = expr, guard = 0;
  while (/var\(/.test(s) && guard++ < 50) {
    const i = s.lastIndexOf("var(");
    let d = 0, j = i + 4;
    for (; j < s.length; j++) { if (s[j] === "(") d++; else if (s[j] === ")") { if (d === 0) break; d--; } }
    const inner = s.slice(i + 4, j);
    const comma = (() => { let dd = 0; for (let k = 0; k < inner.length; k++) { if (inner[k] === "(") dd++; else if (inner[k] === ")") dd--; else if (inner[k] === "," && dd === 0) return k; } return -1; })();
    const name = (comma < 0 ? inner : inner.slice(0, comma)).trim();
    const fb = comma < 0 ? null : inner.slice(comma + 1).trim();
    let v = map.get(name);
    if (v === undefined) { if (fb === null) return { unknown: name }; v = fb; }
    else { const r = subst(v, map, depth + 1); if (r && r.unknown) { if (fb === null) return r; v = fb; } else v = r; }
    s = s.slice(0, i) + v + s.slice(j + 1);
  }
  return s;
}
function seconds(expr, map) {
  const r = subst(expr, map);
  if (r === null) return { unknown: "loop" };
  if (typeof r === "object") return r;
  let s = r.replace(/(-?[\d.]+)ms\b/g, (_, n) => `(${n}/1000)`).replace(/(-?[\d.]+)s\b/g, (_, n) => `(${n})`);
  s = s.replace(/clamp\(/g, "CLAMP(").replace(/\bcalc\(/g, "(").replace(/\bmin\(/g, "Math.min(").replace(/\bmax\(/g, "Math.max(");
  if (!/^[\d.\s()+\-*/,A-Za-z]*$/.test(s) || /[A-Za-z]/.test(s.replace(/Math\.(min|max)|CLAMP/g, ""))) return { unknown: r.slice(0, 40) };
  try { const CLAMP = (a, b, c) => Math.min(Math.max(a, b), c); return { s: Function("CLAMP", `return (${s});`)(CLAMP) }; } catch { return { unknown: r.slice(0, 40) }; }
}
const SPATIAL = /^(transform|translate|scale|rotate|width|height|inline-size|block-size|min-|max-|inset|top|left|right|bottom|margin|padding|grid-template|filter|backdrop-filter|-webkit-backdrop-filter|clip-path|offset|font-size|gap|flex-basis|border-radius|stroke-dash)/;
const EFFECT = /^(opacity|color|background|border-color|outline|box-shadow|fill|stroke|text-decoration|caret|text-shadow|visibility|--)/;
const split = (v) => { const p = []; let d = 0, f = 0; for (let i = 0; i <= v.length; i++) { const c = v[i]; if (c === "(") d++; else if (c === ")") d--; else if ((c === "," && d === 0) || i === v.length) { p.push(v.slice(f, i).trim()); f = i + 1; } } return p.filter(Boolean); };
const words = (v) => { const t = []; let d = 0, cur = ""; for (const c of v) { if (c === "(") d++; if (c === ")") d--; if (/\s/.test(c) && d === 0) { if (cur) t.push(cur); cur = ""; } else cur += c; } if (cur) t.push(cur); return t; };
// A word of a transition item is a time when it resolves on the base :root to a length of
// time, a curve when it resolves to one; a variable local to an element goes by its name.
const isTime = (w) => {
  if (/^-?[\d.]+m?s$/.test(w)) return true;
  if (!/^(var|calc|min|max|clamp)\(/.test(w)) return false;
  const r = subst(w, base);
  if (r && typeof r === "string") {
    if (/cubic-bezier|linear\(|\bease|steps\(|^linear$/.test(r)) return false;
    return /[\d.]m?s\b/.test(r);
  }
  const name = (w.match(/var\((--[a-z0-9_-]+)/) || [, ""])[1];
  return /(duration|clock|settle|-dur|delay|time|instant)$/.test(name) || /^--turn-fade$/.test(name);
};
const legs = [];
function addLegs(file, rule, c, list, origin) {
  for (const item of split(list)) {
    if (/^var\(--[a-z0-9_-]+\)$/.test(item) || item === "none") { legs.push({ file, sel: rule, media: c, prop: "(list)", dur: item, origin }); continue; }
    const w = words(item);
    const prop = w[0] && !isTime(w[0]) ? w[0] : "all";
    const times = w.filter((x, i) => i > 0 || prop === "all").filter(isTime);
    const dur = times[0] ?? "0s";
    legs.push({ file, sel: rule, media: c, prop, dur, origin });
  }
}
for (const { file, root } of sheets) {
  root.walkRules((rule) => {
    const c = chain(rule);
    const sel = rule.selector.replace(/\s+/g, " ").slice(0, 100);
    let shorthand = null, props = null, durs = null;
    rule.each((d) => {
      if (d.type !== "decl") return;
      if (d.prop === "transition") shorthand = d.value;
      else if (d.prop === "transition-property") props = d.value;
      else if (d.prop === "transition-duration") durs = d.value;
      else if (d.prop === "--_transition-reduced") addLegs(file, sel, (c ? c + " & " : "") + "reduce-list", d.value, "reduced-list");
    });
    if (shorthand) addLegs(file, sel, c, shorthand, "transition");
    if (props && durs) { const P = split(props), D = split(durs); P.forEach((p, i) => legs.push({ file, sel, media: c, prop: p, dur: D[i % D.length], origin: "longhand" })); }
    else if (durs && !shorthand) legs.push({ file, sel, media: c, prop: "(duration-only)", dur: durs, origin: "duration" });
  });
}
for (const leg of legs) {
  leg.kind = SPATIAL.test(leg.prop) ? "spatial" : EFFECT.test(leg.prop) ? "effect" : leg.prop === "all" ? "all" : "other";
  const b = seconds(leg.dur, base), r = seconds(leg.dur, redMap);
  leg.base = b.s ?? `?${b.unknown}`; leg.reduced = r.s ?? `?${r.unknown}`;
  if (isFull(leg.media)) { leg.verdict = "full-only"; continue; }
  const rs = r.s;
  if (rs === undefined) leg.verdict = leg.kind === "spatial" ? "UNKNOWN-spatial" : "UNKNOWN";
  else if (leg.kind === "spatial" || leg.kind === "all") leg.verdict = rs > 0 ? "TRAVEL" : "OK";
  else if (leg.kind === "effect") leg.verdict = rs === 0 ? "CUT" : rs > 0.150001 ? "LONG" : "OK";
  else leg.verdict = "other";
}
const tally = {}; for (const l of legs) tally[l.verdict] = (tally[l.verdict] || 0) + 1;
if (out) writeFileSync(out, JSON.stringify({ tree, tally, legs }, null, 1));
console.log(JSON.stringify(tally));
