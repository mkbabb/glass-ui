#!/usr/bin/env bash
# units.sh: the round-8 critic's type-check and unit reads, each under guarded --light, one at a
# time. On the cure: the src type-check; the lane's test files with the dock's, the overlay's and
# the rim's directories and the token mirror. On the base: the same files, as the control.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r8
G=~/.claude/guard/guarded
CURE=$L/trees/cr8-cure; BASE=$L/trees/cr8-base
for t in "$CURE" "$BASE"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
clean() { grep -v -E 'ARMED|^\s*$' "$1"; }
cd "$CURE" || exit 1
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/cure.tsc-src.raw" 2>&1; rc=$?
{ clean "$R/cure.tsc-src.raw" | tail -6; echo "rc=$rc"; } > "$R/cure.tsc-src.txt"; rm -f "$R/cure.tsc-src.raw"
echo "cure tsc rc=$rc"
for T in "$CURE" "$BASE"; do
  cd "$T" || exit 1
  n=$(basename "$T")
  $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES > "$R/$n-units.raw" 2>&1; rc=$?
  { grep -E '×|FAIL|Test Files|Tests ' "$R/$n-units.raw" | tail -24; echo "rc=$rc"; } > "$R/$n-units.txt"; rm -f "$R/$n-units.raw"
  echo "$n units rc=$rc"
done
