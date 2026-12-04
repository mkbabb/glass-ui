#!/usr/bin/env bash
# rows.sh: round 5's per-row branches, one commit per row.
#   trees/r5-20 (release/11.2.0 at b3939cbb8):
#     `rows4n` from `base`: round 4's 149, 219 and M-15 as they are (round 4's cure on this
#       head). 149's comment hunk in sheet/detents/use.ts meets the landed sheet commit's
#       comment, so that one hunk is made by hand (sheetcomment below), as `git apply -3`
#       merges it;
#     `rows5` from `base`: 149 with round 5's edits (edit5.py), then round 4's 219 and M-15.
#   trees/r2-12 (release/11.1.2 at 7d760cd54):
#     `rows5` from `base`: 149 (round 5), 152, 148, 150, 219;
#     `rows5p` from `ports12`: the same with the over-ports cuts of 152 and 150.
# Every git call is git -C on a checked tree path; nothing here touches a release checkout.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
P=$D/patches
R4=$D/record/r4-patches
EDIT=$D/tools/r5/edit5.py
check() { [ -d "$1/.git" ] && [ "$(git -C "$1" rev-parse --show-toplevel)" = "$1" ] || { echo "refused: $1"; exit 9; }; }
commit() { git -C "$1" add -A && git -C "$1" -c user.name=lane -c user.email=lane@local commit -q -m "$2"; }
sheetcomment() {
  python3 - "$1/src/components/sheet/detents/use.ts" <<'EOP'
import sys, pathlib
p = pathlib.Path(sys.argv[1]); t = p.read_text()
old = (" *  with a drag of its own (its root and track are `touch-action: none`, reka captures\n"
       " *  the pointer on them), so a press anywhere on it belongs to the slider: without these\n")
new = (" *  with a drag of its own (it takes the press itself, and reka captures the pointer\n"
       " *  on it), so a press anywhere on it belongs to the slider: without these\n")
assert t.count(old) == 1, "sheet comment not found once"
p.write_text(t.replace(old, new))
EOP
}
build() { # tree from branch round5? patches...
  local T=$1 from=$2 br=$3 r5=$4; shift 4
  check "$T"
  [ -z "$(git -C "$T" status --porcelain)" ] || { echo "refused: $T is not clean"; exit 9; }
  git -C "$T" checkout -q "$from"
  git -C "$T" branch -q -D "$br" 2>/dev/null || true
  git -C "$T" checkout -q -b "$br" "$from"
  for patch in "$@"; do
    row=${patch%%-*}
    if git -C "$T" apply --check "$R4/$patch.patch" 2>/dev/null; then
      git -C "$T" apply --index "$R4/$patch.patch"
    elif [ "$row" = 149 ]; then
      git -C "$T" apply --index --exclude=src/components/sheet/detents/use.ts "$R4/$patch.patch"
      sheetcomment "$T"
      echo "$br: 149's sheet comment made by hand"
    else
      echo "$br: $patch does not apply as it is"; exit 3
    fi
    if [ "$row" = 149 ] && [ "$r5" = yes ]; then python3 "$EDIT" "$T"; fi
    commit "$T" "$row: $patch, round $([ "$r5" = yes ] && echo 5 || echo 4)"
    echo "$br: $patch"
  done
}
build "$D/trees/r5-20" base rows4n no 149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120
build "$D/trees/r5-20" base rows5 yes 149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120
build "$D/trees/r2-12" base rows5 yes 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112 \
  148-thumb-first-frame.1112 150-held-fill-shape.1112 219-no-carriers-disabled-press.1112
build "$D/trees/r2-12" ports12 rows5p yes 149-touch-intent.1112 152-cross-axis-floor-and-chip.1112-over-ports \
  148-thumb-first-frame.1112 150-held-fill-shape.1112-over-ports 219-no-carriers-disabled-press.1112
git -C "$D/trees/r2-12" checkout -q rows5
git -C "$D/trees/r5-20" checkout -q rows5
