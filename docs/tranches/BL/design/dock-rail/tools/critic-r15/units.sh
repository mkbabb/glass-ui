#!/usr/bin/env bash
# units.sh (the round-15 critic, after the round-14 critic's): type-checks and unit reads, each under guarded
# --light, one at a time. On cr15-cure: the src type-check, the fade's test file and the lane's test files; the
# cure's fade test over round 14's source (cr14-cure, the previous critic's tree: copied in for the one run, then
# removed); on cr15-alt and cr15-altb (my readings): the src type-check and the fade's test file.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r15
G=~/.claude/guard/guarded
CURE=$L/trees/cr15-cure; R14=$L/trees/cr14-cure
for t in "$CURE" "$R14"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
set +e
tsc() { $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; }
fade() { $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$1" 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; }
cd "$CURE"
tsc > "$R/cure.tsc-src.txt"; echo "cure tsc-src $(tail -1 "$R/cure.tsc-src.txt")"
fade $FADE > "$R/cure-fade-unit.txt"; echo "cure fade $(tail -1 "$R/cure-fade-unit.txt")"
cp "$CURE/$FADE" "$R14/${FADE%.test.ts}-c15.test.ts"
cd "$R14"
fade "${FADE%.test.ts}-c15.test.ts" > "$R/r14-fade-unit.txt"; echo "r14 fade $(tail -1 "$R/r14-fade-unit.txt")"
rm -f "$R14/${FADE%.test.ts}-c15.test.ts"
cd "$CURE"
{ $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -24; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure-units.txt"
echo "cure units $(tail -1 "$R/cure-units.txt")"
for a in cr15-alt cr15-altb; do
  cd "$L/trees/$a" || continue
  tsc > "$R/$a.tsc-src.txt"; echo "$a tsc-src $(tail -1 "$R/$a.tsc-src.txt")"
  fade $FADE > "$R/$a-fade-unit.txt"; echo "$a fade $(tail -1 "$R/$a-fade-unit.txt")"
done
