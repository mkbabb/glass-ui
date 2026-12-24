// eager-diff.mjs <before.jsonl> <after.jsonl>: the boot graph's files whose size moved.
import { readFileSync } from "node:fs";
const [a, b] = process.argv.slice(2).map((f) => JSON.parse(readFileSync(f, "utf8").trim().split("\n")[0]));
for (const k of new Set([...Object.keys(a.each), ...Object.keys(b.each)])) if (a.each[k] !== b.each[k]) console.log(k, a.each[k], b.each[k], (b.each[k] ?? 0) - (a.each[k] ?? 0));
console.log(a.bytes, b.bytes, b.bytes - a.bytes);
