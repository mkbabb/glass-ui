#!/usr/bin/env bash
# prep.sh: round 4's witness page into trees/r4, the dock's unit folder and the type-check on
# trees/r4, then the browser chain (chain.sh). Each step under the guard, one at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-slot
T=$L/trees/r4; R=$L/readings/r4; G=~/.claude/guard/guarded
test -d "$T/.git" || exit 1
echo "prep start $(date +%T)" >> $R/chain.log
$G --light --timeout 10 -- bash "$L"/tools/build.sh "$T" > $R/build-r4.log 2>&1; echo "build r4 exit $? $(date +%T)" >> $R/chain.log
cd "$T" || exit 1
$G --light --timeout 20 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/dock/ > $R/vitest-dock.txt 2>&1; echo "exit $?" >> $R/vitest-dock.txt
echo "units $(tail -1 $R/vitest-dock.txt) $(date +%T)" >> $R/chain.log
$G --light --timeout 20 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.json > $R/suites/r4.typecheck.src-demo.log 2>&1; echo "src+demo exit $?" > $R/suites/r4.typecheck.txt
$G --light --timeout 20 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > $R/suites/r4.typecheck.tests.log 2>&1; echo "tests exit $?" >> $R/suites/r4.typecheck.txt
echo "types $(tr '\n' ' ' < $R/suites/r4.typecheck.txt) $(date +%T)" >> $R/chain.log
cd "$L" || exit 1
bash "$L"/tools/chain.sh
