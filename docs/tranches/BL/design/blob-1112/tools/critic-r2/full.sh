#!/usr/bin/env bash
# full.sh <tree> <out.txt>: the whole vitest suite on a lane tree, --maxWorkers=2.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
cd "$tree" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --exclude 'tests/__bl/**' --exclude 'tests/__crit2/**' > "$out" 2>&1 || true
grep -E "Test Files|Tests  |Duration" "$out"
