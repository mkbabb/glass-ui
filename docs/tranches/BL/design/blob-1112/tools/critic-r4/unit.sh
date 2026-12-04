#!/usr/bin/env bash
# unit.sh <tree> <out.txt>: the round 4 critic's cells (unit/c4-cells.test.ts), copied
# into <tree>/tests/__c4 (excluded from git) and run there. Run under the guard.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__c4"
cp "$D/tools/critic-r4/unit/c4-cells.test.ts" "$tree/tests/__c4/"
cd "$tree" && node node_modules/vitest/vitest.mjs run tests/__c4/c4-cells.test.ts --maxWorkers=2 --reporter=verbose > "$out" 2>&1 || true
grep -E '^(A|B|C|D):|✓|×|Tests  |→' "$out" | sed 's/ [0-9]*ms$//' | head -40
