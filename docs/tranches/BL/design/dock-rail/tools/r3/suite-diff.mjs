// suite-diff.mjs <a.vitest.json> <b.vitest.json>: each run's totals, and the failing tests
// by name: in both, only in a, only in b. A file that failed to load counts as one failure,
// named by its file.
import { readFileSync } from "node:fs";

function failures(path) {
    const d = JSON.parse(readFileSync(path, "utf8"));
    const names = new Set();
    for (const file of d.testResults ?? []) {
        const rel = file.name.replace(/^.*\/trees\/[^/]+\//, "");
        const failed = (file.assertionResults ?? []).filter((t) => t.status === "failed");
        for (const t of failed) names.add(`${rel} > ${t.fullName ?? t.title}`);
        if (file.status === "failed" && failed.length === 0) names.add(`${rel} (the file failed: ${(file.message ?? "").split("\n")[0].replace(/\/\S*\/trees\/[^/]+\//g, "").slice(0, 160)})`);
    }
    return { total: d.numTotalTests, failed: d.numFailedTests, files: d.numTotalTestSuites, names };
}
const [a, b] = process.argv.slice(2).filter((x) => !x.startsWith("--")).map(failures);
console.log(`a: ${a.total} tests, ${a.failed} failed, ${a.names.size} failing names`);
console.log(`b: ${b.total} tests, ${b.failed} failed, ${b.names.size} failing names`);
const both = [...a.names].filter((n) => b.names.has(n));
console.log(`in both: ${both.length}`);
console.log("only in a:");
for (const n of [...a.names].filter((n) => !b.names.has(n)).sort()) console.log(`  ${n}`);
console.log("only in b:");
for (const n of [...b.names].filter((n) => !a.names.has(n)).sort()) console.log(`  ${n}`);
if (process.argv.includes("--both")) for (const n of both.sort()) console.log(`  both: ${n}`);
