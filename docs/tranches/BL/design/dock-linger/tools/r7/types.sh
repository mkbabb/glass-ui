#!/usr/bin/env bash
# types.sh: vue-tsc over the cure's tree (r6, round 7 in its working tree), src and tests, to
# readings/r7/tsc-*-r7.log, and the test config's errors in the dock's files. Run under guarded.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
T=$L/trees/r6
test -d "$T/src" || exit 1
cd "$T" || exit 1
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$L/readings/r7/tsc-src-r7.log" 2>&1; echo "src rc=$?"
node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$L/readings/r7/tsc-test-r7.log" 2>&1; echo "test rc=$?"
echo "test errors: $(grep -c 'error TS' "$L/readings/r7/tsc-test-r7.log"), in dock files: $(grep 'error TS' "$L/readings/r7/tsc-test-r7.log" | grep -c -E 'custom/dock/|components/dock/')"
