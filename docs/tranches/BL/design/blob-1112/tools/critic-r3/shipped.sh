#!/usr/bin/env bash
# shipped.sh <tree> <out.txt>: the eight test files the rows ship, read on <tree>. On the
# stack they run in place; on a tree without the rows they are copied from the stack into
# <tree>/tests/__c3 first (excluded from git), so each cell is read red or green.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
S=$D/trees/c3-stack
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
tests="tests/components/custom/blob/blob-fission-jitter.test.ts tests/composables/glass/webgl/pausedPaint.test.ts tests/composables/glass/webgl/restorePaint.test.ts tests/composables/glass/webgl/fieldClock.test.ts tests/composables/glass/webgl/revealHold.test.ts tests/components/custom/blob/blob-palette-ease.test.ts tests/components/custom/blob/blob-fission-count.test.ts tests/composables/glass/webgpu/useWebGPUCanvas.test.ts tests/components/custom/blob/blob-surface.test.ts"
run=""
if [ "$tree" = "$S" ]; then run="$tests"; else
  mkdir -p "$tree/tests/__c3"
  grep -qx 'tests/__c3' "$tree/.git/info/exclude" || echo 'tests/__c3' >> "$tree/.git/info/exclude"
  for t in $tests; do cp "$S/$t" "$tree/tests/__c3/"; run="$run tests/__c3/$(basename "$t")"; done
fi
cd "$tree" && node node_modules/vitest/vitest.mjs run $run --maxWorkers=2 --reporter=verbose > "$out" 2>&1 || true
grep -E '✓|×|Tests  |Test Files' "$out" | sed 's/ [0-9]*ms$//' | head -90
