#!/usr/bin/env bash
# stack3.sh (round 4, over crit3-base): the dwell fold, the menus lane and the sheets lane with this lane's cure.patch, all four
# in several orders, in a scratch index over the base tree's root commit; and whether the two stacked rows apply alone.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121; D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
B=$L/trees/crit3-base; [ -d "$B/.git" ] || exit 1; IDX=$L/trees/.idx.three
W=$D/dock-linger/cure.patch; M=$D/menus-1121/cure.patch; S=$D/sheets-1121/cure.patch; S2=$D/sheets-1121/cure-without-d15.patch; C=$L/cure.patch
for order in "$W $M $S $C" "$C $W $M $S" "$W $C $S2 $M" "$M $S $C $W"; do
  rm -f "$IDX"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree HEAD; ok=applies
  for p in $order; do GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$p" 2>/dev/null || { ok="fails at $p"; break; }; done
  names=""; for p in $order; do names+="$(basename "$(dirname "$p")")/$(basename "$p") "; done
  echo "${names}: ${ok}"
done
rm -f "$IDX"
for p in $D/menus-1121/rows/108-*.patch $D/sheets-1121/rows/d15-handover-stacked.patch; do
  git -C "$B" apply --check "$p" 2>/dev/null && echo "$(basename "$p") alone over the base: applies" || echo "$(basename "$p") alone over the base: fails"
done
