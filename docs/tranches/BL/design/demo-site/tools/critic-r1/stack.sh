#!/bin/bash
# stack.sh: this lane's cure.patch against every live 11.2.1 lane's cure.patch, in a scratch
# index over the critic's base tree (the worktree is not touched): all lanes then this one,
# this one then all lanes, and each pair in both orders.
set -u
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/demo-site/trees/critic-r1/base
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
test -d "$B" || exit 1
IDX=$D/demo-site/cache/critic-r1/stack.index
ERR=$D/demo-site/cache/critic-r1/stack.err
LANES=(reduced-1121 controls-1121 surfaces-1121 menus-1121 dock-linger sheets-1121 dock-1112)
try() {
  rm -f "${IDX:?}"; GIT_INDEX_FILE=$IDX git -C "$B" read-tree HEAD
  for l in "$@"; do
    p=$D/$l/cure.patch; [ "$l" = demo ] && p=$D/demo-site/cure.patch
    if GIT_INDEX_FILE=$IDX git -C "$B" apply --cached "$p" 2>"$ERR"; then printf "%s ok; " "$l"; else printf "%s FAILS (%s); " "$l" "$(head -2 "$ERR" | tr '\n' ' ')"; fi
  done; echo
}
for l in "${LANES[@]}" demo-site; do printf "%s %s\n" "$(shasum -a 256 "$D/$l/cure.patch" | cut -c1-12)" "$(stat -f '%Sm' "$D/$l/cure.patch") $l"; done
echo "all lanes, then demo:"; try "${LANES[@]}" demo
echo "demo, then all lanes:"; try demo "${LANES[@]}"
for l in "${LANES[@]}"; do echo "pair $l: $(try "$l" demo) | $(try demo "$l")"; done
