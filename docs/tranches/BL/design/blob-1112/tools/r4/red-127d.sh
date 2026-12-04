#!/usr/bin/env bash
# red-127d.sh: reverts 127d's three lines in trees/r4next's working copy (the landed
# commit 6fc76cd5b, reversed: its own diff), runs the 127d test there, and restores the
# file with git -C on the tree's own root. Run under the guard (--light).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$D/trees/r4next
out=${1:?out}
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "refused: $T" >&2; exit 9; }
f=src/components/fourier-field/useFourierField.ts
git -C "$T" apply -R "$D/row-127d.patch"
git -C "$T" diff --stat -- "$f"
( cd "$T" && node node_modules/vitest/vitest.mjs run tests/components/fourier-field/fourier-enter.test.ts --maxWorkers=2 --reporter=verbose > "$out" 2>&1 ) || true
git -C "$T" checkout -- "$f"
git -C "$T" diff --stat -- "$f"
grep -E '✓|×|Tests |expected' "$out" | sed 's/ [0-9]*ms$//' | head
