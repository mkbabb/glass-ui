#!/usr/bin/env bash
# units.sh (round 11, a copy of round 10's): type-checks and unit reads, each under guarded --light, one at
# a time. On the cure: the src and test type-checks. On the cure, round 10's row and the base: the lane's
# test files with the dock's, the overlay's and the rim's directories and the token mirror; and the fade's
# test file alone on each. Each run's output is filtered as it comes, so no raw file is kept.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r11
G=~/.claude/guard/guarded
CURE=$L/trees/b11-cure; BASE=$L/trees/b11-base; R10=$L/trees/b11-r10
for t in "$CURE" "$BASE" "$R10"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
cd "$CURE"
set +e
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-src.txt"
echo "cure tsc-src $(tail -1 "$R/cure.tsc-src.txt")"
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1 | grep -E 'error TS' | head -10; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-test.txt"
echo "cure tsc-test $(tail -1 "$R/cure.tsc-test.txt")"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FADE 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure-fade-unit.txt"
echo "cure fade $(tail -1 "$R/cure-fade-unit.txt")"
# The cure's fade test over round 10's source: the cure's test file and the mark's module copied into
# the row's tree for this one run, then removed.
cp "$CURE/$FADE" "$R10/${FADE%.test.ts}-r11.test.ts"
cp "$CURE/src/composables/motion/core/ownAnimation.ts" "$R10/src/composables/motion/core/ownAnimation.ts"
cd "$R10"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "${FADE%.test.ts}-r11.test.ts" 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/r10-fade-unit.txt"
echo "r10 fade $(tail -1 "$R/r10-fade-unit.txt")"
rm -f "$R10/${FADE%.test.ts}-r11.test.ts" "$R10/src/composables/motion/core/ownAnimation.ts"
for T in "$CURE" "$R10" "$BASE"; do
  cd "$T"
  n=$(basename "$T")
  { $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -24; echo "rc=${PIPESTATUS[0]}"; } > "$R/$n-units.txt"
  echo "$n units $(tail -1 "$R/$n-units.txt")"
done
