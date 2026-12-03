#!/usr/bin/env bash
# sim.sh <tree> <out.json>: runs the math film against <tree>'s blob sources.
# Run under the guard: guarded --light -- tools/sim.sh <tree> <out.json>
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 out=$2
case "$tree" in "$DIR/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__bl"
grep -qx 'tests/__bl' "$tree/.git/info/exclude" || echo 'tests/__bl' >> "$tree/.git/info/exclude"
cp "$DIR/tools/sim/blob-sim.test.ts" "$tree/tests/__bl/"
cd "$tree" && BL_SIM_OUT="$out" node node_modules/vitest/vitest.mjs run tests/__bl/blob-sim.test.ts --maxWorkers=2
