#!/usr/bin/env bash
# unit.sh <tree> <test.ts> <out.json>: runs one of the lane's witness tests against <tree>.
# Run under the guard: guarded --light -- tools/unit.sh <tree> <test.ts> <out.json>
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
tree=$1 test=$2 out=$3
case "$tree" in "$DIR/trees"/*) ;; *) echo "refused: $tree" >&2; exit 9 ;; esac
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "refused: not a root" >&2; exit 9; }
mkdir -p "$tree/tests/__bl"
grep -qx 'tests/__bl' "$tree/.git/info/exclude" || echo 'tests/__bl' >> "$tree/.git/info/exclude"
cp "$test" "$tree/tests/__bl/"
name=$(basename "$test")
cd "$tree" && BL_OUT="$out" node node_modules/vitest/vitest.mjs run "tests/__bl/$name" --maxWorkers=2
