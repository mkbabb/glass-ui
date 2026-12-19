#!/bin/bash
# witness-unit.sh: this critic's two unit witnesses (../witness.patch) with the two files they
# join, on the head (branch land) and on the earlier critic's trial (branch critic-trial), in
# trees/c-head. The tree is left on land, clean.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
C=$L/trees/c-head
S=$L/critique-r1/second
[ -d "$C/.git" ] && [ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ]
FILES="tests/components/deck/snap-travel.test.ts tests/composables/motion/playSpring.test.ts"
restore() { git -C "$C" checkout -q -- $FILES; git -C "$C" checkout -q land; }
trap restore EXIT
for ref in land critic-trial; do
  git -C "$C" checkout -q -- $FILES
  git -C "$C" checkout -q "$ref"
  git -C "$C" apply "$S/witness.patch"
  echo "== $ref $(git -C "$C" rev-parse --short HEAD)"
  (cd "$C" && node node_modules/vitest/vitest.mjs run --config "$L/critique-r1/tools/vitest.unit.config.mts" --maxWorkers=2 $FILES 2>&1 | grep -E "✓|×|FAIL|Tests |Test Files|AssertionError|expected" | grep -v "^ *✓" | head -30) || true
done
