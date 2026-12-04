#!/usr/bin/env bash
# o29.sh (the round-13 critic): on trees/cr13-o29 (an archive of atlas's line at c51ee18a6, docs/ left out, both
# ports committed), the src type-check and the ports' own test files, each under guarded --light.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail; T=$L/trees/cr13-o29; G=~/.claude/guard/guarded; R=$L/readings/critic-r13
cd "$T" || exit 1
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -4; echo "rc=${PIPESTATUS[0]}"; } > $R/o29-tsc-src.txt
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock/GlassDock.run-mark.test.ts 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -12; echo "rc=${PIPESTATUS[0]}"; } > $R/o29-ports-units.txt
cat $R/o29-tsc-src.txt $R/o29-ports-units.txt
