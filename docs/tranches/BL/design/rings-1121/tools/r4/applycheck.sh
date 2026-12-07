#!/usr/bin/env bash
# r4/applycheck.sh: apply checks in a scratch index inside trees/base (no checkout), over the base
# (release/11.2.1 at fb4c2e290 without docs/, 3f4ec68; BASE=r4 is the head at 3198525fd, the same
# tree with the five dock commits that came after): each row alone and on the rows it needs (the
# smallest set, from tools/r4/stack.py), the rows in order, cure.patch, and the lanes beside it.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
G=$L/trees/base
[ -d "$G/.git" ] || { echo "no tree $G"; exit 1; }
export GIT_INDEX_FILE=$G/.git/rings-check-index
export BASE=${BASE:-3f4ec68}
try() {
    git -C "$G" read-tree "$BASE"
    for p in "$@"; do
        if ! out=$(git -C "$G" apply --cached "$p" 2>&1); then
            echo "FAIL at $(basename "$p" | cut -c1-40): $(echo "$out" | grep -m1 -E 'error' | tr '\n' ' ')"; return 0
        fi
    done
    echo "applies"
}
R=$L/rows
echo "# base $BASE ($(git -C "$G" log -1 --format=%s $BASE | cut -c1-70))"
echo "# each row's smallest stack (alone, or the earlier rows it needs)"
python3 "$L/tools/r4/stack.py" "$R"
echo "# 236 over 137, 138, 140, 139, 142 and 144, without 235: $(try $R/0001-* $R/0002-* $R/0003-* $R/0004-* $R/0006-* $R/0008-* $R/0012-*)"
echo "# 236 alone: $(try $R/0012-*)"
echo "# the rows in order: $(try "$R"/*.patch)"
echo "# cure.patch: $(try "$L/cure.patch")"
P=$D/sci70-1121/cure.patch
echo "# sci70-1121 ($(shasum -a 256 "$P" | cut -c1-12)) alone: $(try "$P")"
echo "#   sci70 then rings: $(try "$P" "$L/cure.patch")"
echo "#   rings then sci70: $(try "$L/cure.patch" "$P")"
C=$D/chip-flood-1121
P=$C/cure.patch
echo "# chip-flood cure.patch ($(shasum -a 256 "$P" | cut -c1-12), cut over the rings rows) alone: $(try "$P")"
echo "#   chip-flood then rings: $(try "$P" "$L/cure.patch")"
echo "#   rings then chip-flood: $(try "$L/cure.patch" "$P")"
echo "#   rings, chip-flood, then sci70: $(try "$L/cure.patch" "$P" "$D/sci70-1121/cure.patch")"
echo "#   rings, sci70, then chip-flood: $(try "$L/cure.patch" "$D/sci70-1121/cure.patch" "$P")"
