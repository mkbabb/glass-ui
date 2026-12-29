// reads.mjs <rev>: whether a Tailwind size a site reads from its own stylesheet is written out, over glass at <rev>.
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
const S = new URL("..", import.meta.url).pathname, T = join(S, "trees/t");
const reqTw = createRequire(createRequire(join(T, "package.json")).resolve("@tailwindcss/vite"));
const { compile } = await import(pathToFileURL(reqTw.resolve("@tailwindcss/node")));
const d = mkdtempSync(join(S, "trees/reads-"));
execFileSync("sh", ["-c", `git -C '${T}' archive ${process.argv[2]} src | tar -x -C '${d}'`]);
execFileSync("ln", ["-s", join(T, "node_modules"), join(d, "node_modules")]);
const run = async (own) => (await compile(`@import "tailwindcss" source(none);\n@import "tw-animate-css";\n@import "./src/styles/index.css";\n${own}`, { base: d, onDependency() {} })).build([]);
const has = (s, v) => [...s.matchAll(new RegExp(`(?<![\\w-])${v}:\\s*([^;]+);`, "g"))].map((m) => m[1]).join(" ; ") || "ABSENT";
for (const v of ["--radius-md", "--radius-2xl", "--radius-xl", "--shadow-md"]) {
    console.log(v, "| read in a rule:", has(await run(`.a { border-radius: var(${v}) }`), v));
    console.log(v, "| read through a token on :root that a rule reads:", has(await run(`:root { --own: var(${v}) }\n.a { border-radius: var(--own) }`), v));
    console.log(v, "| read through a token on :root alone:", has(await run(`:root { --own: var(${v}) }`), v));
}
