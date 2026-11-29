// static-read.mjs <dist-demo dir> [--json out.json]
// A static read of the built CSS (every .css under dist-demo/assets): which rules paint a
// surface's ::before, and what they do under hover and press. "A surface" is any
// ::before selector that does not name the opt-in `.glass-specular-track` (the
// minifier writes it `:before`).
//   hoverPaint  a selector with :hover or :active before ::before whose rule declares a
//               radial-gradient or names a --specular-* or --mouse-* property (a read, a
//               write or a transition leg): the pointer lights a surface. Must be empty.
//   pointerRead a surface ::before rule that reads var(--specular-*) or var(--mouse-*):
//               the pointer can position its light. Must be empty.
//   stateLight  a surface ::before rule declaring a radial-gradient: the still light a
//               held state keeps at rest (listed, with its selector, for the record).
//   trackRules  the rules on the opt-in class, counted (the opt-in stays).
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";

const dir = process.argv[2];
const jsonOut = process.argv.includes("--json") ? process.argv[process.argv.indexOf("--json") + 1] : null;
const files = readdirSync(join(dir, "assets")).filter((f) => f.endsWith(".css"));
const out = { files: files.length, hoverPaint: [], pointerRead: [], stateLight: [], trackRules: 0 };
const splitSelectors = (sel) => {
    const parts = []; let depth = 0; let start = 0;
    for (let i = 0; i < sel.length; i++) {
        if (sel[i] === "(") depth++; else if (sel[i] === ")") depth--;
        else if (sel[i] === "," && depth === 0) { parts.push(sel.slice(start, i).trim()); start = i + 1; }
    }
    parts.push(sel.slice(start).trim());
    return parts;
};
for (const f of files) {
    const root = postcss.parse(readFileSync(join(dir, "assets", f), "utf8"));
    root.walkRules((rule) => {
        if (!/::?before/.test(rule.selector)) return;
        const decls = [];
        rule.walkDecls((d) => decls.push(`${d.prop}: ${d.value}`));
        const body = decls.join("; ");
        const media = [];
        for (let p = rule.parent; p; p = p.parent) if (p.type === "atrule" && p.name === "media") media.push(p.params);
        for (const sel of splitSelectors(rule.selector)) {
            if (!/::?before/.test(sel)) continue;
            if (sel.includes("glass-specular-track") && !/:not\(\.glass-specular-track\)/.test(sel)) { out.trackRules++; continue; }
            const head = sel.slice(0, sel.search(/::?before/));
            const entry = { file: f, selector: sel.replace(/\s+/g, " ").slice(0, 260), media: media.join(" / "), body: body.slice(0, 260) };
            const pointer = /var\(--(specular|mouse)-/.test(body);
            const namesSpecular = /--(specular|mouse)-/.test(body);
            const radial = /radial-gradient/.test(body);
            if (/:(hover|active)\b/.test(head) && (radial || namesSpecular)) out.hoverPaint.push(entry);
            if (pointer) out.pointerRead.push(entry);
            if (radial) out.stateLight.push(entry);
        }
    });
}
console.log(`css files ${out.files}; hoverPaint ${out.hoverPaint.length}; pointerRead ${out.pointerRead.length}; stateLight ${out.stateLight.length}; trackRules ${out.trackRules}`);
for (const k of ["hoverPaint", "pointerRead", "stateLight"]) for (const e of out[k].slice(0, 6)) console.log(`  ${k}: ${e.selector}${e.media ? "  @" + e.media : ""}`);
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(out, null, 1));
