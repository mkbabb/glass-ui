#!/usr/bin/env bash
# Stacks the 11.2.1 lanes' ready rows over the base, one commit per lane, in trees/r1.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$D/m1-api/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
G="git -C $T -c user.name=lane -c user.email=lane@local"
apply() { # label, patch...
  local label=$1; shift
  for p in "$@"; do git -C "$T" apply --index --whitespace=nowarn "$p" || { echo "FAIL $label $p"; exit 2; }; done
  $G commit -qm "stack: $label"
  echo "ok $label $(git -C "$T" rev-parse --short HEAD)"
}
apply "reduced-1121 cure (5e8352d0)" $D/reduced-1121/cure.patch
M=$D/menus-1121/rows
apply "menus-1121 ready rows less 190" \
  $M/104-*.patch $M/118-*.patch $M/119-*.patch $M/175-*.patch $M/186-*.patch $M/102-*.patch $M/206-*.patch \
  $M/110-*.patch $M/247-*.patch $M/105-*.patch $M/103-*.patch $M/192-*.patch $M/108-*.patch $M/113-*.patch \
  $M/114-*.patch $M/106-*.patch
apply "sheets-1121 cure-without-d15 (f310ee71)" $D/sheets-1121/cure-without-d15.patch
apply "surfaces-1121 cure (bb92ccef)" $D/surfaces-1121/cure.patch
apply "demo-site cure (16bac576)" $D/demo-site/cure.patch
apply "the dwell fold (12642144)" $D/dock-linger/cure.patch
