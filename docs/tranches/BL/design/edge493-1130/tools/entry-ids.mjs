// entry-ids.mjs <consumer-prose.test.ts> <entry.md>: runs the release's own internal-id
// patterns (the INTERNAL_ID list in tests/docs/consumer-prose.test.ts, read from the file
// given, so they are the tree's own) over the CHANGELOG entry, line by line. That test
// reads MIGRATION.md, README.md and the 11.0.0 entry only, never 11.3.0's section, so the
// entry is checked here. Prints each hit and the count; exits 1 on any hit.
import { readFileSync } from "node:fs";

const [testPath, entryPath] = process.argv.slice(2);
const source = readFileSync(testPath, "utf8");
const block = source.slice(source.indexOf("const INTERNAL_ID"), source.indexOf("];", source.indexOf("const INTERNAL_ID")));
const patterns = [...block.matchAll(/^\s*\["([^"]+)",\s*\/(.+)\/([a-z]*)\],\s*$/gm)].map(([, family, body, flags]) => [
    family,
    new RegExp(body, flags),
]);
if (patterns.length === 0) throw new Error(`no INTERNAL_ID patterns read from ${testPath}`);
const hits = [];
readFileSync(entryPath, "utf8")
    .split("\n")
    .forEach((line, i) => {
        for (const [family, re] of patterns) if (re.test(line)) hits.push(`${i + 1} [${family}] ${line.trim()}`);
    });
console.log(`${patterns.length} patterns read; ${hits.length} hits`);
for (const h of hits) console.log(h);
process.exit(hits.length ? 1 : 0);
