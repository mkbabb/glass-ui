#!/usr/bin/env bash
# Writes one patch per row and the combined cure.patch from the lane tree's commits (branch
# `cure3`, the round-3 cure), then
# checks that the cure applies on v11.3.0's blobs (the tree's `base`, a git archive of the
# tag without docs/) and that the rows applied in order give the cure's own tree. Reads git
# objects and a scratch index only, so the tree's checkout is never touched.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5
T="$LANE/trees/v1130"
IDX="${TMPDIR:-/tmp}/bm5-rows-index.$$"
[ -d "$T/.git" ] || { echo "no tree at $T" >&2; exit 2; }
ROWS=(
    "1-travel-no-layout base 591fc2d"
    "2-accent-fill-track 591fc2d bada7cd"
    "3-thumbless-knob bada7cd f33e06b"
    "4-expand-floats f33e06b c5edc95"
    "5-readout c5edc95 ae0fb9c"
    "6-no-lens ae0fb9c 4972286"
    "7-reduced-tweens 4972286 1c31f10"
)
[ "$(git -C "$T" rev-parse --short cure3)" = 1c31f10 ] || { echo "cure3 is not 1c31f10" >&2; exit 3; }
rm -f "$LANE"/rows/*.patch
for row in "${ROWS[@]}"; do
    set -- $row
    git -C "$T" diff --binary "$2" "$3" > "$LANE/rows/$1.patch"
done
git -C "$T" diff --binary base cure3 > "$LANE/cure.patch"
trap 'rm -f "$IDX"' EXIT
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree base
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$LANE/cure.patch"
echo "cure.patch applies on v11.3.0"
for row in "${ROWS[@]}"; do
    set -- $row
    GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$LANE/rows/$1.patch"
    echo "row applies in order: $1"
done
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse cure3^{tree})" ]
echo "the rows in order give the cure's tree"
