// static-dist.mjs <dist dir>: harness/static-read.mjs's classification over every .css file
// under a library dist/ (recursive), the sheets a consumer imports.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith(".css") ? [p] : []; });
const split = (sel) => { const o = []; let d = 0, s = 0; for (let i = 0; i < sel.length; i++) { if (sel[i] === "(") d++; else if (sel[i] === ")") d--; else if (sel[i] === "," && !d) { o.push(sel.slice(s, i).trim()); s = i + 1; } } o.push(sel.slice(s).trim()); return o; };
const files = walk(process.argv[2]);
const out = { files: files.length, hoverPaint: new Set(), pointerRead: new Set(), stateLight: new Set(), track: 0 };
for (const f of files) postcss.parse(readFileSync(f, "utf8")).walkRules((rule) => {
    if (!/::?before/.test(rule.selector)) return;
    const decls = []; rule.walkDecls((d) => decls.push(`${d.prop}: ${d.value}`)); const body = decls.join("; ");
    for (const sel of split(rule.selector)) {
        if (!/::?before/.test(sel)) continue;
        if (sel.includes("glass-specular-track") && !/:not\(\.glass-specular-track\)/.test(sel)) { out.track++; continue; }
        const head = sel.slice(0, sel.search(/::?before/)); const s = sel.replace(/\s+/g, " ").slice(0, 120);
        if (/:(hover|active)\b/.test(head) && (/radial-gradient/.test(body) || /--(specular|mouse)-/.test(body))) out.hoverPaint.add(s);
        if (/var\(--(specular|mouse)-/.test(body)) out.pointerRead.add(s);
        if (/radial-gradient/.test(body)) out.stateLight.add(s);
    }
});
console.log(`css files ${out.files}; hoverPaint ${out.hoverPaint.size}; pointerRead ${out.pointerRead.size}; radial ${out.stateLight.size}; track rules ${out.track}`);
for (const s of out.hoverPaint) console.log("  hoverPaint", s);
