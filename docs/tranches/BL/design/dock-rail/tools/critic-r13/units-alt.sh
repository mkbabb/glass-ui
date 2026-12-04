#!/usr/bin/env bash
# units-alt.sh (the round-13 critic): on trees/cr13-alt (the cure with a copy's animations cancelled when it is
# removed, readings/critic-r13/alt-drop.diff), the src type-check and the dock's and the rim's test files, each
# under guarded --light.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail; T=$L/trees/cr13-alt; G=~/.claude/guard/guarded; R=$L/readings/critic-r13
cd "$T" || exit 1
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -4; echo "rc=${PIPESTATUS[0]}"; } > $R/alt-tsc-src.txt
{ $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/dock tests/components/custom/scroll-progress-rim 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -12; echo "rc=${PIPESTATUS[0]}"; } > $R/alt-units.txt
cat $R/alt-tsc-src.txt $R/alt-units.txt
