#!/usr/bin/env bash
# r3/applycheck.sh: apply checks in a scratch index inside trees/base (no checkout), over the base
# (release/11.2.1 at fb4c2e290 without docs/): each row alone, the rows that need others, the rows in
# order, cure.patch, and the dock lane's cure.patch beside it in both orders.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
G=$L/trees/base
[ -d "$G/.git" ] || { echo "no tree $G"; exit 1; }
export GIT_INDEX_FILE=$G/.git/rings-check-index
BASE=3f4ec68
try() {
    git -C "$G" read-tree "$1"; shift
    for p in "$@"; do
        if ! out=$(git -C "$G" apply --cached "$p" 2>&1); then
            echo "FAIL at $(basename "$p"): $(echo "$out" | grep -m2 -E 'error' | tr '\n' ' ')"; return 0
        fi
    done
    echo "applies"
}
R=$L/rows
echo "# base $BASE ($(git -C "$G" log -1 --format=%s $BASE | cut -c1-60))"
echo "# each row alone over the base"
for r in "$R"/*.patch; do printf '%-62s %s\n' "$(basename "$r" | cut -c1-60)" "$(try $BASE "$r")"; done
echo "# 138 over 137: $(try $BASE $R/0001-* $R/0002-*)"
echo "# 140 over 137 and 138: $(try $BASE $R/0001-* $R/0002-* $R/0003-*)"
echo "# 145 over 144: $(try $BASE $R/0008-* $R/0010-*)"
echo "# 235 over 137, 138 and 139: $(try $BASE $R/0001-* $R/0002-* $R/0004-* $R/0011-*)"
echo "# 140 over 137 and 138, then 139 alone over the base and over them: $(try $BASE $R/0001-* $R/0002-* $R/0003-* $R/0004-*)"
echo "# 236 over 137, 138, 140, 139, 142, 144 and 235: $(try $BASE $R/0001-* $R/0002-* $R/0003-* $R/0004-* $R/0006-* $R/0008-* $R/0011-* $R/0012-*)"
echo "# the rows in order: $(try $BASE "$R"/*.patch)"
echo "# cure.patch: $(try $BASE "$L/cure.patch")"
P=$D/sci70-1121/cure.patch
echo "# sci70-1121 ($(shasum -a 256 "$P" | cut -c1-12)) alone: $(try $BASE "$P")"
echo "#   sci70 then rings: $(try $BASE "$P" "$L/cure.patch")"
echo "#   rings then sci70: $(try $BASE "$L/cure.patch" "$P")"
for P in $D/chip-flood-1121/cure.patch; do [ -f "$P" ] && { echo "# chip-flood ($(shasum -a 256 "$P" | cut -c1-12)) then rings: $(try $BASE "$P" "$L/cure.patch")"; echo "#   rings then chip-flood: $(try $BASE "$L/cure.patch" "$P")"; } || echo "# chip-flood-1121: no cure.patch yet"; done
