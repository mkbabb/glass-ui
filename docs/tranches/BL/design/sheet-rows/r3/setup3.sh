#!/usr/bin/env bash
# setup3.sh: brings round 2's branches from trees/sr into sr3 (read only on sr) so a three-way
# apply finds the blobs, then round 2's mb-08.patch on rel (branch r2mb). Checks that r2mb's
# sheet files are round 2's cure8 files to the byte.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
[ "$(git -C "$TREES/sr" rev-parse --show-toplevel)" = "$TREES/sr" ]
t "$T" fetch -q "$TREES/sr" cure8:refs/r2/cure8 base2:refs/r2/base2 base:refs/r2/base mb08f:refs/r2/mb08f hs3b:refs/r2/hs3b wheel:refs/r2/wheel
P="$SR/r2/readings/r2-mb-08.f7703dd1.patch"
t "$T" checkout -q r2mb
t "$T" apply -3 "$P"
t "$T" ls-files -u | head
t "$T" add -A; t "$T" commit -q -m "round 2 mb-08.patch (-3)"
echo "r2mb tree $(t "$T" rev-parse 'r2mb^{tree}')"
echo "== r2mb vs round 2's cure8 over the sheet's files and tests (expect nothing):"
t "$T" diff --stat refs/r2/cure8 r2mb -- src/components/sheet src/components/dialog tests/components/sheet tests/components/dialog tests/setup.ts | cat
echo "== rel vs round 2's base2 over the same paths (G-HS-3 and G-HF-SCROLL-1 expected):"
t "$T" diff --stat refs/r2/base2 rel -- src/components/sheet src/components/dialog tests/components/sheet tests/components/dialog tests/setup.ts | cat
t "$T" checkout -q rel
t "$T" log --oneline --all | cat
