#!/usr/bin/env bash
# make-trees.sh <tree>... (round 9): trees under trees/, each a git archive of release/11.2.0 at
# $BASE without docs/, made its own git root, node_modules linked to the main checkout. Every git
# command names its tree with git -C and an absolute path, after a check that the tree's .git exists.
# It builds nothing.
#   r9-head   the head
#   r9-base   the head with the sheet lane's MB-08 (sheet-rows/cure.patch), which lands first in rc.5
#   r9-work   r9-base; the rows are committed on it by hand (M-5, M-4, M-11-dialog), then cut
#   r9-cure   r9-base with the rows from rows/, in order (the first cut, before the room-sized row)
#   r9-cure-b the same from the rows as they stand (the cut with the room-sized row, Q-9)
#   r9-r8     r9-base with M-5 and M-4 as round 8 left M-4 (the lead stops when the hold lets go,
#             the round-8 critic's R8-1), with this round's tests: the red tree for M-4
#   r9-m5red  r9-base with M-5's tests alone: the red tree for M-5
#   r9-m5     r9-base with M-5; r9-m4 with M-5 and M-4 (the rows' stages)
#   r9-stack  r9-base with GM-12 (dock-rail, as it stands) and the rows: rc.5's order
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T="$I/trees"
REL=/Users/mkbabb/Programming/.glass-release-1120
BASE=${BASE:-b172fbfed}
NM=/Users/mkbabb/Programming/glass-ui/node_modules
MB08="$BL/design/sheet-rows/cure.patch"
[ -d "$T" ] && [ -e "$REL/.git" ]

fresh() {
    local d="$T/$1"
    [ ! -e "$d" ] || { echo "exists: $d" >&2; exit 2; }
    mkdir "$d"
    git -C "$REL" archive "$BASE" -- . ':(exclude)docs' | tar -x -C "$d"
    [ ! -e "$d/docs" ] || { echo "docs extracted in $d" >&2; exit 3; }
    git init -q "$d"
    [ -d "$d/.git" ]
    git -C "$d" add -A
    git -C "$d" -c user.name=c -c user.email=c@l commit -qm "base $BASE"
    ln -s "$NM" "$d/node_modules"
}
commit() {
    [ -d "$T/$1/.git" ]
    git -C "$T/$1" add -A -- . ':(exclude)node_modules'
    git -C "$T/$1" -c user.name=c -c user.email=c@l commit -qm "$2"
}
row() { [ -d "$T/$1/.git" ]; git -C "$T/$1" apply "$2"; commit "$1" "$(basename "$(dirname "$2")")/$(basename "$2")"; }

for name in "$@"; do
    case "$name" in
    r9-head) fresh r9-head ;;
    r9-base | r9-work)
        fresh "$name"
        row "$name" "$MB08"
        ;;
    r9-cure | r9-cure-b)
        fresh "$name"
        row "$name" "$MB08"
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row "$name" "$I/rows/$p.patch"; done
        ;;
    r9-r8)
        fresh r9-r8
        row r9-r8 "$MB08"
        for p in 4-M-5 5-M-4; do row r9-r8 "$I/rows/$p.patch"; done
        python3 -I "$(dirname "$0")/r8-lead.py" "$T/r9-r8"
        commit r9-r8 "round 8's lead: it stops when the hold lets go"
        ;;
    r9-stack)
        # rc.5's order as the release seat lands it: MB-08, the dock-rail lane's GM-12 as it
        # stands, then the rows. (The capsule slot's M-26 is round 3's cut and does not apply.)
        fresh r9-stack
        row r9-stack "$MB08"
        row r9-stack "$BL/design/dock-rail/rows/GM-12.patch"
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row r9-stack "$I/rows/$p.patch"; done
        ;;
    r9-m5 | r9-m4)
        # The rows' stages: MB-08 with M-5, then with M-4, for the type-check and the suites.
        fresh "$name"
        row "$name" "$MB08"
        row "$name" "$I/rows/4-M-5.patch"
        [ "$name" = r9-m4 ] && row "$name" "$I/rows/5-M-4.patch"
        ;;
    r9-m5red)
        # The head with MB-08 and M-5's tests alone: they should fail on the base's source.
        fresh r9-m5red
        row r9-m5red "$MB08"
        git -C "$T/r9-m5red" apply --include='tests/*' "$I/rows/4-M-5.patch"
        commit r9-m5red "M-5's tests alone"
        ;;
    *) echo "unknown: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/$name" log --oneline | tr '\n' ';')"
done
