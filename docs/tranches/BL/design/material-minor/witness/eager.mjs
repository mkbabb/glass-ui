// eager.mjs <dist-demo>: the demo's entry and its modulepreloads, counted and summed as tests/gates/boot-graph.test.ts does.
import fs from "node:fs"; import path from "node:path";
const d = process.argv[2], h = fs.readFileSync(path.join(d, "index.html"), "utf8");
const at = (u) => fs.statSync(path.join(d, u.replace(/^\.?\//, ""))).size;
const pre = [...h.matchAll(/<link[^>]*rel="modulepreload"[^>]*href="([^"]+)"/g)].map((m) => m[1]), entry = [...h.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"/g)].map((m) => m[1]);
console.log(d, pre.length, "modulepreloads", [...pre, ...entry].reduce((n, u) => n + at(u), 0), "B");
