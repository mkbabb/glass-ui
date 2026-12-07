#!/usr/bin/env bash
# applycheck.sh: the round 4 critic's apply checks in a scratch index inside trees/crit3 (no checkout),
# over base4 (release/11.2.1 at 3198525fd without docs/). Each row on the stack LANDING names, and on
# that stack less each named row in turn (each named row must be needed); the rows in order; cure.patch;
# the Chip flood and the slider's item 70 in the landing's order and the orders it rules out.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/crit3
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
export GIT_INDEX_FILE=$T/.git/crit4-check-index
BASE=base4
try() {
    git -C "$T" read-tree "$BASE"
    for p in "$@"; do
        git -C "$T" apply --cached "$p" >/dev/null 2>&1 || { echo "FAIL at $(basename "$p" | cut -c1-12)"; return 0; }
    done
    echo "applies"
}
R=$L/rows
row() { ls "$R"/*.patch | grep -E "^$R/00[0-9]{2}-$1-"; }
# row: the stack LANDING names
stack() { case $1 in 138) echo 137;; 140) echo "137 138";; 145) echo 144;; 235) echo "137 138 139";; 236) echo "137 138 140 139 142 144";; *) echo "";; esac; }
for r in 137 138 140 139 141 142 143 144 147 145 235 236; do
    set -- ; for s in $(stack $r); do set -- "$@" "$(row $s)"; done
    line="$r on [$(stack $r)]: $(try "$@" "$(row $r)")"
    for drop in $(stack $r); do
        set -- ; for s in $(stack $r); do [ "$s" = "$drop" ] || set -- "$@" "$(row $s)"; done
        line="$line; less $drop: $(try "$@" "$(row $r)")"
    done
    echo "$line"
done
echo "rows in order: $(try "$R"/*.patch)"
echo "cure.patch: $(try "$L/cure.patch")"
F=$D/chip-flood-1121/cure.patch; S=$D/sci70-1121/cure.patch
echo "chip-flood $(shasum -a 256 "$F" | cut -c1-12) alone: $(try "$F")"
echo "chip-flood then rings: $(try "$F" "$L/cure.patch")"
echo "rings then chip-flood: $(try "$L/cure.patch" "$F")"
echo "sci70 $(shasum -a 256 "$S" | cut -c1-12) alone: $(try "$S")"
echo "sci70 then rings: $(try "$S" "$L/cure.patch")"
echo "rings then sci70: $(try "$L/cure.patch" "$S")"
echo "rings, chip-flood, sci70: $(try "$L/cure.patch" "$F" "$S")"
echo "rings, sci70, chip-flood: $(try "$L/cure.patch" "$S" "$F")"
echo "rows 0001-0010 (no 235), then chip-flood: $(try $(ls "$R"/*.patch | head -10) "$F")"
rm -f "$GIT_INDEX_FILE"
