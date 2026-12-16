#!/usr/bin/env bash
# unit.sh <ref> <out-stem> [test files...]: check out <ref> in the lane's one tree (its own
# git root) and run the unit suite, or the named files, on two workers with the stack's
# pinned packages. Writes readings/<out-stem>.txt (and .json for a whole run). Run under
# the guard.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140
T="$L/trees/t"
test -d "$T/.git" || { echo "no tree $T"; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 2; }
REF="$1"; OUT="$2"; shift 2
git -C "$T" checkout -q "$REF" || exit 2
cd "$T" || exit 2
if [ $# -gt 0 ]; then
    node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.stack.config.mts" --maxWorkers=2 "$@" > "$L/readings/$OUT.txt" 2>&1
else
    node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.stack.config.mts" --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$L/readings/$OUT.json" > "$L/readings/$OUT.txt" 2>&1
fi
echo "rc=$?" >> "$L/readings/$OUT.txt"
tail -12 "$L/readings/$OUT.txt"
