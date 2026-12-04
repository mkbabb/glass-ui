#!/bin/bash
# stack5.sh <tree name>: a tree of 49cc730ea with every row's patch in LANDING's order, each applied plain.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
bash "$L/mktree.sh" 49cc730ea "$1"
T=$L/trees/$1
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
for p in r85 r67 r65 r71 r68 r203 r167 r218 r86 r64c lf2; do
    git -C "$T" apply "$L/$p.patch"
    echo "$p $(shasum -a 256 "$L/$p.patch" | cut -c1-8) applied"
done
