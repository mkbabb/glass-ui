#!/usr/bin/env bash
# pausefile.sh <tree> <out.txt>: 127a's new blob-palette-pause.test.ts, copied from
# c5-stack into <tree>/tests/__c5 (excluded from git) and run there. One unit file:
# run under guarded --light.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
S=$D/trees/c5-stack
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__c5"
cp "$S/tests/components/custom/blob/blob-palette-pause.test.ts" "$tree/tests/__c5/"
cd "$tree" && node node_modules/vitest/vitest.mjs run tests/__c5/blob-palette-pause.test.ts --maxWorkers=2 --reporter=verbose > "$out" 2>&1 || true
grep -E '✓|×|Tests  |AssertionError' "$out" | sed 's/ [0-9]*ms$//' | head -20
