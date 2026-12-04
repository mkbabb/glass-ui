#!/usr/bin/env bash
# rows.sh: round 4's per-row branches, one commit per row, with round 4's edits made in the
# row they belong to (tools/r4/edit.py):
#   trees/r4-20 `rows4` from `base` (release/11.2.0 at 1520836d4, with 152, 148 and 150
#     landed): 149, 219, M-15;
#   trees/r2-12 `rows4` from `base` (release/11.1.2 at 7d760cd54): 149, 152, 148, 150, 219;
#   trees/r2-12 `rows4p` from `ports12` (ports' 11.1.x order): the same with the over-ports
#     cuts of 152 and 150.
# Each row applies its round-3 file from record/r3-patches, then its round-4 edit. Every git
# call is git -C on a checked tree path; nothing here touches a release checkout.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$D/record/r3-patches
EDIT=$D/tools/r4/edit.py
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
commit() { git -C "$1" add -A && git -C "$1" -c user.name=lane -c user.email=lane@local commit -q -m "$2"; }
build() { # tree from branch patches...
  local T=$1 from=$2 br=$3; shift 3
  check "$T"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
  git -C "$T" checkout -q "$from"
  git -C "$T" branch -q -D "$br" 2>/dev/null || true
  git -C "$T" checkout -q -b "$br" "$from"
  for patch in "$@"; do
    row=${patch%%-*}
    git -C "$T" apply --index "$P/$patch.patch" || { echo "$br: $patch does not apply as it is"; exit 3; }
    case "$row" in 149|219) python3 "$EDIT" "$T" "$row" ;; esac
    commit "$T" "$row: $patch, round 4"
    echo "$br: $patch"
  done
}
build "$D/trees/r4-20" base rows4 149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120
build "$D/trees/r2-12" base rows4 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112 \
  148-thumb-first-frame.1112 150-held-fill-shape.1112 219-no-carriers-disabled-press.1112
build "$D/trees/r2-12" ports12 rows4p 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports \
  148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112
git -C "$D/trees/r2-12" checkout -q rows4
git -C "$D/trees/r4-20" checkout -q rows4
