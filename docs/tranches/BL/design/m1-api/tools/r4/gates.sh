#!/usr/bin/env bash
# gates.sh: on the cure (rows4) in trees/r1, one guarded heavy run at a time: the library build, the demo's dist build
# and its eager graph (measured as tests/gates/boot-graph.test.ts does), then the full suite (vitest --maxWorkers=2)
# with the eight docs files CI checks out (trees/r1/docs/, from v11.2.1, untracked); then the test typecheck over
# the fresh dist/ (light). Into readings/r4/.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
R=$D/readings/r4
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = rows4
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
G=~/.claude/guard/guarded
$G --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build" > "$R/build-lib-cure.txt" 2>&1 || { echo "lib build failed"; tail -5 "$R/build-lib-cure.txt"; exit 1; }
echo "$(date +%T) lib: $(ls "$T/dist" | grep -c '\.js$') js; doors: $(cd "$T/dist" && ls dot-ring.js alert.js skeleton.js accordion.js 2>&1 | tr '\n' ' ')"
$G --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts" > "$R/build-demo-cure.txt" 2>&1 || { echo "demo build failed"; tail -5 "$R/build-demo-cure.txt"; exit 1; }
node -e '
const fs = require("fs"), path = require("path");
const dir = process.argv[1];
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const pre = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
const ent = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map((m) => m[1]);
const files = [...new Set([...ent, ...pre])];
let total = 0; const rows = [];
for (const h of files) { const n = fs.statSync(path.join(dir, h.replace(/^\//, ""))).size; total += n; rows.push([path.basename(h).replace(/-[A-Za-z0-9_-]{8}\.js$/, ".js"), n]); }
rows.sort((a, b) => a[0].localeCompare(b[0]));
console.log(`total ${pre.length} modulepreloads + ${ent.length} entry = ${files.length} files / ${total} B`);
for (const [n, s] of rows) console.log(`${n}\t${s}`);
' "$T/dist-demo" > "$R/boot-cure.txt"
echo "$(date +%T) demo built; $(head -1 "$R/boot-cure.txt")"
ls "$T/docs" > /dev/null
$G --timeout 30 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2" > "$R/vitest-cure-full.txt" 2>&1 || true
echo "$(date +%T) full: $(grep -E 'Test Files|Tests  ' "$R/vitest-cure-full.txt" | tr -s ' ' | tr '\n' ';')"
$G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo tests-exit \$?" 2>&1 | grep -v ARMED | tail -3 >> "$R/typecheck-cure.txt"
tail -1 "$R/typecheck-cure.txt"
