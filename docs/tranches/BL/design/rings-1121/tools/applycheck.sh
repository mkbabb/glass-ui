#!/usr/bin/env bash
# applycheck.sh: apply checks in a scratch index inside trees/base (no checkout).
# Each row alone over the base and over the stack; the whole cure with each lane beside,
# in both orders.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
G=$L/trees/base
[ -d "$G/.git" ] || { echo "no tree $G"; exit 1; }
export GIT_INDEX_FILE=$G/.git/rings-check-index
BASE=845ea83 STACK=41446c7
try() { # try <start> <patch>...: read the start, apply each in turn, print the first that fails
    git -C "$G" read-tree "$1"; shift
    for p in "$@"; do
        if ! out=$(git -C "$G" apply --cached "$p" 2>&1); then
            echo "FAIL at $(basename "$p"): $(echo "$out" | grep -m2 -E 'error' | tr '\n' ' ')"; return 0
        fi
    done
    echo "applies"
}
echo "# each row alone"
for r in "$L"/rows/*.patch; do
    printf '%-66s base: %s | stack: %s\n' "$(basename "$r" | cut -c1-64)" "$(try $BASE "$r")" "$(try $STACK "$r")"
done
R=$L/rows
echo "# 138 over 137: $(try $STACK $R/0001-* $R/0002-*)"
echo "# 140 over 137 and 138: $(try $STACK $R/0001-* $R/0002-* $R/0003-*)"
echo "# 235 over 139: $(try $STACK $R/0004-* $R/0011-*)"
echo "# 236 over 139, 144 and 235: $(try $STACK $R/0004-* $R/0008-* $R/0011-* $R/0012-*)"
echo "# the rows in order over the stack: $(try $STACK "$L"/rows/*.patch)"
echo "# cure.patch over the stack: $(try $STACK "$L/cure.patch")"
echo "# cure.patch over the base: $(try $BASE "$L/cure.patch")"
for n in controls-1121 surfaces-1121 demo-site dock-1112; do
    P=$D/$n/cure.patch
    echo "# $n ($(shasum -a 256 "$P" | cut -c1-12)) alone over the stack: $(try $STACK "$P")"
    echo "#   $n then rings: $(try $STACK "$P" "$L/cure.patch")"
    echo "#   rings then $n: $(try $STACK "$L/cure.patch" "$P")"
done
rm -f "$GIT_INDEX_FILE"
