// The published sheets as flat rules: sheet, layer, media, selector, specificity, properties.
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module";
const F = path.resolve(import.meta.dirname, "..");
export function flat(T) {
    const req = createRequire(path.resolve(T) + "/package.json"), postcss = req("postcss"), sp = createRequire(F + "/../upkeep-minor/trees/site/daraksha/package.json")("postcss-selector-parser"); const D = path.resolve(T, "dist/styles"), out = [];
    const exp = new Set(Object.values(JSON.parse(fs.readFileSync(path.resolve(T) + "/package.json")).exports).filter((v) => typeof v === "string").map((v) => path.basename(v)));
    const spec = (n) => { let a = 0, b = 0, c = 0; const max = (l) => l.map(spec).sort((x, y) => y[0] - x[0] || y[1] - x[1] || y[2] - x[2])[0] ?? [0, 0, 0]; const add = (s) => { a += s[0]; b += s[1]; c += s[2]; };
        for (const x of n.nodes) { if (x.type === "id") a++; else if (x.type === "class" || x.type === "attribute") b++; else if (x.type === "tag") c++; else if (x.type === "pseudo") { if (x.value === ":where") continue; if (/^:(is|not|has|-webkit-any|global)$/.test(x.value)) add(max(x.nodes)); else if (x.value.startsWith("::")) { c++; } else { b++; if (x.nodes.length && /nth-/.test(x.value)) continue; } } } return [a, b, c]; };
    const STATE = /^:(hover|focus|focus-visible|focus-within|active|disabled|enabled|checked|indeterminate|not|has|empty|placeholder-shown|popover-open|modal|first-child|last-child|only-child|first-of-type|last-of-type|nth-child|nth-last-child|open|target|read-only|invalid|user-invalid|autofill)$/;
    const loose = (sel) => { const a = loosen(sel, false); return /[.#][\w-]|data-slot/.test(a[0]) ? a : loosen(sel, true); };
    const loosen = (sel, attrs) => { let pe = ""; const r = sp((root) => { root.walk((x) => { if (x.type === "pseudo" && x.value.startsWith("::")) { pe = x.value; } }); root.walkPseudos((x) => { if (x.value.startsWith("::") || STATE.test(x.value) || /^:(host|host-context|state)$/.test(x.value)) x.remove(); }); root.walkAttributes((x) => { if (!attrs && !/^data-slot/.test(x.attribute)) x.remove(); }); }).processSync(sel); return [r, pe]; };
    const files = fs.readdirSync(D, { recursive: true }).filter((f) => f.endsWith(".css") && !/^(index|styles)\.css$/.test(f));
    for (const f of files) { const part = !f.includes("/") && exp.has(f) && f !== "components.css" && !/^(fonts|font-files|theme)/.test(f); const root = postcss.parse(fs.readFileSync(D + "/" + f, "utf8"));
        const visit = (node, ctx) => node.each((x) => { if (x.type === "atrule") { if (/^(keyframes|property|font-face|theme|import|reference|custom-variant)$/.test(x.name)) return; if (x.name === "utility") { return; } if (!x.nodes) return; visit(x, { ...ctx, layer: x.name === "layer" ? [ctx.layer, x.params].filter(Boolean).join(".") : ctx.layer, media: x.name === "layer" ? ctx.media : [...ctx.media, "@" + x.name + " " + x.params] }); }
            else if (x.type === "rule") { const props = {}; let nested = false; x.each((d) => { if (d.type === "decl") props[d.prop] = d.value + (d.important ? " !" : ""); else if (d.type !== "comment") nested = true; });
                const sels = x.selectors.flatMap((s) => ctx.parent ? ctx.parent.map((p) => (s.includes("&") ? s.replaceAll("&", `:is(${p})`) : `:is(${p}) ${s}`)) : [s]);
                if (Object.keys(props).length) for (const s of sels) { try { const [l, pe] = loose(s); out.push({ f, part, layer: ctx.layer, media: ctx.media, s, l: l.replace(/::[\w-]+(\([^)]*\))?/g, ""), pe, sp: spec(sp().astSync(s).nodes[0]), props }); } catch (e) { console.error(f, s, String(e).slice(0, 80)); } }
                if (nested) visit(x, { ...ctx, parent: sels }); } });
        visit(root, { layer: "", media: [] }); }
    return out;
}
if (process.argv[1].endsWith("sheets.mjs")) { const r = flat(process.argv[2]); console.log(r.length, r.filter((x) => x.part).length, [...new Set(r.map((x) => x.layer))]); console.log(r.filter((x) => x.f === "dock.css").slice(20, 23)); }
