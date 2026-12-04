#!/usr/bin/env bash
# stack.sh: the round-4 critic's apply checks beside other lanes' patches as they stand,
# on scratch indexes seeded from the critic's archive trees. Writes stack.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P=$D/slider-1112/patches; T=$D/slider-1112/trees
A=$T/crit4-20; B=$T/crit4-12
for t in "$A" "$B"; do [ -d "$t/.git" ] && [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ]; done
S=${SCRATCH:?}; OUT=$D/slider-1112/record/critic-r4/stack.txt; : > "$OUT"
try(){ local n; n=$(basename "$(dirname "$2")")/$(basename "$2")
  if git -C "$1" apply --cached "$2" 2>/dev/null; then echo "  $n: applies" >> "$OUT"
  elif git -C "$1" apply --cached -3 "$2" >/dev/null 2>&1; then echo "  $n: applies with -3" >> "$OUT"
  else echo "  $n: DOES NOT APPLY" >> "$OUT"; git -C "$1" apply --cached --check "$2" 2>&1 | head -2 | sed 's/^/     /' >> "$OUT" || true; fi; }
seed(){ export GIT_INDEX_FILE=$S/idx-$1; git -C "$2" read-tree base; }
mine20=(149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120)
mine12=(149-touch-intent.1112 152-cross-axis-floor-and-chip.1112 148-thumb-first-frame.1112 150-held-fill-shape.1112 219-no-carriers-disabled-press.1112)
pile=($D/sheet-rows/cure.patch $D/surfaces-1112/r167.over-sheet-rows.patch $D/surfaces-1112/r203.over-sheet-rows.patch $D/surfaces-1112/r68.over-sheet-rows.patch $D/surfaces-1112/r85.over-sheet-rows.patch)
for f in "${pile[@]}" $D/surfaces-1112/r203.patch $D/surfaces-1112/r167.patch $D/sheet-rows/rows/mb-08.patch $D/sheet-rows/rows/g-hs-3.patch $D/phone-register/cure.patch; do echo "  $(stat -f '%Sm' -t '%m-%d %H:%M' "$f") $(basename "$(dirname "$f")")/$(basename "$f")" >> "$OUT"; done
echo "== 11.2.0, sheet-rows' cure, surfaces' over-sheet-rows cuts (r167, r203, r68, r85), then the three" >> "$OUT"
seed a "$A"; for o in "${pile[@]}"; do try "$A" "$o"; done; for m in "${mine20[@]}"; do try "$A" "$P/$m.patch"; done; unset GIT_INDEX_FILE
echo "== 11.2.0, the three first, then the same pile" >> "$OUT"
seed b "$A"; for m in "${mine20[@]}"; do try "$A" "$P/$m.patch"; done; for o in "${pile[@]}"; do try "$A" "$o"; done; unset GIT_INDEX_FILE
for o in $D/surfaces-1112/r203.patch $D/surfaces-1112/r167.patch $D/sheet-rows/rows/mb-08.patch $D/sheet-rows/rows/g-hs-3.patch $D/phone-register/cure.patch; do
  echo "== 11.2.0, $(basename "$o") then the three; the three then it" >> "$OUT"
  seed c "$A"; try "$A" "$o"; for m in "${mine20[@]}"; do try "$A" "$P/$m.patch"; done; unset GIT_INDEX_FILE
  seed d "$A"; for m in "${mine20[@]}"; do try "$A" "$P/$m.patch"; done; try "$A" "$o"; unset GIT_INDEX_FILE
  echo "== 11.1.x, $(basename "$o") then the five; the five then it" >> "$OUT"
  seed e "$B"; try "$B" "$o"; for m in "${mine12[@]}"; do try "$B" "$P/$m.patch"; done; unset GIT_INDEX_FILE
  seed f "$B"; for m in "${mine12[@]}"; do try "$B" "$P/$m.patch"; done; try "$B" "$o"; unset GIT_INDEX_FILE
done
for t in "$A" "$B"; do if [ -n "$(git -C "$t" status --porcelain)" ]; then echo "== $(basename "$t") NOT clean" >> "$OUT"; else echo "== $(basename "$t") left clean" >> "$OUT"; fi; done
