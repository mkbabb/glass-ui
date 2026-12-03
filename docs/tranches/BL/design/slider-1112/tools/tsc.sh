#!/usr/bin/env bash
# tsc.sh <tree> <label>: both vue-tsc projects in a lane tree, once each; writes
# record/tsc-<label>.txt (src) and record/tsc-<label>-test.txt (tests).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
tree=$1 label=$2
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ]
cd "$tree"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > "$D/record/tsc-$label.txt" 2>&1 || true
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$D/record/tsc-$label-test.txt" 2>&1 || true
echo "$label: src $(grep -c 'error TS' "$D/record/tsc-$label.txt" || true), tests $(grep -c 'error TS' "$D/record/tsc-$label-test.txt" || true)"
