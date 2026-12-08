#!/usr/bin/env bash
# witness.sh <label> <rev> [files...]: test files at c4-rows with src/ and demo/ at <rev> (c3-rows, v1121 or
# c4-rows), in trees/c4. One guarded light run, vitest --maxWorkers=2. The tree goes back to c4-rows.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c4
L=$1; REV=$2; shift 2
OUT=$D/readings/critic-r4/vitest-$L.txt
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c4-rows
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
FILES="$*"
trap 'git -C "$T" checkout -q -f c4-rows' EXIT
if [ "$REV" != c4-rows ]; then
  git -C "$T" checkout -q "$REV" -- src demo
  git -C "$T" diff --name-only --diff-filter=A "$REV" c4-rows -- src demo | (cd "$T" && xargs /bin/rm -f --)
fi
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES" > "$OUT" 2>&1 || true
echo "$L: $(grep -E 'Test Files|Tests  ' "$OUT" | tr -s ' ' | tr '\n' ';')"
