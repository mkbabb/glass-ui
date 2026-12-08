#!/usr/bin/env bash
# gates.sh: on the cure (c4-rows) in trees/c4, one guarded heavy run at a time: the library build (and a read of the
# dev warning in it), the demo's dist build and its eager graph (as tests/gates/boot-graph.test.ts counts it), the
# full suite (vitest --maxWorkers=2) with the eight docs files CI checks out (from v11.2.1, untracked), then the test
# typecheck over the fresh dist/ (light). Into readings/critic-r4/.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c4
R=$D/readings/critic-r4
MAIN=/Users/mkbabb/Programming/glass-ui
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c4-rows
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
G=~/.claude/guard/guarded
$G --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build" > "$R/build-lib.txt" 2>&1 || { echo "lib build failed"; tail -5 "$R/build-lib.txt"; exit 1; }
{
  echo "lib: $(ls "$T/dist" | grep -c '\.js$') js; doors: $(cd "$T/dist" && ls dot-ring.js alert.js skeleton.js accordion.js 2>&1 | tr '\n' ' ')"
  echo "files in dist with the aria-label warning's text ('beside a <DialogTitle>'): $(grep -rl 'beside a <DialogTitle>' "$T/dist" | wc -l | tr -d ' ')"
  echo "files in dist with the v11.2.1 Button DEV warning ('<Button> was given'): $(grep -rl '<Button> was given' "$T/dist" | wc -l | tr -d ' ')"
  echo "files in src with the aria-label warning's text: $(grep -rl 'beside a <DialogTitle>' "$T/src" | tr '\n' ' ')"
} > "$R/dist-warning.txt"
cat "$R/dist-warning.txt"
$G --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts" > "$R/build-demo.txt" 2>&1 || { echo "demo build failed"; tail -5 "$R/build-demo.txt"; exit 1; }
node -e '
const fs = require("fs"), path = require("path");
const dir = process.argv[1];
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const pre = [...html.matchAll(/<link[^>]+rel="modulepreload"[^>]+href="([^"]+)"/g)].map((m) => m[1]);
const ent = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map((m) => m[1]);
const files = [...new Set([...ent, ...pre])];
let total = 0;
for (const h of files) total += fs.statSync(path.join(dir, h.replace(/^\//, ""))).size;
console.log(`${files.length} files / ${total} B`);
' "$T/dist-demo" > "$R/boot-cure.txt"
echo "$(date +%T) demo built; eager $(cat "$R/boot-cure.txt")"
for f in $(sed -n '/sparse-checkout: |/,/ref:/p' "$T/.github/workflows/ci.yml" | grep -E '^\s+/docs/.+' | tr -d ' ' | sed 's#^/##'); do
  mkdir -p "$T/$(dirname "$f")"; git -C "$MAIN" show "v11.2.1:$f" > "$T/$f"
done
$G --timeout 30 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2" > "$R/vitest-full-cure.txt" 2>&1 || true
echo "$(date +%T) full: $(grep -E 'Test Files|Tests  ' "$R/vitest-full-cure.txt" | tr -s ' ' | tr '\n' ';')"
$G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo tests-exit \$?" 2>&1 | { grep -v ARMED || true; } | tail -3 > "$R/typecheck-cure.txt"
tail -1 "$R/typecheck-cure.txt"
