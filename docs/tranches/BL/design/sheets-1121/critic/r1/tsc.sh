#!/usr/bin/env bash
# tsc.sh <branches>: vue-tsc over the source and the tests on each branch; the tree ends on rel.
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
T=$R/trees/k1
test -d "$T/.git" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
trap 'git -C "$T" checkout -q -f rel' EXIT
for b in ${1//,/ }; do
  git -C "$T" checkout -q -f "$b"
  cd "$T"
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/critic/r1/tsc-$b-src.log" 2>&1 && echo "$b src rc=0" || echo "$b src rc=$? $(grep -c 'error TS' "$R/critic/r1/tsc-$b-src.log") errors"
  node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$R/critic/r1/tsc-$b-test.log" 2>&1 && echo "$b tests rc=0" || echo "$b tests rc=$? $(grep -c 'error TS' "$R/critic/r1/tsc-$b-test.log") errors"
done
