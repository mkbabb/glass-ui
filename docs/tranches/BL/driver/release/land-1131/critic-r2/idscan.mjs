// idscan.mjs <file>...: the shipped-prose test's internal-id families (tests/docs/consumer-prose.test.ts)
// over files that test does not scan (the 11.3.1 CHANGELOG entry, the dock README's added lines).
import { readFileSync } from "node:fs";
const INTERNAL_ID = [
    ["change id (O-NNN)", /\bO-\d{1,3}\b/],
    ["work-item id", /\b[A-Z]{1,2}\.W(?:\d|-)|\bW-[A-Z]{2,}/],
    ["line or band id", /\bU\/B\d|\bB[78]\b/],
    ["release-line code", /\b(?:A[IPWXYZ]|B[A-L])\b(?=[\s.,;:)\]—-]|$)/],
    ["dated record bracket", /\[20\d\d-\d\d-\d\d\b|CORRECTION 20\d\d/],
    ["record path", /docs\/tranches\//],
    ["record vocabulary", /\b[Tt]ranche\b|cure wave|L invariant|\bRIDER\b|Φ\d|\bKS-\d|\bproof:[a-z]/],
];
for (const f of process.argv.slice(2)) {
    let n = 0;
    readFileSync(f, "utf8").split("\n").forEach((line, i) => {
        for (const [fam, re] of INTERNAL_ID) if (re.test(line)) { n++; console.log(`${f}:${i + 1} [${fam}] ${line.trim().slice(0, 120)}`); }
    });
    console.log(`${f.split("/").pop()}: ${n} hits`);
}
