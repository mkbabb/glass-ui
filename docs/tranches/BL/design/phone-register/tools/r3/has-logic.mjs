// has-logic.mjs <tree>...: the shared row's rules in each tree's sheet stylesheet, read by
// selector: every rule whose selector names a detented bottom sheet, whether it keys on
// `:has()`, and what it declares. An engine without `:has()` (Firefox 114 to 120) drops the
// rules that do and keeps the rest.
//   node tools/r3/has-logic.mjs base r2 cure
import { readFileSync } from "node:fs";
import postcss from "/Users/mkbabb/Programming/glass-ui/node_modules/postcss/lib/postcss.js";

const PR = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register";
for (const tree of process.argv.slice(2)) {
    const css = readFileSync(`${PR}/trees/${tree}/src/components/sheet/styles.css`, "utf8");
    const out = [];
    postcss.parse(css).walkRules((rule) => {
        const sel = rule.selector.replace(/\s+/g, " ");
        if (!sel.includes('[data-side="bottom"]')) return;
        const decls = [];
        rule.walkDecls((d) => decls.push(`${d.prop}: ${d.value}`));
        out.push({ has: sel.includes(":has("), decls: decls.join("; ") });
    });
    const kept = out.filter((r) => !r.has);
    console.log(`== ${tree}: ${out.length} rules name a detented bottom sheet, ${out.length - kept.length} key on :has()`);
    for (const r of out) console.log(`   ${r.has ? "has  " : "plain"} ${r.decls}`);
    console.log(`   without :has(), kept: ${kept.length ? kept.map((r) => r.decls).join(" | ") : "none"}`);
}
