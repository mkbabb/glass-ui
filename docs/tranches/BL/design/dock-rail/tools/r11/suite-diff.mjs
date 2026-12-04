// suite-diff.mjs <control.vitest.json> <cure.vitest.json> (round 11): the two whole-suite runs' test
// counts and failing names, and the names failing on one only.
import { readFileSync } from "node:fs";
const read = (f) => {
    const j = JSON.parse(readFileSync(f, "utf8"));
    const failed = new Set();
    for (const r of j.testResults) {
        for (const a of r.assertionResults) if (a.status === "failed") failed.add(a.fullName);
        if (r.status === "failed" && !r.assertionResults.length) failed.add(`(file) ${r.name.split("/trees/")[1]?.replace(/^[^/]+\//, "") ?? r.name}`);
    }
    return { total: j.numTotalTests, failed: j.numFailedTests, names: failed };
};
const [a, b] = process.argv.slice(2).map(read);
console.log(`control: ${a.total} tests, ${a.failed} failed, ${a.names.size} failing names`);
console.log(`cure: ${b.total} tests, ${b.failed} failed, ${b.names.size} failing names`);
console.log(`only on the control: ${[...a.names].filter((n) => !b.names.has(n)).join(" | ") || "none"}`);
console.log(`only on the cure: ${[...b.names].filter((n) => !a.names.has(n)).join(" | ") || "none"}`);
