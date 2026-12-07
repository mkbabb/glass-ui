// vertical-bound.mjs <capsule.css source>: the most any fold of the capsule's vertical arm
// could save. Minifies the source sheet (lightningcss, as the build does) and prints its
// raw and gzip size, then the same with every rule whose selector names `.vertical`
// outside a `:not()` removed, and the block-axis keyframes with them.
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import postcss from "postcss";
import { transform } from "lightningcss";
const src = readFileSync(process.argv[2], "utf8");
const gz = (b) => gzipSync(b, { level: 9 }).length;
const min = (css) => transform({ filename: "c.css", code: Buffer.from(css), minify: true }).code;
const root = postcss.parse(src);
root.walkRules((r) => {
    const keep = r.selectors.filter((s) => !/\.vertical(?![\w-])/.test(s.replace(/:not\([^)]*\)/g, "")));
    if (!keep.length) r.remove(); else r.selectors = keep;
});
root.walkAtRules("keyframes", (a) => { if (/block/.test(a.params)) a.remove(); });
const whole = min(src), cut = min(root.toString());
console.log(["whole", whole.length, gz(whole)].join("\t"));
console.log(["no-vertical", cut.length, gz(cut)].join("\t"));
console.log(["bound", whole.length - cut.length, gz(whole) - gz(cut)].join("\t"));
