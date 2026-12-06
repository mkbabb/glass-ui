#!/usr/bin/env bash
# types.sh: vue-tsc over the cure's tree (r6), src and tests, to readings/r6/tsc-*-r6.log. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
T=$L/trees/r6
test -d "$T/src" || exit 1
cd "$T" || exit 1
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$L/readings/r6/tsc-src-r6.log" 2>&1; echo "src rc=$?"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$L/readings/r6/tsc-test-r6.log" 2>&1; echo "test rc=$?"
