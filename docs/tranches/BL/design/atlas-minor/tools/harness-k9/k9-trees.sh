#!/usr/bin/env bash
# k9-trees.sh <tree>... (critic, round 9): each tree a git archive of release/11.2.0 at $BASE
# without docs/, made its own git root, node_modules linked to the main checkout. Every git
# command names its tree with git -C and an absolute path after a check that its .git exists.
#   k9-base  the head with MB-08 (sheet-rows/cure.patch)
#   k9-cure  k9-base with the three rows from rows/, each a commit
#   k9-r8    k9-base with round 8's rows from tools/rows-r8 where they apply (the red tree)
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
    git -C "$d" -c user.name=k -c user.email=k@l commit -qm "base $BASE"
    ln -s "$NM" "$d/node_modules"
}
commit() {
    [ -d "$T/$1/.git" ]
    git -C "$T/$1" add -A -- . ':(exclude)node_modules'
    git -C "$T/$1" -c user.name=k -c user.email=k@l commit -qm "$2"
}
row() { [ -d "$T/$1/.git" ]; git -C "$T/$1" apply "$2"; commit "$1" "$(basename "$2")"; }
for name in "$@"; do
    case "$name" in
    k9-base) fresh k9-base; row k9-base "$MB08" ;;
    k9-cure)
        fresh k9-cure; row k9-cure "$MB08"
        for p in 4-M-5 5-M-4 7-M-11-dialog; do row k9-cure "$I/rows/$p.patch"; done ;;
    *) echo "unknown: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/$name" log --oneline | tr '\n' ';')"
done
