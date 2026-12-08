#!/usr/bin/env bash
# witness.sh <label> [files...]: the lane's runtime witness files (readings/r3/witness-files.txt, less the type tests,
# public-surface and boot-graph) in the critic's tree trees/c3, with src/ and demo/ at v1121 ("base") or on the
# cure ("cure"). One guarded light run, vitest --maxWorkers=2. The tree goes back to c3-rows.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/c3
L=$1; shift
OUT=$D/readings/critic-r3/vitest-$L.txt
test -d "$T/.git"
test "$(git -C "$T" branch --show-current)" = c3-rows
test -z "$(git -C "$T" status --porcelain --untracked-files=no)"
if [ $# -gt 0 ]; then FILES="$*"; else FILES=$(grep -v -e '-d\.ts$' -e public-surface -e boot-graph "$D/readings/r3/witness-files.txt" | tr '\n' ' '); fi
trap 'git -C "$T" checkout -q -f c3-rows' EXIT
case "$L" in
  *base*)
    git -C "$T" checkout -q v1121 -- src demo
    git -C "$T" diff --name-only --diff-filter=A v1121 c3-rows -- src demo | (cd "$T" && xargs /bin/rm -f --) ;;
esac
~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES" > "$OUT" 2>&1 || true
echo "$L: $(grep -E 'Test Files|Tests  ' "$OUT" | tr -s ' ' | tr '\n' ';')"
