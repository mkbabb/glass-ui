#!/usr/bin/env bash
# unit.sh <tree> <out.txt>: copies the critic's unit cells into <tree>/tests/__crit2 and
# runs them with --maxWorkers=2.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__crit2"
cp "$D/tools/critic-r2/unit/"*.test.ts "$tree/tests/__crit2/"
cd "$tree" && node node_modules/vitest/vitest.mjs run tests/__crit2 --maxWorkers=2 --silent=false --reporter=verbose > "$out" 2>&1 || true
grep -E 'CRIT2|✓|×|FAIL|Tests  ' "$out" | head -40
