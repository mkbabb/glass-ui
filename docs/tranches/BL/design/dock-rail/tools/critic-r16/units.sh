#!/usr/bin/env bash
# units.sh (the round-16 critic, after tools/r16/units.sh) <tree> <tag> [all]: the fade's test file on <tree>, and with
# "all" the src type-check and the lane's test files, each under guarded --light, one at a time, to readings/critic-r16/.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/critic-r16
G=~/.claude/guard/guarded
T="$L/trees/$1"; TAG="$2"
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not a tree: $T"; exit 1; }
FILES="tests/components/custom/scroll-progress-rim tests/styles/typed-track-seam.test.ts tests/components/custom/dock tests/components/custom/overlay tests/composables/motion/springTokenMirror.test.ts"
FADE=tests/components/custom/dock/dockMorphMeasure.fade.test.ts
cd "$T" || exit 1
{ $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FADE 2>&1 | grep -E '✓|×|Test Files|Tests |AssertionError|Expected|Received' | head -30; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG-fade-unit.txt"
echo "$TAG fade $(grep -E 'Tests ' "$R/$TAG-fade-unit.txt")"
[ "${3:-}" = all ] || exit 0
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG.tsc-src.txt"
echo "$TAG tsc-src $(tail -1 "$R/$TAG.tsc-src.txt")"
{ $G --light --timeout 15 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES 2>&1 | grep -E '×|FAIL|Test Files|Tests ' | tail -24; echo "rc=${PIPESTATUS[0]}"; } > "$R/$TAG-units.txt"
echo "$TAG units $(grep -E 'Test Files|Tests ' "$R/$TAG-units.txt" | tr '\n' ' ')"
