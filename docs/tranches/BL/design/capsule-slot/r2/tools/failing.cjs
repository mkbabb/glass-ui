// failing.cjs <a.vitest.json> <b.vitest.json>: each run's counts, and the failing tests and files
// by name: those in both, those only in a, those only in b (vitest --reporter=json).
const read = (path) => {
    const r = require(path);
    const failed = new Set();
    for (const file of r.testResults) {
        const name = file.name.replace(/^.*?\/trees\/[^/]+\//, "");
        if (file.status === "failed" && !file.assertionResults.length) failed.add(`${name} (file)`);
        for (const t of file.assertionResults) if (t.status === "failed") failed.add(`${name} > ${t.fullName}`);
    }
    return {
        counts: { files: r.numTotalTestSuites, tests: r.numTotalTests, passed: r.numPassedTests, failed: r.numFailedTests, pending: r.numPendingTests, todo: r.numTodoTests },
        failed,
    };
};
const [a, b] = process.argv.slice(2).map(read);
console.log("a", JSON.stringify(a.counts));
console.log("b", JSON.stringify(b.counts));
const both = [...a.failed].filter((x) => b.failed.has(x));
console.log(`# failing in both (${both.length})`);
for (const x of both) console.log(x.slice(0, 220));
console.log(`# only in a (${[...a.failed].filter((x) => !b.failed.has(x)).length})`);
for (const x of a.failed) if (!b.failed.has(x)) console.log(x.slice(0, 220));
console.log(`# only in b (${[...b.failed].filter((x) => !a.failed.has(x)).length})`);
for (const x of b.failed) if (!a.failed.has(x)) console.log(x.slice(0, 220));
