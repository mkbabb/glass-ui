#!/usr/bin/env bash
# unit.sh <tree> <out.txt>: copies the critic's unit cells into <tree>/tests/__c3 (excluded
# from git) and runs them there with --maxWorkers=2.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__c3"
grep -qx 'tests/__c3' "$tree/.git/info/exclude" || echo 'tests/__c3' >> "$tree/.git/info/exclude"
cp "$D/tools/critic-r3/unit/"*.test.ts "$tree/tests/__c3/"
cd "$tree" && node node_modules/vitest/vitest.mjs run tests/__c3/c3-cells.test.ts --maxWorkers=2 --reporter=verbose > "$out" 2>&1 || true
grep -E '✓|×|fall:|webgpu:|aurora-like|stops:|largest stop|AssertionError|Tests  ' "$out" | head -40
