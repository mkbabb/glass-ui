#!/usr/bin/env bash
# suites.sh <tree> <out.txt>: the shipped unit suites the Blob lane's patches touch, run
# against <tree>. Run under the guard: guarded -- tools/suites.sh <tree> <out.txt>
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$DIR/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 \
    tests/composables/glass tests/components/custom/blob tests/components/custom/aurora \
    tests/components/fourier-field tests/components/custom/constellation \
    tests/lifecycle-cleanup.spec.ts tests/public-surface.spec.ts tests/styles > "$out" 2>&1 || true
grep -E 'Test Files|Tests  |FAIL' "$out" | head -60
