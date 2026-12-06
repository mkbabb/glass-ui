#!/usr/bin/env bash
# stack.sh (round 4, over crit3-base): this lane's cure.patch with the other patches that will land near it, each pair in both orders,
# with git apply --cached in a scratch index over the base tree's root commit (no work tree is written).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
B=$L/trees/crit3-base
[ -d "$B/.git" ] || exit 1
IDX=$(mktemp "$L/trees/.idx.XXXX")
check() {
  rm -f "$IDX"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree HEAD
  local ok=1; for p in "$@"; do GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$p" 2>/dev/null || { ok=0; echo "  fails at $(basename "$(dirname "$p")")/$(basename "$p")"; break; }; done
  [ $ok = 1 ] && echo "  applies"
}
OTHERS=$(ls $D/dock-linger/cure.patch $D/menus-1121/cure.patch $D/menus-1121/rows/*.patch $D/rings-1121/cure.patch $D/controls-1121/cure.patch $D/surfaces-1121/cure.patch $D/sheets-1121/cure.patch $D/sheets-1121/cure-without-d15.patch $D/sheets-1121/rows/*.patch 2>/dev/null)
for o in $OTHERS; do
  echo "$(basename "$(dirname "$o")")/$(basename "$o") $(shasum -a 256 "$o" | cut -c1-8): shared files: $(comm -12 <(grep '^diff --git' "$o" | sed 's#.* b/##' | sort) <(grep '^diff --git' "$L/cure.patch" | sed 's#.* b/##' | sort) | tr '\n' ' ')"
  echo " it, then this lane's:"; check "$o" "$L/cure.patch"
  echo " this lane's, then it:"; check "$L/cure.patch" "$o"
done
rm -f "$IDX"
