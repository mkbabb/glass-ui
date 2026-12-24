// Lists each two-class rule a built sheet writes in `@layer utilities`, by sheet. node pair-list.mjs <dist>
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
const dist = resolve(process.argv[2]);
const postcss = createRequire(resolve(dist, "../package.json"))("postcss");
for (const f of readdirSync(`${dist}/styles`).filter((f) => f.endsWith(".css"))) {
    const out = new Set();
    postcss.parse(readFileSync(`${dist}/styles/${f}`, "utf8")).walkAtRules("layer", (l) => {
        if (l.params !== "utilities") return;
        l.walkRules((r) => { const d = []; r.each((n) => d.push(n.type === "decl" ? n.prop + ":" + n.value.slice(0, 40) : n.selector ?? n.name)); out.add(r.selector + "  {" + d.join("; ").slice(0, 130) + "}"); });
    });
    if (out.size) console.log(`\n## ${f} ${out.size}\n${[...out].join("\n")}`);
}
