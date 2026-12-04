#!/usr/bin/env bash
# c9b-trees.sh <tree>... (critic, round 9, its second round): each tree a git archive of
# release/11.2.0 at $BASE without docs/, made its own git root, node_modules linked to the main
# checkout. Every git command names its tree with git -C and an absolute path after a check that
# its .git exists. It builds nothing.
#   c9b-base   the head with MB-08 (sheet-rows/cure.patch)
#   c9b-cure   c9b-base with the three rows from rows/, each a commit
#   c9b-r9a    c9b-base with the first build round's rows (tools/rows-r9a/), each a commit
#   c9b-stack  MB-08, GM-12 as it stands, then the rows (rc.5's order)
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
row() { [ -d "$T/$1/.git" ]; git -C "$T/$1" apply "$2"; commit "$1" "$3"; }
for name in "$@"; do
    case "$name" in
    c9b-base) fresh c9b-base; row c9b-base "$MB08" MB-08 ;;
    c9b-cure)
        fresh c9b-cure; row c9b-cure "$MB08" MB-08
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row c9b-cure "$I/rows/$p.patch" "$p"; done ;;
    c9b-r9a)
        fresh c9b-r9a; row c9b-r9a "$MB08" MB-08
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row c9b-r9a "$I/tools/rows-r9a/$p.patch" "$p r9a"; done ;;
    c9b-stack)
        fresh c9b-stack; row c9b-stack "$MB08" MB-08
        row c9b-stack "$BL/design/dock-rail/rows/GM-12.patch" GM-12
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row c9b-stack "$I/rows/$p.patch" "$p"; done ;;
    *) echo "unknown: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/$name" log --oneline | tr '\n' ';')"
done
