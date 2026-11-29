// bytes-lf.mjs: leave-finished.ts on base and cure, transformed and minified alone with
// vite's own toolchain (oxc), gzip -9. A per-module estimate, not daraksha's bundle.
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { transformWithOxc, minify } from "/Users/mkbabb/Programming/glass-ui/node_modules/vite/dist/node/index.js";
for (const t of ["critic-base", "critic-cure"]) {
    const src = readFileSync(`../trees/${t}/src/components/_shared/overlay/leave-finished.ts`, "utf8");
    const js = (await transformWithOxc(src, "leave-finished.ts", { lang: "ts" })).code;
    let min = js;
    try { min = (await minify("leave-finished.js", js, {})).code; } catch (e) { console.log("minify unavailable:", String(e).slice(0, 80)); }
    console.log(t, "min", min.length, "gzip9", gzipSync(min, { level: 9 }).length);
}
