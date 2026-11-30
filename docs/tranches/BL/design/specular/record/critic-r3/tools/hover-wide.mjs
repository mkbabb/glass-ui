// hover-wide.mjs <dist-demo dir>: every built rule whose selector reaches a ::before or
// ::after through :hover or :active, with its declarations, and every rule that reads
// --mouse-* or --specular-* or declares a radial-gradient under :hover.
import { readFileSync, readdirSync } from "node:fs"; import { join } from "node:path"; import postcss from "postcss";
const dir = process.argv[2]; const out = { pseudoHover: [], mouseReads: [], hoverRadial: [] };
for (const f of readdirSync(join(dir, "assets")).filter((f) => f.endsWith(".css"))) {
  postcss.parse(readFileSync(join(dir, "assets", f), "utf8")).walkRules((r) => {
    const body = r.nodes.filter((n) => n.type === "decl").map((d) => `${d.prop}:${d.value}`).join(";");
    const sels = r.selector;
    if (/:(hover|active)[^,]*::?(before|after)/.test(sels)) out.pseudoHover.push(`${sels.slice(0, 200)} { ${body.slice(0, 160)} }`);
    if (/var\(--(mouse|specular)-/.test(body)) out.mouseReads.push(sels.slice(0, 200));
    if (/:hover/.test(sels) && /radial-gradient/.test(body)) out.hoverRadial.push(`${sels.slice(0, 200)} { ${body.slice(0, 120)} }`);
  });
}
console.log(JSON.stringify(out, null, 1));
