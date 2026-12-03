#!/usr/bin/env bash
# Stack checks on a scratch index (no tree touched): each order applied in sequence
# with git apply --cached on a temporary index seeded from a branch of the critic's tree.
set -uo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design
T=$D/slider-1112/trees
P=$D/slider-1112/patches
check() { # check <tree> <branch> <label> <patch>...
  local tree=$1 br=$2 label=$3; shift 3
  local idx; idx=$(mktemp -d "$D/slider-1112/record/critic-r1/idx.XXXX")/index
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "bad root"; return; }
  GIT_INDEX_FILE=$idx git -C "$tree" read-tree "$br"
  echo "== $label (on $br)"
  for p in "$@"; do
    if out=$(GIT_INDEX_FILE=$idx git -C "$tree" apply --cached "$p" 2>&1); then echo "  ok   $(basename "$p")"; else echo "  FAIL $(basename "$p"): $(echo "$out" | head -3 | tr '\n' ' ')"; fi
  done
  rm -rf "$(dirname "$idx")"
}
S20="$P/149-touch-intent.1120.patch $P/152-cross-axis-floor-and-chip.1120.patch $P/148-thumb-first-frame.1120.patch $P/150-held-fill-shape.1120.patch $P/219-no-carriers-disabled-press.1120.patch $P/M-15-touch-target.1120.patch"
S12="$P/149-touch-intent.1112.patch $P/152-cross-axis-floor-and-chip.1112.patch $P/148-thumb-first-frame.1112.patch $P/150-held-fill-shape.1112.patch $P/219-no-carriers-disabled-press.1112.patch"
check $T/crit-20 cure "11.2.0: slider then phone-register, sheet-rows" $D/phone-register/cure.patch $D/sheet-rows/cure.patch
check $T/crit-20 portsL "11.2.0: phone-register, sheet-rows, then the slider six" $D/phone-register/cure.patch $D/sheet-rows/cure.patch $S20
check $T/crit-20 ports "11.2.0 without 11.1.4's leave: the slider six over ports" $S20
check $T/crit-20 leave "11.2.0 with leave, no ports: the slider six" $S20
check $T/crit-20 base "11.2.0 bare rc.3: 148 alone" $P/148-thumb-first-frame.1120.patch
check $T/crit-12 cure "11.1.2: dock-rail/dock-hover over the slider five" $D/dock-rail/cure.patch
for f in $D/dock-rail/cure.patch $D/dock-hover/cure.patch $D/phone-register/cure.patch $D/sheet-rows/cure.patch; do echo "$(basename $(dirname $f)): $(head -5 $f | grep -i -o 'release/11\.[0-9.]*[^ ]*' | head -1)"; done
