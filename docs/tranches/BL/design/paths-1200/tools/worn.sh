#!/bin/bash
# The build's own check over the class lists the demo wears (witness/worn.mjs). The test file is put in the tree and moved out.
set -e; H="$(cd "$(dirname "$0")/.." && pwd)"; T="$H/trees/t/tests/styles/worn.test.ts"
sed -e 's#^describe("a class string holds#describe("worn", () => { it("lists", async () => { const { writeFileSync } = await import("node:fs"); const all = JSON.parse(readFileSync(process.env.WORN!, "utf8")) as [string, string][]; const own = await compileUtilities(ROOT, new Set(all.flatMap(([c]) => words(c))), collectStyleClosure(ROOT), theme); writeFileSync(process.env.WORN! + ".out", all.flatMap(([c, url]) => contention(own, [words(c)]).map((x) => url + " " + x)).join("\\n")); }, 60_000); });\n&#' "$H/trees/t/tests/styles/utility-layer.test.ts" > "$T"
trap 'mv "$T" "$H/trees/worn.test.ts.txt"' EXIT
cd "$H/trees/t" && WORN="$H/trees/worn.json" "$HOME/.claude/guard/guarded" --light -- npx vitest run --maxWorkers=2 tests/styles/worn.test.ts -t lists | grep -E "Tests|Error"; sed 's/ in ".*//' "$H/trees/worn.json.out" | sort | uniq -c | sort -rn
