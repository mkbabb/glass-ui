#!/usr/bin/env bash
# rows.sh: rebuilds round 3's per-row branches from each head, one commit per row, with
# round 3's edits made in the row they belong to:
#   149  the glide at an even pace (patches/149 is the round-3 cut before this edit);
#   150  the stylesheet's header no longer names the held fill's deform;
#   219  the hover rule's comment no longer names the grasp register's ink shed;
#   M-15 source and tests only (its CHANGELOG line goes to LANDING for the next candidate).
# Branches: trees/r2-20 `rows3` (from `base`); trees/r2-12 `rows3` (from `base`) and
# `rows3p` (from `ports12`, with the over-ports cuts of 152 and 150). The previous branch of
# each name is kept as `<name>-pre`. Every git call is git -C on a checked tree path.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$D/patches
EDIT=$D/tools/r3/edit.py
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
commit() { git -C "$1" add -A && git -C "$1" -c user.name=lane -c user.email=lane@local commit -q -m "$2"; }
build() { # tree from branch rows...
  local T=$1 from=$2 br=$3; shift 3
  check "$T"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
  git -C "$T" checkout -q "$from"
  git -C "$T" branch -q -D "$br-pre" 2>/dev/null || true
  git -C "$T" branch -q -m "$br" "$br-pre"
  git -C "$T" checkout -q -b "$br" "$from"
  for patch in "$@"; do
    row=${patch%%-*}
    if git -C "$T" apply --index --check "$P/$patch.patch" 2>/dev/null; then
      git -C "$T" apply --index "$P/$patch.patch"
    else
      echo "$br: $patch does not apply as it is"; exit 3
    fi
    python3 "$EDIT" "$T" "$row"
    [ "$row" = M ] && git -C "$T" checkout -q "$from" -- CHANGELOG.md
    commit "$T" "$row: $patch"
    echo "$br: $patch"
  done
}
build "$D/trees/r2-20" base rows3 149-touch-intent.1120 152-cross-axis-floor-and-chip.1120 \
  148-thumb-first-frame.1120 150-held-fill-shape.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120
build "$D/trees/r2-12" base rows3 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112 \
  148-thumb-first-frame.1112 150-held-fill-shape.1112 219-no-carriers-disabled-press.1112
build "$D/trees/r2-12" ports12 rows3p 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports \
  148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112
git -C "$D/trees/r2-12" checkout -q rows3
