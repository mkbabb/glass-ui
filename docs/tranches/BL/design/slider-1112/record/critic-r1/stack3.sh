#!/usr/bin/env bash
set -uo pipefail
GU=/Users/mkbabb/Programming/glass-ui
D=$GU/docs/tranches/BL/design
T=$D/slider-1112/trees
P=$D/slider-1112/patches
tree=$T/crit-20
[ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || exit 1
tmp=$(mktemp -d "$D/slider-1112/record/critic-r1/idx.XXXX")
idx=$tmp/index
GIT_INDEX_FILE=$idx git -C "$tree" read-tree cure
echo "== sheet-rows cure.patch over the slider six, -3:"
GIT_INDEX_FILE=$idx git -C "$tree" apply --cached -3 "$D/sheet-rows/cure.patch" 2>&1 | tail -4
GIT_INDEX_FILE=$idx git -C "$tree" ls-files -u | head
echo "== the 149 hunk in use.ts, line view of the conflict region on sheet-rows' side:"
GIT_INDEX_FILE=$idx git -C "$tree" read-tree portsL
GIT_INDEX_FILE=$idx git -C "$tree" apply --cached "$D/phone-register/cure.patch" "$D/sheet-rows/cure.patch"
GIT_INDEX_FILE=$idx git -C "$tree" show :src/components/sheet/detents/use.ts | grep -n "Controls own their gestures" -A4
echo "== 149 with -3 over phone-register and sheet-rows:"
GIT_INDEX_FILE=$idx git -C "$tree" apply --cached -3 "$P/149-touch-intent.1120.patch" 2>&1 | tail -3
GIT_INDEX_FILE=$idx git -C "$tree" ls-files -u | head
rm -rf "$tmp"
