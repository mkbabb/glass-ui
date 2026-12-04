#!/usr/bin/env bash
# stack-newhead.sh: the 11.2.0 cuts beside other lanes' patches on release/11.2.0 as it
# moved at 03:51 (b3939cbb8), on scratch indexes seeded from the critic's tree crit4-20n.
# Appends to record/critic-r4/new-head.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
P=$D/slider-1112/patches; A=$D/slider-1112/trees/crit4-20n
[ -d "$A/.git" ] && [ "$(git -C "$A" rev-parse --show-toplevel)" = "$A" ]
S=${SCRATCH:?}; OUT=$D/slider-1112/record/critic-r4/new-head.txt
try(){ local n; n=$(basename "$(dirname "$2")")/$(basename "$2")
  if git -C "$1" apply --cached "$2" 2>/dev/null; then echo "    $n: applies" >> "$OUT"
  elif git -C "$1" apply --cached -3 "$2" >/dev/null 2>&1; then echo "    $n: applies with -3" >> "$OUT"
  else echo "    $n: DOES NOT APPLY" >> "$OUT"; git -C "$1" apply --cached --check "$2" 2>&1 | head -1 | sed 's/^/       /' >> "$OUT" || true; fi; }
seed(){ export GIT_INDEX_FILE=$S/idx-$1; git -C "$A" read-tree base; }
mine=(149-touch-intent.1120 219-no-carriers-disabled-press.1120 M-15-touch-target.1120)
for o in $D/surfaces-1112/r167.patch $D/surfaces-1112/r203.patch $D/surfaces-1112/lf2.patch $D/sheet-rows/rows/g-hs-3.patch $D/sheet-rows/rows/mb-08.patch $D/phone-register/cure.patch; do
  echo "  $(stat -f '%Sm' -t '%H:%M' "$o") $(basename "$(dirname "$o")")/$(basename "$o"), then the three; the three, then it" >> "$OUT"
  seed a; try "$A" "$o"; for m in "${mine[@]}"; do try "$A" "$P/$m.patch"; done; unset GIT_INDEX_FILE
  seed b; for m in "${mine[@]}"; do try "$A" "$P/$m.patch"; done; try "$A" "$o"; unset GIT_INDEX_FILE
done
echo "  crit4-20n left $( [ -z "$(git -C "$A" status --porcelain)" ] && echo clean || echo DIRTY)" >> "$OUT"
