#!/usr/bin/env bash
# units.sh (the round-10 critic, after tools/r10/units.sh): type-checks and unit reads, each under
# guarded --light, one at a time, on cr10-cure, cr10-r9 and cr10-base (release/11.2.0 at 908a3d985),
# and the cure's fade test over round 9's source (the bite).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r10
G=~/.claude/guard/guarded
CURE=$L/trees/cr10-cure; BASE=$L/trees/cr10-base; R9=$L/trees/cr10-r9
for t in "$CURE" "$BASE" "$R9"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
cd "$CURE" || exit 1
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-src.txt"
echo "cure tsc-src $(tail -1 "$R/cure.tsc-src.txt")"
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1 | grep -E 'error TS' | head -10; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-test.txt"
echo "cure tsc-test $(tail -1 "$R/cure.tsc-test.txt")"
for T in "$CURE" "$R9" "$BASE"; do
  cd "$T" || exit 1
  n=$(basename "$T")
  { $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|✓|FAIL|Test Files|Tests ' | grep -v '✓' | tail -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/$n-units.txt"
  echo "$n units $(tail -1 "$R/$n-units.txt")"
done
# the bite: the cure's fade test over round 9's source
cp "$CURE/tests/components/custom/dock/dockMorphMeasure.fade.test.ts" "$R9/tests/components/custom/dock/dockMorphMeasure.fade.cure.test.ts"
cd "$R9" || exit 1
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=1 tests/components/custom/dock/dockMorphMeasure.fade.cure.test.ts 2>&1 | grep -E '×|✓|Test Files|Tests |AssertionError|Expected|Received' | head -40; echo "rc=${PIPESTATUS[0]}"; } > "$R/bite-r9.txt"
rm -f "$R9/tests/components/custom/dock/dockMorphMeasure.fade.cure.test.ts"
echo "bite $(tail -1 "$R/bite-r9.txt")"
