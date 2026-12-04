#!/usr/bin/env bash
# rows.sh: round 6's per-row branches, one commit per row.
#   trees/r6-20 (release/11.2.0 at f9115f69a):
#     `rows5n` from `base`: round 5's 149, 219 and M-15 as they are (round 5's cure on this head);
#     `rows6` from `base`: 149 with round 6's edits (edit6.py), then 219 and M-15.
#   trees/r2-12 (release/11.1.2 at 7d760cd54; `rows5` there is round 5's cure):
#     `rows6` from `base`: 149 (round 6), 152, 148, 150, 219;
#     `rows6p` from `ports12`: the same with the over-ports cuts of 152 and 150.
# The patches read are round 5's, kept in record/r5-patches. Every git call is git -C on a
# checked tree path; nothing here touches a release checkout.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
R5=$D/record/r5-patches
EDIT=$D/tools/r6/edit6.py
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
commit() { git -C "$1" add -A && git -C "$1" -c user.name=lane -c user.email=lane@local commit -q -m "$2"; }
build() { # tree from branch round6? patches...
  local T=$1 from=$2 br=$3 r6=$4; shift 4
  check "$T"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
  git -C "$T" checkout -q "$from"
  git -C "$T" branch -q -D "$br" 2>/dev/null || true
  git -C "$T" checkout -q -b "$br" "$from"
  for patch in "$@"; do
    row=${patch%%-*}
    git -C "$T" apply --index "$R5/$patch.patch" || { echo "$br: $patch does not apply as it is"; exit 3; }
    if [ "$row" = 149 ] && [ "$r6" = yes ]; then python3 "$EDIT" "$T"; fi
    commit "$T" "$row: $patch, round $([ "$r6" = yes ] && echo 6 || echo 5)"
    echo "$br: $patch"
  done
}
build "$D/trees/r6-20" base rows5n no 149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120
build "$D/trees/r6-20" base rows6 yes 149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120
build "$D/trees/r2-12" base rows6 yes 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112 \
  148-thumb-first-frame.1112 150-held-fill-shape.1112 219-no-carriers-disabled-press.1112
build "$D/trees/r2-12" ports12 rows6p yes 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports \
  148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112
git -C "$D/trees/r2-12" checkout -q rows6
git -C "$D/trees/r6-20" checkout -q rows6
