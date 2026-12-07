#!/usr/bin/env bash
# unit.sh: the test files that read a file the cure touches (browser tests left out), run on the base and
# on the cure in trees/crit3, each a guarded light vitest run with two workers; then vue-tsc on the cure.
# The branch is switched with git -C on the tree's checked absolute path only.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
T=$L/trees/crit3
R=$L/critic-r3/readings
G=~/.claude/guard/guarded
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
FILES=$(grep -v '\.browser\.test\.ts$' "$L/critic-r3/touched-tests.txt" | tr '\n' ' ')
for b in base cure; do
  git -C "$T" checkout -q "$b" || exit 1
  echo "$(date +%T) vitest $b"
  $G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES" > "$R/unit-$b.log" 2>&1
  echo "rc=$?"; grep -E "Test Files|Tests  " "$R/unit-$b.log"
  grep -E "^ (FAIL|×)|✗" "$R/unit-$b.log" | sort -u > "$R/unit-failset-$b.txt"
done
echo "$(date +%T) vue-tsc cure"
$G --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.json" > "$R/typecheck-cure.log" 2>&1
echo "rc=$?"; tail -3 "$R/typecheck-cure.log"
git -C "$T" checkout -q cure
echo "$(date +%T) units done"
