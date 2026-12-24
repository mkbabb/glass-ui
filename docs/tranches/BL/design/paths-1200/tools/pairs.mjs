// Conflicting utility pairs that glass's own class strings put on one element.
// node pairs.mjs <tree>
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const T = path.resolve(process.argv[2]); const req = createRequire(T + "/package.json");
const postcss = req("postcss"); const tw = req("@tailwindcss/postcss");
const css = fs.readFileSync(T + "/dist/styles/components.css", "utf8");
const root = postcss.parse(css); const order = []; const info = new Map();
root.walkRules((r) => { const m = /^\.((?:\\.|[\w-])+)/.exec(r.selector); if (!m) return; const c = m[1].replace(/\\/g, "");
  const e = info.get(c) ?? { i: order.length, props: new Set(), sel: r.selector }; if (!info.has(c)) order.push(c);
  r.walkDecls((d) => { if (!d.prop.startsWith("--")) e.props.add(d.prop); }); info.set(c, e); });
const long = { padding: ["padding-inline", "padding-block", "padding-top", "padding-left"], margin: ["margin-inline", "margin-block"], border: ["border-width", "border-color"], inset: ["top", "left", "right", "bottom", "inset-inline", "inset-block"], overflow: ["overflow-x", "overflow-y"], gap: ["column-gap", "row-gap"], "border-width": ["border-top-width", "border-bottom-width"], transition: ["transition-property", "transition-duration"], background: ["background-color"], flex: ["flex-shrink", "flex-grow", "flex-basis"], "border-radius": ["border-top-left-radius"] };
const cover = (a, b) => a === b || long[a]?.includes(b) || long[b]?.includes(a);
const hit = (x, y) => [...x.props].some((a) => [...y.props].some((b) => cover(a, b)));
const pairs = new Map(); let strings = 0;
for (const f of fs.readdirSync(T + "/dist").filter((f) => f.endsWith(".js"))) {
  const s = fs.readFileSync(T + "/dist/" + f, "utf8");
  for (const m of s.matchAll(/["'`]([^"'`\n]*?)["'`]/g)) { const cs = m[1].split(/\s+/).filter((c) => info.has(c)); if (cs.length < 2) continue; strings++;
    for (const a of cs) for (const b of cs) { const x = info.get(a), y = info.get(b); if (x.i < y.i && hit(x, y)) { const k = a + " + " + b; (pairs.get(k) ?? pairs.set(k, new Set()).get(k)).add(f); } } } }
console.log(order.length, "utilities;", strings, "strings;", pairs.size, "pairs");
for (const [k, v] of pairs) console.log(k, "\t", [...v].join(" "));
console.log("variants:", order.filter((c) => /:/.test(c.replace(/\[.*?\]|\(.*?\)/g, ""))).join(" "));
console.log("ALL:", order.join(" "));
