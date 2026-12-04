#!/usr/bin/env bash
# red.sh <tree> <out.txt>: copies the tests the round-3 rows ship from trees/r3work into
# <tree>/tests/__bl and runs them there with --maxWorkers=2, so each cell is read on a
# tree that lacks the cure (the base, or round 2's rows).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
S=$D/trees/r3work
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
tests="tests/components/custom/blob/blob-fission-jitter.test.ts tests/composables/glass/webgl/pausedPaint.test.ts tests/composables/glass/webgl/restorePaint.test.ts tests/composables/glass/webgl/fieldClock.test.ts tests/composables/glass/webgl/revealHold.test.ts tests/components/custom/blob/blob-palette-ease.test.ts tests/components/custom/blob/blob-fission-count.test.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts"
mkdir -p "$tree/tests/__bl"
grep -qx 'tests/__bl' "$tree/.git/info/exclude" || echo 'tests/__bl' >> "$tree/.git/info/exclude"
run=""
for t in $tests; do cp "$S/$t" "$tree/tests/__bl/"; run="$run tests/__bl/$(basename "$t")"; done
cd "$tree" && node node_modules/vitest/vitest.mjs run $run --maxWorkers=2 --reporter=verbose > "$out" 2>&1 || true
grep -E '✓|×|Tests  |Test Files' "$out" | sed 's/ [0-9]*ms$//' | head -80
