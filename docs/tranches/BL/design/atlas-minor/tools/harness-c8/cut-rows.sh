#!/usr/bin/env bash
# cut-rows.sh <row-tree> <out-dir> (round 7 build seat; round 8 uses it unchanged): one patch per row from the row tree,
# whose commits after its base are, in order, the stand-in, M-6, M-3, M-1, M-5, M-4 and M-2;
# each patch is that commit's `src` and `tests`, so each applies on the one before it and the
# last ends at the whole cure. Writes <out-dir>/<n>-<row>.patch and <out-dir>/cure.body.patch
# (the base to M-2), which cure.patch carries under its index.
set -euo pipefail
TREE="$1"
OUT="$2"
[ -d "$TREE/.git" ] || { echo "not a git root: $TREE" >&2; exit 2; }
mkdir -p "$OUT"
NAMES=(0-stand-in 1-M-6 2-M-3 3-M-1 4-M-5 5-M-4 6-M-2)
COMMITS=($(git -C "$TREE" rev-list --reverse HEAD))
[ "${#COMMITS[@]}" -eq 8 ] || { echo "expected a base and 7 rows, found ${#COMMITS[@]} commits" >&2; exit 2; }
for i in 0 1 2 3 4 5 6; do
    git -C "$TREE" diff "${COMMITS[$i]}" "${COMMITS[$((i + 1))]}" -- src tests > "$OUT/${NAMES[$i]}.patch"
done
git -C "$TREE" diff "${COMMITS[0]}" "${COMMITS[7]}" -- src tests > "$OUT/cure.body.patch"
for i in 0 1 2 3 4 5 6; do
    printf '%s %s\n' "${NAMES[$i]}" "$(git -C "$TREE" diff --shortstat "${COMMITS[$i]}" "${COMMITS[$((i + 1))]}" -- src tests)"
done
