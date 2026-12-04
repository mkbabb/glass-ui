#!/usr/bin/env bash
# own.sh: the round-4 critic's own-patch apply checks on scratch indexes seeded from the
# critic's archive trees (each patch alone, the stated needs, the landed three reversing,
# surfaces' lf2 beside the 11.2.0 cuts). Writes record/critic-r4/own.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P=$D/slider-1112/patches; T=$D/slider-1112/trees
A=$T/crit4-20; B=$T/crit4-12
for t in "$A" "$B"; do [ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
S=${SCRATCH:?}; OUT=$D/slider-1112/record/critic-r4/own.txt; : > "$OUT"
seq_try(){ # tree label patches...
  local t=$1; shift; local lab=$1; shift
  export GIT_INDEX_FILE=$S/own-idx; git -C "$t" read-tree base
  local res=""
  for p in "$@"; do
    if [[ $p == R:* ]]; then p=${p#R:}; if git -C "$t" apply --cached -R "$p" 2>/dev/null; then res+=" -R $(basename "$p"):ok"; else res+=" -R $(basename "$p"):FAIL"; fi
    elif git -C "$t" apply --cached "$p" 2>/dev/null; then res+=" $(basename "$p"):ok"
    elif git -C "$t" apply --cached -3 "$p" >/dev/null 2>&1; then res+=" $(basename "$p"):-3"
    else res+=" $(basename "$p"):FAIL"; fi
  done
  rm -f "$GIT_INDEX_FILE"; unset GIT_INDEX_FILE
  echo "$lab:$res" >> "$OUT"
}
for p in 149-touch-intent 219-no-carriers-disabled-press M-15-touch-target; do seq_try "$A" "11.2.0 alone" "$P/$p.1120.patch"; done
seq_try "$A" "11.2.0 M-15 over 149" "$P/149-touch-intent.1120.patch" "$P/M-15-touch-target.1120.patch"
seq_try "$A" "11.2.0 the landed three reversed" "R:$P/150-held-fill-shape.1120.patch" "R:$P/148-thumb-first-frame.1120.patch" "R:$P/152-cross-axis-floor-and-chip.1120.patch"
seq_try "$A" "11.2.0 lf2 then the three" "$D/surfaces-1112/lf2.patch" "$P/149-touch-intent.1120.patch" "$P/219-no-carriers-disabled-press.1120.patch" "$P/M-15-touch-target.1120.patch"
seq_try "$A" "11.2.0 the three then lf2" "$P/149-touch-intent.1120.patch" "$P/219-no-carriers-disabled-press.1120.patch" "$P/M-15-touch-target.1120.patch" "$D/surfaces-1112/lf2.patch"
for p in 149-touch-intent 152-cross-axis-floor-and-chip 148-thumb-first-frame 150-held-fill-shape 219-no-carriers-disabled-press; do seq_try "$B" "11.1.x alone" "$P/$p.1112.patch"; done
seq_try "$B" "11.1.x 219 over 149" "$P/149-touch-intent.1112.patch" "$P/219-no-carriers-disabled-press.1112.patch"
seq_try "$B" "11.1.x 219 over 149 and 150" "$P/149-touch-intent.1112.patch" "$P/150-held-fill-shape.1112.patch" "$P/219-no-carriers-disabled-press.1112.patch"
seq_try "$B" "11.1.x the ready three" "$P/152-cross-axis-floor-and-chip.1112.patch" "$P/148-thumb-first-frame.1112.patch" "$P/150-held-fill-shape.1112.patch"
seq_try "$B" "11.1.x lf2 (an 11.2.0 cut) then the five" "$D/surfaces-1112/lf2.patch" "$P/149-touch-intent.1112.patch" "$P/152-cross-axis-floor-and-chip.1112.patch" "$P/148-thumb-first-frame.1112.patch" "$P/150-held-fill-shape.1112.patch" "$P/219-no-carriers-disabled-press.1112.patch"
for t in "$A" "$B"; do if [ -n "$(git -C "$t" status --porcelain)" ]; then echo "$(basename "$t") NOT clean" >> "$OUT"; else echo "$(basename "$t") left clean" >> "$OUT"; fi; done
