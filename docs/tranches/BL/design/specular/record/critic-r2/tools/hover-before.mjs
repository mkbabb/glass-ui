// hover-before.mjs <dist-demo dir> [--json out.json]
// The critic's wider static read: every built rule whose selector reaches a ::before
// through :hover or :active, whatever it declares (an opacity, a background, a custom
// property), and every ::before rule on a glass host (a rung, a dock control, a card).
// static-read.mjs flags only a radial gradient or a --specular-*/--mouse-* name, so a
// pointer that lit a surface by opacity alone would pass it.
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import postcss from "postcss";
const dir = process.argv[2];
const jsonOut = process.argv.includes("--json") ? process.argv[process.argv.indexOf("--json") + 1] : null;
const files = readdirSync(join(dir, "assets")).filter((f) => f.endsWith(".css"));
const split = (sel) => { const p = []; let d = 0, s = 0; for (let i = 0; i < sel.length; i++) { if (sel[i] === "(") d++; else if (sel[i] === ")") d--; else if (sel[i] === "," && d === 0) { p.push(sel.slice(s, i).trim()); s = i + 1; } } p.push(sel.slice(s).trim()); return p; };
const HOST = /\.(glass-(wash|quiet|resting|floating|overlay|card|capsule)|dock-(icon|tab)-button|dock-(select|dropdown)-trigger|button)\b/;
const out = { hover: [], host: [] };
const seen = new Set();
for (const f of files) {
    postcss.parse(readFileSync(join(dir, "assets", f), "utf8")).walkRules((rule) => {
        if (!/::?before/.test(rule.selector)) return;
        const body = []; rule.walkDecls((d) => body.push(`${d.prop}: ${d.value}`));
        const media = []; for (let p = rule.parent; p; p = p.parent) if (p.type === "atrule") media.push(`@${p.name} ${p.params}`);
        for (const sel of split(rule.selector)) {
            if (!/::?before/.test(sel)) continue;
            const head = sel.slice(0, sel.search(/::?before/));
            const e = { selector: sel.replace(/\s+/g, " "), media: media.join(" / "), body: body.join("; ").slice(0, 300) };
            const key = e.selector + "|" + e.media + "|" + e.body;
            if (seen.has(key)) continue; seen.add(key);
            if (/:(hover|active)\b/.test(head)) out.hover.push(e);
            if (HOST.test(head)) out.host.push(e);
        }
    });
}
console.log(`hover/press ::before rules ${out.hover.length}; ::before rules on a glass host ${out.host.length}`);
for (const e of out.hover) console.log(`  H ${e.selector}${e.media ? "  " + e.media : ""}\n      ${e.body}`);
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(out, null, 1));
