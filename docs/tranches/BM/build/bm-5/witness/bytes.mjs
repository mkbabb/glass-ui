// The slider's shipped bytes at each row: its sheet minified by lightningcss, and its
// component compiled by Vue's SFC compiler (script and template inline, as the library
// ships it) then minified by rolldown's minifier; each gzipped at level 9. Read from the
// lane tree's git objects, so the working tree is never touched.
//   node bytes.mjs > results/bytes.json
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";

const N = "/Users/mkbabb/Programming/glass-ui/node_modules/";
const { minifySync, transformSync } = await import(N + "rolldown/dist/experimental-index.mjs");
const { transform } = await import(N + "lightningcss/node/index.mjs");
const sfc = createRequire(import.meta.url)(N + "@vue/compiler-sfc");
const T = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/trees/v1130";
const show = (rev, path) => execFileSync("git", ["-C", T, "show", `${rev}:${path}`], { maxBuffer: 1 << 24 }).toString();
const gz = (s) => gzipSync(Buffer.from(s), { level: 9 }).length;

function sheet(rev) {
    const code = show(rev, "src/components/slider/styles.css");
    const out = transform({ filename: "styles.css", code: Buffer.from(code), minify: true, errorRecovery: true });
    return gz(out.code.toString());
}

function script(rev, path = "src/components/slider/Slider.vue") {
    const source = show(rev, path);
    const { descriptor } = sfc.parse(source, { filename: `${T}/${path}` });
    const rel = (file) => file.startsWith(`${T}/`) ? file.slice(T.length + 1) : null;
    const fs = {
        fileExists: (file) => {
            const r = rel(file);
            if (!r) return false;
            try {
                execFileSync("git", ["-C", T, "cat-file", "-e", `${rev}:${r}`], { stdio: "ignore" });
                return true;
            } catch {
                return false;
            }
        },
        readFile: (file) => (rel(file) ? show(rev, rel(file)) : undefined),
    };
    const compiled = sfc.compileScript(descriptor, { id: "slider", inlineTemplate: true, fs });
    const js = transformSync("Slider.ts", compiled.content, { lang: "ts" }).code;
    const out = minifySync("Slider.js", js, { compress: true, mangle: true });
    return gz(out.code);
}

const rows = [
    ["v11.3.0", "base"],
    ["1", "591fc2d"],
    ["2", "bada7cd"],
    ["3", "f33e06b"],
    ["4", "17fe9a0"],
    ["5", "4487517"],
    ["6", "854db91"],
    ["7", "be6bbd8"],
    // Round 3's cure, for round 4's own cost.
    ["round 3", "1c31f10"],
];
const result = [];
let prev = null;
for (const [row, rev] of rows) {
    const r = { row, rev, sheetGz: sheet(rev), scriptGz: script(rev) };
    if (prev) {
        r.sheetDelta = r.sheetGz - prev.sheetGz;
        r.scriptDelta = r.scriptGz - prev.scriptGz;
    }
    result.push(r);
    prev = r;
}
const first = result[0];
const last = result.find((r) => r.row === "7");
console.log(JSON.stringify({ rows: result, total: { sheet: last.sheetGz - first.sheetGz, script: last.scriptGz - first.scriptGz } }, null, 2));
