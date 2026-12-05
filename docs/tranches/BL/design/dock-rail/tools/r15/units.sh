#!/usr/bin/env bash
# units.sh (round 15, after the round-14 critic's) <tree> <tag>: the src and test type-checks, the fade's test file
# and the lane's test files on <tree>, each under guarded --light, one at a time, to readings/r15/<tag>-*.txt.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r15
G=~/.claude/guard/guarded
T="$L/trees/$1"; TAG="$2"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not a tree: $T"; exit 1; }
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
cd "$T"
set +e
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG.tsc-src.txt"
echo "$TAG tsc-src $(tail -1 "$R/$TAG.tsc-src.txt")"
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -8; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG.tsc-test.txt"
echo "$TAG tsc-test $(tail -1 "$R/$TAG.tsc-test.txt")"
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FADE 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG-fade-unit.txt"
echo "$TAG fade $(grep -E 'Tests ' "$R/$TAG-fade-unit.txt")"
{ $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -24; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG-units.txt"
echo "$TAG units $(grep -E 'Test Files|Tests ' "$R/$TAG-units.txt" | tr '\n' ' ')"
