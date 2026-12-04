#!/usr/bin/env bash
# units.sh: the round-7 critic's type-checks and unit reads, each under guarded --light, one at a
# time. On the cure: the src type-check; the lane's test files with the dock's, the overlay's and the
# rim's directories. The bite of round 7's one new assertion (the glide's backwards fill): the cure's
# rim .vue with the fill taken out, the rim's test file run, then the .vue put back with git -C on
# the cure tree's absolute path. The bite of the rows' tests over the base's source. Atlas's line
# with both ports: the src type-check and the three test files the ports touch.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r7
G=~/.claude/guard/guarded
CURE=$L/trees/cr7-cure; BASE=$L/trees/cr7-base; O29=$L/trees/cr7-o29
for t in "$CURE" "$BASE" "$O29"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
RIMT=tests/components/custom/scroll-progress-rim/ScrollProgressRim.test.ts
LANE_TESTS="$RIMT tests/styles/typed-track-seam.test.ts"
clean() { grep -v -E 'ARMED|^\s*$' "$1"; }

cd "$CURE" || exit 1
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/cure.tsc-src.raw" 2>&1; rc=$?
{ clean "$R/cure.tsc-src.raw" | tail -6; echo "rc=$rc"; } > "$R/cure.tsc-src.txt"; rm -f "$R/cure.tsc-src.raw"
echo "cure tsc rc=$rc"

$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $LANE_TESTS tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts > "$R/green.raw" 2>&1; rc=$?
{ grep -E '×|FAIL|Test Files|Tests ' "$R/green.raw" | tail -20; echo "rc=$rc"; } > "$R/green.txt"; rm -f "$R/green.raw"
echo "cure tests rc=$rc"

# the fill's bite: take `, fill: "backwards"` out of the cure's .vue, run the rim's file, put it back
V=src/components/scroll-progress-rim/ScrollProgressRim.vue
sed -i '' 's/, fill: "backwards" }/ }/' "$CURE/$V"
echo "fill lines now: $(grep -c 'fill: "backwards"' "$CURE/$V")" > "$R/bite-fill.txt"
$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $RIMT > "$R/bite-fill.raw" 2>&1; rc=$?
{ grep -E '×|FAIL|Test Files|Tests |AssertionError|Expected|Received|fill' "$R/bite-fill.raw" | head -30; echo "rc=$rc"; } >> "$R/bite-fill.txt"; rm -f "$R/bite-fill.raw"
git -C "$CURE" checkout -- "$V"
echo "fill bite rc=$rc; cure status after: [$(git -C "$CURE" status --short | tr '\n' ' ')]" | tee -a "$R/bite-fill.txt"

cd "$BASE" || exit 1
for f in $LANE_TESTS; do cp "$CURE/$f" "$f"; done
$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $LANE_TESTS > "$R/bite.raw" 2>&1; rc=$?
{ grep -E '×|FAIL|Test Files|Tests ' "$R/bite.raw" | tail -30; echo "rc=$rc"; } > "$R/bite-base.txt"; rm -f "$R/bite.raw"
git -C "$BASE" checkout -- $LANE_TESTS
echo "bite rc=$rc; base status: [$(git -C "$BASE" status --short | tr '\n' ' ')]"

cd "$O29" || exit 1
$G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json > "$R/o29.tsc-src.raw" 2>&1; rc=$?
{ clean "$R/o29.tsc-src.raw" | tail -6; echo "rc=$rc"; } > "$R/o29.tsc-src.txt"; rm -f "$R/o29.tsc-src.raw"
echo "o29 tsc rc=$rc"
$G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $LANE_TESTS tests/components/custom/dock/GlassDock.run-mark.test.ts > "$R/o29-green.raw" 2>&1; rc=$?
{ grep -E '×|FAIL|Test Files|Tests ' "$R/o29-green.raw" | tail -20; echo "rc=$rc"; } > "$R/o29-green.txt"; rm -f "$R/o29-green.raw"
echo "o29 tests rc=$rc"
