#!/bin/bash
# recut3.sh <row> [patch]: a tree trees/<row>-3 on release/11.2.0's head (b3939cbb8), the row's
# round-2 patch applied there, three-way where it does not apply plain (the old base's blobs
# fetched from trees/b2). Prints what conflicted.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
ROW=$1
P=${2:-$L/$ROW.patch}
T=$L/trees/$ROW-3
bash "$L/mktree.sh" b3939cbb8 "$ROW-3" > /dev/null
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
git -C "$T" fetch -q "$L/trees/b2" HEAD
if git -C "$T" apply --check "$P" 2>/dev/null; then
    git -C "$T" apply "$P"; echo "$ROW: applied plain"
else
    git -C "$T" apply -3 "$P" && echo "$ROW: applied three-way, clean" || { echo "$ROW: three-way left conflicts:"; git -C "$T" diff --name-only --diff-filter=U; }
fi
