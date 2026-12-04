#!/usr/bin/env bash
# over203.sh: in trees/sr4, branch r203 (rel with the surfaces lane's r203.patch), mb3o (r203
# with round 3's rows/mb-08.over-r203.patch) and mb4o (mb3o with this round's commits on mb4,
# picked over it). The tree ends on mb4, clean.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
P203="$SU/r203.patch"
echo "r203.patch $(shasum -a 256 "$P203" | cut -c1-16)  mb-08.over-r203.patch $(shasum -a 256 "$SR/rows/mb-08.over-r203.patch" | cut -c1-16)"
t "$T" checkout -q -B r203 rel
t "$T" apply "$P203"; t "$T" add -A; t "$T" commit -q -m "surfaces r203"
t "$T" checkout -q -B mb3o r203
t "$T" apply "$SR/rows/mb-08.over-r203.patch"; t "$T" add -A; t "$T" commit -q -m "round 3 mb-08 over r203"
echo "mb3o tree $(t "$T" rev-parse 'mb3o^{tree}') (round 3 read 6cfe6ddd)"
t "$T" checkout -q -B mb4o mb3o
for c in $(t "$T" rev-list --reverse mb3..mb4); do t "$T" cherry-pick "$c" >/dev/null && echo "picked $(t "$T" log --format='%h %s' -1 "$c")"; done
echo "mb4o tree $(t "$T" rev-parse 'mb4o^{tree}')"
t "$T" checkout -q mb4
