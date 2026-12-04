#!/usr/bin/env bash
# units.sh: the round-6 critic's type-checks and unit reads, each under guarded --light, one at a
# time. On the cure: the src type-check and the lane's test files with the dock's, the overlay's
# and the rim's directories. The bite: the cure's four test files over the base's source (copied
# in, run, then put back with git -C on the base tree's absolute path). Atlas's line with both
# ports: the src type-check and the three test files the ports touch.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r6
G=~/.claude/guard/guarded
CURE=$L/trees/cr6-cure; BASE=$L/trees/cr6-base; O29=$L/trees/cr6-o29
for t in "$CURE" "$BASE" "$O29"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
LANE_TESTS="tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts tests/components/custom/overlay/restingAnchor.test.ts tests/composables/motion/springTokenMirror.test.ts"
clean() { grep -v -E 'ARMED|^\s*$' "$1"; }

cd "$CURE" || exit 1
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/cure.tsc-src.raw" 2>&1; rc=$?
{ clean "$R/cure.tsc-src.raw" | tail -6; echo "rc=$rc"; } > "$R/cure.tsc-src.txt"; rm -f "$R/cure.tsc-src.raw"
echo "cure tsc rc=$rc"

$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $LANE_TESTS tests/components/custom/dock tests/components/custom/overlay tests/components/custom/scroll-progress-rim > "$R/green.raw" 2>&1; rc=$?
{ grep -E '✓|×|FAIL|Test Files|Tests ' "$R/green.raw" | grep -v '✓' | tail -20; echo "rc=$rc"; } > "$R/green.txt"; rm -f "$R/green.raw"
echo "cure tests rc=$rc"

cd "$BASE" || exit 1
for f in $LANE_TESTS; do mkdir -p "$(dirname "$f")"; cp "$CURE/$f" "$f"; done
$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $LANE_TESTS > "$R/bite.raw" 2>&1; rc=$?
{ grep -E '×|FAIL|Test Files|Tests ' "$R/bite.raw" | tail -30; echo "rc=$rc"; } > "$R/bite-base.txt"; rm -f "$R/bite.raw"
git -C "$BASE" checkout -- tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts tests/composables/motion/springTokenMirror.test.ts
rm -f "$BASE/tests/components/custom/overlay/restingAnchor.test.ts"
echo "bite rc=$rc; base status: $(git -C "$BASE" status --short -- tests | tr '\n' ' ')"

bash "$L/tools/critic-r6/regen.sh" > "$R/regen.txt" 2>&1; echo "regen: $(head -1 "$R/regen.txt")"

cd "$O29" || exit 1
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/o29.tsc-src.raw" 2>&1; rc=$?
{ clean "$R/o29.tsc-src.raw" | tail -6; echo "rc=$rc"; } > "$R/o29.tsc-src.txt"; rm -f "$R/o29.tsc-src.raw"
echo "o29 tsc rc=$rc"
$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts tests/styles/typed-track-seam.test.ts tests/components/custom/dock/GlassDock.run-mark.test.ts > "$R/o29-green.raw" 2>&1; rc=$?
{ grep -E '×|FAIL|Test Files|Tests ' "$R/o29-green.raw" | tail -20; echo "rc=$rc"; } > "$R/o29-green.txt"; rm -f "$R/o29-green.raw"
echo "o29 tests rc=$rc"
