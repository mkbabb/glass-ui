#!/usr/bin/env bash
# unit.sh <tree> <out.txt> <test.ts>...: copies the given cells into <tree>/tests/__bl
# (excluded from git) and runs them there with --maxWorkers=2.
# Run under the guard: guarded --light -- tools/r4/unit.sh <tree> <out> <tests...>
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2; shift 2
case "$tree" in "$D/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__bl"
grep -qx 'tests/__bl' "$tree/.git/info/exclude" || echo 'tests/__bl' >> "$tree/.git/info/exclude"
run=""
for t in "$@"; do cp "$t" "$tree/tests/__bl/"; run="$run tests/__bl/$(basename "$t")"; done
cd "$tree" && node node_modules/vitest/vitest.mjs run $run --maxWorkers=2 --reporter=verbose > "$out" 2>&1 || true
grep -E '✓|×|Tests  |Test Files|least|->|fall:|webgpu:|aurora-like|stops:|largest' "$out" | sed 's/ [0-9]*ms$//' | head -60
