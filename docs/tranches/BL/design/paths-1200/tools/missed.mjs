// Class words in glass's source that Tailwind has a rule for and no published sheet carries: node missed.mjs <tree>
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const T = path.resolve(process.argv[2]), req = createRequire(T + "/package.json"), postcss = req("postcss"), tw = req("@tailwindcss/postcss");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
// The candidates Tailwind's own scanner finds in the built scripts, which is what a site's scan read on 11.x.
const css = `@import "tailwindcss" source(none);\n@import "${T}/src/styles/index.css";\n@source "${T}/dist/*.js";\n`;
const out = postcss.parse((await postcss([tw({ optimize: false })]).process(css, { from: T + "/src/x.css" })).css);
const NAME = /\.((?:\\.|[^\\\s:.[>+~,()])+)/, un = (s) => s.replace(/\\([0-9a-f]{1,6}) ?/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/\\(.)/g, "$1");
const names = (root) => { const s = new Set(); root.walkAtRules("layer", (l) => { if (/^utilities/.test(l.params)) l.walkRules((r) => { const m = NAME.exec(r.selector); if (m) s.add(un(m[1])); }); }); return s; };
const scanned = names(out), shipped = new Set(); for (const f of walk(T + "/dist/styles").filter((f) => f.endsWith(".css"))) for (const n of names(postcss.parse(fs.readFileSync(f, "utf8")))) shipped.add(n);
const js = walk(T + "/dist").filter((f) => f.endsWith(".js")).map((f) => fs.readFileSync(f, "utf8")).join("\n");
const strings = new Set([...js.matchAll(/["'`]([^"'`\n]*?)["'`]/g)].flatMap(([, t]) => t.split(/\s+/)));
const missed = [...scanned].filter((n) => !shipped.has(n)).sort(); console.log(`${scanned.size} scanned, ${shipped.size} shipped`); console.log("in a string of the scripts and shipped nowhere:\n  " + missed.filter((n) => strings.has(n)).join("\n  ")); console.log("found elsewhere in the script text: " + missed.filter((n) => !strings.has(n)).join("  "));
