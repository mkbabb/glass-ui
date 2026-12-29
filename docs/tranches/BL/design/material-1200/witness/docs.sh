#!/bin/bash
# docs.sh <commit>: the few docs the unit tests read (the ones already in the tree's ignored docs/), taken from that commit, with rows/docs-canon.patch on them
set -euo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$M/trees/t; [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
(cd "$T" && find docs -type f) | sort > "$T/.git/docs.list"; git -C /Users/mkbabb/Programming/glass-ui ls-tree -r --name-only "$1" -- docs | sort > "$T/.git/docs.has"
comm -12 "$T/.git/docs.list" "$T/.git/docs.has" > "$T/.git/docs.take"; wc -l < "$T/.git/docs.take"
tr '\n' '\0' < "$T/.git/docs.take" | xargs -0 git -C /Users/mkbabb/Programming/glass-ui archive "$1" -- | tar -x -C "$T"
patch -d "$T" -p1 -s < "$M/rows/docs-canon.patch" && echo "docs of $1, with docs-canon"
