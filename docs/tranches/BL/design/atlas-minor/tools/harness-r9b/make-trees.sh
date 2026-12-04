#!/usr/bin/env bash
# make-trees.sh <tree>... (round 9, build round 2): trees under trees/, each a git archive of
# release/11.2.0 at $BASE without docs/, made its own git root, node_modules linked to the main
# checkout. Every git command names its tree with git -C and an absolute path, after a check that
# the tree's .git exists. It builds nothing.
#   r9b-work   MB-08, then round 1's M-5 and M-4 as commits; this round amends M-4 by hand and
#              commits M-11-dialog on it, then cut-rows.sh cuts rows/ from it
#   r9b-cure   MB-08 and the rows from rows/ as they stand, each a commit (the browser's tree)
#   r9b-red    MB-08 and round 1's rows (tools/rows-r9a/), with this round's M-4 tests: the red tree
#   r9b-m4     MB-08, M-5 and M-4 from rows/ (the landing stage before M-11-dialog)
#   r9b-stack  MB-08, the dock-rail lane's GM-12 as it stands, then the rows: rc.5's order
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T="$I/trees"
REL=/Users/mkbabb/Programming/.glass-release-1120
BASE=${BASE:-b172fbfed}
NM=/Users/mkbabb/Programming/glass-ui/node_modules
MB08="$BL/design/sheet-rows/cure.patch"
R1="$I/tools/rows-r9a"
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
row() { [ -d "$T/$1/.git" ]; git -C "$T/$1" apply "$2"; commit "$1" "$3"; }

for name in "$@"; do
    case "$name" in
    r9b-work)
        fresh r9b-work
        row r9b-work "$MB08" sheet-rows/cure.patch
        row r9b-work "$R1/4-M-5.patch" M-5
        row r9b-work "$R1/5-M-4.patch" M-4
        ;;
    r9b-cure)
        fresh r9b-cure
        row r9b-cure "$MB08" sheet-rows/cure.patch
        row r9b-cure "$I/rows/4-M-5.patch" M-5
        row r9b-cure "$I/rows/5-M-4.patch" M-4
        row r9b-cure "$I/rows/7-M-11-dialog.patch" M-11-dialog
        ;;
    r9b-m4)
        fresh r9b-m4
        row r9b-m4 "$MB08" sheet-rows/cure.patch
        row r9b-m4 "$I/rows/4-M-5.patch" M-5
        row r9b-m4 "$I/rows/5-M-4.patch" M-4
        ;;
    r9b-red)
        # Round 1's source with this round's M-4 tests: the tests the cure adds should fail here.
        fresh r9b-red
        row r9b-red "$MB08" sheet-rows/cure.patch
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row r9b-red "$R1/$p.patch" "$p (round 1)"; done
        git -C "$T/r9b-red" apply "$I/tools/harness-r9b/m4-tests-delta.patch"
        commit r9b-red "this round's M-4 tests"
        ;;
    r9b-stack)
        fresh r9b-stack
        row r9b-stack "$MB08" sheet-rows/cure.patch
        row r9b-stack "$BL/design/dock-rail/rows/GM-12.patch" GM-12
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row r9b-stack "$I/rows/$p.patch" "$p"; done
        ;;
    *) echo "unknown: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/$name" log --oneline | tr '\n' ';')"
done
