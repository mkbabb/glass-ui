#!/usr/bin/env bash
# units.sh (the round-14 critic, after the round-13 critic's): type-checks and unit reads, each under guarded
# --light, one at a time. On cr14-cure: the src and test type-checks and the fade's test file; the cure's fade
# test over round 12's source (copied into cr14-r12 for the one run, then removed); the lane's test files on the
# cure.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r14
G=~/.claude/guard/guarded
CURE=$L/trees/cr14-cure; R12=$L/trees/cr14-r12
for t in "$CURE" "$R12"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
cd "$CURE"
set +e
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-src.txt"
echo "cure tsc-src $(tail -1 "$R/cure.tsc-src.txt")"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FADE 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure-fade-unit.txt"
echo "cure fade $(tail -1 "$R/cure-fade-unit.txt")"
cp "$CURE/$FADE" "$R12/${FADE%.test.ts}-c14.test.ts"
cd "$R12"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${FADE%.test.ts}-c14.test.ts" 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/r12-fade-unit.txt"
echo "r12 fade $(tail -1 "$R/r12-fade-unit.txt")"
rm -f "$R12/${FADE%.test.ts}-c14.test.ts"
cd "$CURE"
{ $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -24; echo "rc=${PIPESTATUS[0]}"; } > "$R/cr14-cure-units.txt"
echo "cure units $(tail -1 "$R/cr14-cure-units.txt")"
