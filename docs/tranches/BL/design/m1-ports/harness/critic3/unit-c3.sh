#!/usr/bin/env bash
# unit-c3.sh <ref> <file>...: round 3's critic. Checks <ref> out in trees/c3 (by its absolute
# path) and runs each test file alone (vitest, one worker). Run each call under
# `guarded --light`.
set -uo pipefail
TREE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-ports/trees/c3
[ -d "$TREE/.git" ] || { echo "no tree" >&2; exit 2; }
REF="$1"; shift
git -C "$TREE" checkout -q -f "$REF" || exit 2
echo "ref $REF @ $(git -C "$TREE" rev-parse --short HEAD)"
cd "$TREE" || exit 2
for f in "$@"; do
  out=$(node node_modules/vitest/vitest.mjs run --maxWorkers=1 --no-file-parallelism "$f" 2>&1)
  echo "$f: $(echo "$out" | grep -E '^\s+Tests\s' | tr -s ' ')"
  echo "$out" | grep -E '✗|×|FAIL' | head -8
done
