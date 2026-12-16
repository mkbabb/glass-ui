// bytes.mjs <dir>...: for each extracted tree (a git archive of the changed modules), the
// minified gzip -9 size of each module alone, not a consumer build:
//   useDeckSnap.ts           rolldown, with vue and the shared motion composables external
//   card/styles.css          lightningcss
//   select/SelectContent.vue compiled by @vue/compiler-sfc (template inlined, the shared
//                            props type left out), then rolldown with every import external
//   sizing.css + light-dark.css, the two token sheets G9 edits, lightningcss
import { gzipSync } from "node:zlib";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
const require = createRequire("/Users/mkbabb/Programming/glass-ui/package.json");
const { build } = require("rolldown");
const { transform } = require("lightningcss");
const sfc = require("@vue/compiler-sfc");
sfc.registerTS(() => require("typescript"));
const gz = (s) => gzipSync(Buffer.from(s), { level: 9 }).length;
const css = (dir, files) => gz(files.map((f) => transform({ filename: "c.css", code: readFileSync(`${dir}/${f}`), minify: true }).code.toString()).join(""));
async function js(input, external) {
    const out = await build({ input, external, write: false, output: { format: "esm", minify: true }, logLevel: "silent" });
    return gz(out.output[0].code);
}
for (const dir of process.argv.slice(2)) {
    const snap = await js(`${dir}/src/components/deck/composables/useDeckSnap.ts`, [/^vue$/, /composables\/motion/]);
    const card = css(dir, ["src/components/card/styles.css"]);
    const file = `${dir}/src/components/select/SelectContent.vue`;
    // The props type extends one from the overlay folder and reka-ui; it is the same at every
    // ref, so it is left out of the measure (the runtime props are the same either way).
    const source = readFileSync(file, "utf8").replace(/defineProps<\w+>\(\)/, "defineProps<{}>()");
    const { descriptor } = sfc.parse(source, { filename: file });
    const code = sfc.compileScript(descriptor, { id: "x", inlineTemplate: true }).content;
    const tmp = mkdtempSync(join(dir, ".bytes-"));
    writeFileSync(join(tmp, "select.ts"), code);
    const select = await js(join(tmp, "select.ts"), [/.*/]).finally(() => rmSync(tmp, { recursive: true }));
    const tokens = css(dir, ["src/styles/tokens/sizing.css", "src/styles/tokens/light-dark.css"]);
    console.log(`${dir.split("/").pop()}\tuseDeckSnap ${snap} B\tcard css ${card} B\tSelectContent ${select} B\ttokens ${tokens} B`);
}
