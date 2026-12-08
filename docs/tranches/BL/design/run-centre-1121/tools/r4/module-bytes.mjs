// module-bytes.mjs <tree> <ref>...: useDockRun.ts at each ref, stripped of its types and minified
// alone by rolldown's oxc (`rolldown/utils`, in memory, no bundle), its size raw and gzipped. A
// stand-in for the library build's dock.js while the disk flag refuses heavy runs: it reads only
// what this one module adds.
import { execFileSync } from "node:child_process";
import { gzipSync } from "node:zlib";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const [tree, ...refs] = process.argv.slice(2);
const at = createRequire(`${tree}/package.json`).resolve("rolldown/utils");
const { transformSync, minifySync } = await import(pathToFileURL(at).href);
const F = "src/components/dock/composables/useDockRun.ts";
for (const ref of refs) {
    const src = execFileSync("git", ["-C", tree, "show", `${ref}:${F}`], { encoding: "utf8" });
    const js = transformSync("useDockRun.ts", src).code;
    const { code } = minifySync("useDockRun.js", js, { compress: true, mangle: true });
    console.log(`${ref}\t${Buffer.byteLength(code)}\t${gzipSync(code, { level: 9 }).length}`);
}
