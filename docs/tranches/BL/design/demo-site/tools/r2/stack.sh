#!/bin/bash
# stack.sh: this lane's cure.patch and its Button row against every live 11.2.1 lane's cure.patch,
# in a scratch index over trees/r2's base commit (no worktree is touched): all lanes then this one,
# this one then all lanes, and each pair in both orders.
set -u
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site/trees/r2
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
test -d "$B/.git" || exit 1
ROOT=$(git -C "$B" rev-list --max-parents=0 HEAD)
mkdir -p "$D/demo-site/cache/r2"
IDX=$D/demo-site/cache/r2/stack.index
ERR=$D/demo-site/cache/r2/stack.err
LANES=(reduced-1121 controls-1121 surfaces-1121 menus-1121 dock-linger sheets-1121 dock-1112)
path() { case "$1" in demo) echo "$D/demo-site/cure.patch";; button) echo "$D/demo-site/rows/O390i-button-mark-slot.patch";; *) echo "$D/$1/cure.patch";; esac; }
try() {
  rm -f "${IDX:?}"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree "$ROOT"
  for l in "$@"; do
    if GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$(path "$l")" 2>"$ERR"; then printf "%s ok; " "$l"; else printf "%s FAILS (%s); " "$l" "$(head -2 "$ERR" | tr '\n' ' ')"; fi
  done; echo
}
for l in "${LANES[@]}" demo button; do p=$(path "$l"); printf "%s %s %s\n" "$(shasum -a 256 "$p" | cut -c1-12)" "$(stat -f '%Sm' "$p")" "$l"; done
echo "all lanes, then demo:"; try "${LANES[@]}" demo
echo "demo, then all lanes:"; try demo "${LANES[@]}"
for l in "${LANES[@]}"; do echo "pair $l: $(try "$l" demo) | $(try demo "$l")"; done
echo "button row alone: $(try button)"
echo "controls then the button row: $(try controls-1121 button) | the button row then controls: $(try button controls-1121)"
rm -f "$IDX" "$ERR"
