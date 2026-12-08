#!/usr/bin/env bash
# witness.sh <srcrev> <out>: the lane's witness files (the cure's tests) run with src/ at <srcrev>, in the critic's tree,
# then src/ restored to c2-rows. One guarded light run, vitest --maxWorkers=2.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c1
REV=$1; OUT=$2
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c2-rows
test -z "$(git -C "$T" status --porcelain)"
if [ "$REV" != c2-rows ]; then
  git -C "$T" checkout "$REV" -- src
  git -C "$T" diff --name-only --diff-filter=A "$REV" c2-rows -- src | (cd "$T" && xargs /bin/rm -f --)
fi
FILES=$(grep -v -- '-d\.ts$' "$D/readings/witness-files-r2.txt" | grep -v public-surface | tr '\n' ' ')
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES" > "$OUT" 2>&1 || true
if [ "$REV" != c2-rows ]; then
  git -C "$T" checkout c2-rows -- src
  git -C "$T" status --porcelain
fi
grep -E 'Test Files|Tests  ' "$OUT" | tr -s ' '
