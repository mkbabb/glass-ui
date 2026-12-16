#!/usr/bin/env bash
# round2-after.sh: the static reads after round 2's runs, through the guard's light lane:
# the census on v11.3.0 and on the rows head, the type check on src and tests, the bytes and
# the stack check. The tree is left on `rows`, clean.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
G=~/.claude/guard/guarded
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree root"; exit 2; }
git -C "$T" checkout -q base && $G --light --timeout 5 -- node "$L/tools/census.mjs" "$T" "$L/readings/census-r2-base.json" 2>&1 | grep -v WARNING | tail -1
git -C "$T" checkout -q rows && $G --light --timeout 5 -- node "$L/tools/census.mjs" "$T" "$L/readings/census-r2-cure.json" 2>&1 | grep -v WARNING | tail -1
cd "$T" || exit 2
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p "$L/tools/tsconfig.cure.json" > "$L/readings/typecheck-r2-src.txt" 2>&1; echo "rc=$?" >> "$L/readings/typecheck-r2-src.txt"
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p "$L/tools/tsconfig.cure.test.json" > "$L/readings/typecheck-r2-test.txt" 2>&1; echo "rc=$?" >> "$L/readings/typecheck-r2-test.txt"
grep -v WARNING "$L/readings/typecheck-r2-src.txt" | tail -3; grep -v WARNING "$L/readings/typecheck-r2-test.txt" | tail -4
$G --light --timeout 5 -- node "$L/tools/bytes.mjs" 2>&1 | grep -v WARNING | tail -1
"$L/tools/stack-check.sh" 2>&1 | tail -12
