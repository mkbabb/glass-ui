#!/usr/bin/env bash
# gates.sh: on the cure in trees/c3, one heavy run each, in turn: the library build, the demo's dist build, then the full
# suite (vitest --maxWorkers=2) with the eight docs files CI checks out (from v11.2.1, untracked); then the test typecheck.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c3
R=$D/readings/critic-r3
MAIN=/Users/mkbabb/Programming/glass-ui
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c3-rows
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
G=~/.claude/guard/guarded
$G --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build" > "$R/build-lib.txt" 2>&1 || { echo "lib build failed"; tail -5 "$R/build-lib.txt"; exit 1; }
echo "$(date +%T) lib: $(ls "$T/dist" | grep -c '\.js$') js; doors: $(cd "$T/dist" && ls dot-ring.js alert.js skeleton.js accordion.js 2>&1 | tr '\n' ' ')"
$G --timeout 20 -- bash -c "cd '$T' && node node_modules/vite/bin/vite.js build --config demo/vite.demo-dist.config.ts" > "$R/build-demo.txt" 2>&1 || { echo "demo build failed"; tail -5 "$R/build-demo.txt"; exit 1; }
echo "$(date +%T) demo built"
# The docs files CI checks out (ci.yml's sparse list), from v11.2.1.
for f in $(sed -n '/sparse-checkout: |/,/ref:/p' "$T/.github/workflows/ci.yml" | grep -E '^\s+/docs/.+' | tr -d ' ' | sed 's#^/##'); do
  mkdir -p "$T/$(dirname "$f")"; git -C "$MAIN" show "v11.2.1:$f" > "$T/$f"
done
ls -R "$T/docs" | head -20
$G --timeout 30 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2" > "$R/vitest-full-cure.txt" 2>&1 || true
echo "$(date +%T) full: $(grep -E 'Test Files|Tests  ' "$R/vitest-full-cure.txt" | tr -s ' ' | tr '\n' ';')"
$G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json; echo tests-exit \$?" 2>&1 | grep -v ARMED | tail -3 >> "$R/typecheck-cure.txt"
tail -1 "$R/typecheck-cure.txt"
