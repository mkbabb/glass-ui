#!/usr/bin/env bash
# units-v.sh (round 14, B3): the cure's fade test file on the cure, and over the row as written at 14:55
# (b14-pre; the file copied into that tree for the one run, then removed); then the lane's test files on the
# cure. Each under guarded --light, one at a time, output filtered as it comes.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r14
G=~/.claude/guard/guarded
CURE=$L/trees/b14-cure; PRE=$L/trees/b14-pre
for t in "$CURE" "$PRE"; do [ -d "$t/.git" ] || { echo "no tree $t"; exit 1; }; done
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
set +e
cd "$CURE"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FADE 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure-fade-unit.txt"
echo "cure fade $(tail -1 "$R/cure-fade-unit.txt")"
cp "$CURE/$FADE" "$PRE/${FADE%.test.ts}-veil.test.ts"
cd "$PRE"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=verbose "${FADE%.test.ts}-veil.test.ts" 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/pre-fade-unit.txt"
echo "pre fade $(tail -1 "$R/pre-fade-unit.txt")"
rm -f "$PRE/${FADE%.test.ts}-veil.test.ts"
cd "$CURE"
{ $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -24; echo "rc=${PIPESTATUS[0]}"; } > "$R/b14-cure-units.txt"
echo "cure units $(tail -1 "$R/b14-cure-units.txt")"
