#!/usr/bin/env bash
# critic round 4: this lane's cure.patch with every other lane's current cure.patch, each pair both orders, and the
# dwell fold, menus and sheets lanes with it in four orders, in a scratch index over crit4-base's root (no work tree).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121; D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
B=$L/trees/crit4-base; [ -d "$B/.git" ] || exit 1; IDX=$L/trees/.idx.crit4; C=$L/cure.patch
check() { rm -f "$IDX"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree HEAD; for p in "$@"; do GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$p" 2>/dev/null || { echo "fails at $(basename "$(dirname "$p")")/$(basename "$p")"; return; }; done; echo applies; }
for o in $(ls $D/*/cure.patch $D/sheets-1121/cure-without-d15.patch 2>/dev/null | grep -v reduced-1121); do
  [ "$(find "$o" -newermt '2026-12-05 18:00' 2>/dev/null)" ] || continue
  sh=$(comm -12 <(grep '^diff --git' "$o" | sed 's#.* b/##' | sort -u) <(grep '^diff --git' "$C" | sed 's#.* b/##' | sort -u) | tr '\n' ' ')
  a=$(git -C "$B" apply --check "$o" 2>/dev/null && echo alone-ok || echo alone-fails)
  echo "$(basename "$(dirname "$o")")/$(basename "$o") $(shasum -a 256 "$o" | cut -c1-8) $(date -r "$o" '+%H:%M') $a | shared: ${sh:-none} | it-then-ours: $(check "$o" "$C") | ours-then-it: $(check "$C" "$o")"
done
W=$D/dock-linger/cure.patch; M=$D/menus-1121/cure.patch; S=$D/sheets-1121/cure.patch; S2=$D/sheets-1121/cure-without-d15.patch
for order in "$W $M $S $C" "$C $W $M $S" "$W $C $S2 $M" "$M $S $C $W"; do
  n=""; for p in $order; do n+="$(basename "$(dirname "$p")") "; done; echo "four: $n: $(check $order)"
done
rm -f "$IDX"
