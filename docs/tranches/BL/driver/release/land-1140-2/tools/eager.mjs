// eager.mjs <dist-demo> [label]: the boot-graph gate's BUILD arm measure (tests/gates/
// boot-graph.test.ts, measureEagerGraph): the entry script plus every modulepreload in
// index.html, their count and bytes, with each file's size, as one JSON line.
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
const [dist, label = dist] = process.argv.slice(2);
const html = readFileSync(join(dist, "index.html"), "utf8");
const preloads = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
const entries = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map((m) => m[1]);
const files = [...new Set([...entries, ...preloads])];
const size = (href) => statSync(join(dist, href.replace(/^\.?\//, ""))).size;
const each = Object.fromEntries(files.map((f) => [f.replace(/^.*\//, "").replace(/-[A-Za-z0-9_-]{8}\.js$/, ".js"), size(f)]));
console.log(JSON.stringify({ label, modulepreloads: preloads.length, entries: entries.length, files: files.length, bytes: files.reduce((s, f) => s + size(f), 0), each }));
