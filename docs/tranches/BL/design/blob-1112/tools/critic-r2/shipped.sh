#!/usr/bin/env bash
# shipped.sh <tree> <out.txt>: the seven tests the rows ship, copied from the stack tree
# into <tree>/tests/__bl when <tree> lacks them, run with --maxWorkers=2.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
S=$D/trees/crit2-stack
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
tests="tests/components/custom/blob/blob-fission-jitter.test.ts tests/composables/glass/webgl/pausedPaint.test.ts tests/composables/glass/webgl/restorePaint.test.ts tests/composables/glass/webgl/fieldClock.test.ts tests/composables/glass/webgl/revealHold.test.ts tests/components/custom/blob/blob-palette-ease.test.ts tests/components/custom/blob/blob-fission-count.test.ts"
run=""
for t in $tests; do
    if [ -e "$tree/$t" ]; then run="$run $t"; else
        mkdir -p "$tree/tests/__bl"; cp "$S/$t" "$tree/tests/__bl/"; run="$run tests/__bl/$(basename "$t")"; fi
done
cd "$tree" && node node_modules/vitest/vitest.mjs run $run --maxWorkers=2 > "$out" 2>&1 || true
grep -E '✓|×|FAIL|Tests  |Test Files' "$out" | head -60
