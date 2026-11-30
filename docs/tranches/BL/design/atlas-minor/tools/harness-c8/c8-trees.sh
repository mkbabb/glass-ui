#!/usr/bin/env bash
# c8-trees.sh <tree>... (round 8 critic): this seat's trees under trees/, each a git archive of
# release/11.1.2 at 980ecba68 without docs/, made its own git root, node_modules linked to the main
# checkout, then the patches its name says. Every git command names its tree with git -C and an
# absolute path, after a check that the tree's .git exists. It builds nothing.
#   c8-base   the head
#   c8-cure   the head with the rows in order, stand-in first (checked against cure.patch)
#   c8-r7     the head with round 7's cure (tools/cure-r7.patch)
#   c8-pbase  the head with the phone's cure.patch as it stands now and dock-frames' (src, tests)
#   c8-phone  c8-pbase with the rows, M-4 as its over-phone cut, no stand-in
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T="$I/trees"; R="$I/rows"
REL=/Users/mkbabb/Programming/.glass-release-1112
BASE=980ecba68
NM=/Users/mkbabb/Programming/glass-ui/node_modules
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
row() { [ -d "$T/$1/.git" ]; git -C "$T/$1" apply "$2"; commit "$1" "$(basename "$2")"; }

for name in "$@"; do
    case "$name" in
    c8-base) fresh c8-base ;;
    c8-cure)
        fresh c8-cure
        for p in 0-stand-in 1-M-6 2-M-3 3-M-1 4-M-5 5-M-4 6-M-2; do row c8-cure "$R/$p.patch"; done
        ;;
    c8-r7) fresh c8-r7; row c8-r7 "$I/tools/cure-r7.patch" ;;
    c8-pbase)
        fresh c8-pbase
        row c8-pbase "$BL/audit/phone-scroll/cure.patch"
        [ -d "$T/c8-pbase/.git" ]
        git -C "$T/c8-pbase" apply --include='src/*' --include='tests/*' "$BL/design/dock-frames/cure-11.1.2.patch"
        commit c8-pbase "dock-frames src tests"
        ;;
    c8-phone)
        fresh c8-phone
        row c8-phone "$BL/audit/phone-scroll/cure.patch"
        git -C "$T/c8-phone" apply --include='src/*' --include='tests/*' "$BL/design/dock-frames/cure-11.1.2.patch"
        commit c8-phone "dock-frames src tests"
        for p in 1-M-6 2-M-3 3-M-1 4-M-5 5-M-4.over-phone 6-M-2; do row c8-phone "$R/$p.patch"; done
        ;;
    *) echo "unknown: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/$name" log --oneline | tr '\n' ';')"
done
