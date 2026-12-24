// size-of.mjs <tree> <file...>: a module's own bytes, minified and gzipped.
import { gzipSync } from "node:zlib"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url";
const [tree, ...files] = process.argv.slice(2); const { build } = await import(pathToFileURL(createRequire(tree + "/package.json").resolve("rolldown")).href);
for (const input of files) { const c = (await build({ input, write: false, output: { minify: true } })).output[0].code; console.log(input.split("/").slice(-2).join("/"), c.length, gzipSync(c).length); }
