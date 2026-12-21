#!/usr/bin/env bash
# cure-tree.sh <from> <cure.patch> [3way]: the tree <cure.patch> gives on <from>, in a scratch
# index (no working file is touched), to compare with the tree the lane's rows give.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/trees/t
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
export GIT_INDEX_FILE=$T/../cure.index
git -C "$T" read-tree "$1"
git -C "$T" apply --cached ${3:+--3way} "$2" 2>&1 | grep -v -i 'cleanly\|Falling back' || true
git -C "$T" write-tree
rm -f "$GIT_INDEX_FILE"
