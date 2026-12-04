#!/usr/bin/env bash
# units.sh (the round-9 critic, after the round-8 critic's): type-checks and unit reads, each under
# guarded --light, one at a time. On the cure: the src and test type-checks; the lane's test files
# with the dock's, the overlay's and the rim's directories and the token mirror. On round 8's row
# and the base: the same files, as controls. The fade test alone on round 8's row (copied in, then
# removed) and on the cure.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r9
G=~/.claude/guard/guarded
CURE=$L/trees/cr9-cure; BASE=$L/trees/cr9-base; R8=$L/trees/cr9-r8
for t in "$CURE" "$BASE" "$R8"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
clean() { grep -v -E 'ARMED|^\s*$' "$1" || true; }
cd "$CURE"
set +e
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/cure.tsc-src.raw" 2>&1; rc=$?
{ clean "$R/cure.tsc-src.raw" | tail -6; echo "rc=$rc"; } > "$R/cure.tsc-src.txt"; rm -f "$R/cure.tsc-src.raw"
echo "cure tsc-src rc=$rc"
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > "$R/cure.tsc-test.raw" 2>&1; rc=$?
{ clean "$R/cure.tsc-test.raw" | grep -E 'error TS' | head -10; echo "rc=$rc"; } > "$R/cure.tsc-test.txt"; rm -f "$R/cure.tsc-test.raw"
echo "cure tsc-test rc=$rc"
for T in "$CURE" "$R8" "$BASE"; do
  cd "$T"
  n=$(basename "$T")
  $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES > "$R/$n-units.raw" 2>&1; rc=$?
  { grep -E '×|FAIL|Test Files|Tests ' "$R/$n-units.raw" | tail -24; echo "rc=$rc"; } > "$R/$n-units.txt"; rm -f "$R/$n-units.raw"
  echo "$n units rc=$rc"
done
# the fade test on round 8's row: copy it in, run, remove
cp "$CURE/$FADE" "$R8/$FADE"
cd "$R8"
$G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FADE > "$R/r8-fade.raw" 2>&1; rc=$?
rm -f "$R8/$FADE"
{ grep -E '✓|×|FAIL|Test Files|Tests |AssertionError|Expected|Received' "$R/r8-fade.raw" | head -40; echo "rc=$rc"; } > "$R/r8-fade.txt"; rm -f "$R/r8-fade.raw"
echo "r8 fade rc=$rc"
git -C "$R8" status --short | grep -v node_modules || true
