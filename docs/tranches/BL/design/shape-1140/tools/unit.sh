#!/usr/bin/env bash
# unit.sh <ref> <out-stem>: check out <ref> in the lane's one tree (its own git root) and run
# the whole unit suite on two workers with the stack's pinned packages
# (tools/vitest.stack.config.mts). Writes readings/<out-stem>.txt and .json. Run under the
# guard.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140
T="$L/trees/t"
test -d "$T/.git" || { echo "no tree $T"; exit 2; }
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 2; }
git -C "$T" checkout -q "$1" || exit 2
cd "$T" || exit 2
node node_modules/vitest/vitest.mjs run --config "$L/tools/vitest.stack.config.mts" --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$L/readings/$2.json" > "$L/readings/$2.txt" 2>&1
echo "rc=$?" >> "$L/readings/$2.txt"
tail -8 "$L/readings/$2.txt"
