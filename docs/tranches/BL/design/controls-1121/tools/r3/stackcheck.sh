#!/usr/bin/env bash
# stackcheck.sh <cure.diff>: applies the lane's diff with each sibling cure.patch over the base, in both orders,
# into a scratch index (no file in any tree changes). Prints one line per pair.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/controls-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/cure
[ -d "$T/.git" ] || { echo "no tree"; exit 2; }
CURE=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
IDX=$(mktemp "${TMPDIR:-/private/tmp}/idx.XXXXXX")
try() { # try <name> <patch...>
  local name=$1; shift
  rm -f "$IDX"; GIT_INDEX_FILE=$IDX git -C "$T" read-tree 7c73b78
  for p in "$@"; do GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$p" 2>/dev/null || { echo "$name: FAILS at $(basename $(dirname $p))/$(basename $p)"; return; }; done
  echo "$name: applies"
}
for sib in menus-1121 reduced-1121 sheets-1121 dock-linger surfaces-1121 demo-site rings-1121; do
  P=$D/$sib/cure.patch; [ -f "$P" ] || { echo "$sib: no cure.patch"; continue; }
  try "$sib then controls" "$P" "$CURE"
  try "controls then $sib" "$CURE" "$P"
done
try "fold, dock-1112, controls" "$D/dock-linger/cure.patch" "$D/dock-1112/cure.patch" "$CURE"
try "fold, controls, dock-1112" "$D/dock-linger/cure.patch" "$CURE" "$D/dock-1112/cure.patch"
try "reduced, menus, sheets, controls" "$D/reduced-1121/cure.patch" "$D/menus-1121/cure.patch" "$D/sheets-1121/cure.patch" "$CURE"
rm -f "$IDX"
