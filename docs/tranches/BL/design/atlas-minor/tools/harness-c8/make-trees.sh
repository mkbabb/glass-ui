#!/usr/bin/env bash
# make-trees.sh <tree> [<tree>...] (round 8 build seat): makes this round's trees under trees/,
# each a git archive of release/11.1.2 at the round's base without docs/, made its own git root
# with node_modules linked to the main checkout, then the patches its name says:
#   r8-work   the rows as commits: the stand-in, M-6, M-3, M-1, M-5, then M-4 (round 7's, which
#             this round amends in the tree) and M-2. Made by hand-stages: `r8-work` stops after
#             M-4's round-7 commit; `r8-work-m2` applies M-2 on top once M-4 is amended.
#   r8-base   the head
#   r8-r7     the head with round 7's cure.patch (tools/cure-r7.patch)
#   r8-cure   the head with this round's rows (r8-work's head)
#   r8-pbase  the head with the phone's cure.patch and dock-frames' cure-11.1.2.patch (src, tests)
#   r8-rbase  the head with repin-leave's cure-release-11.1.2.patch
# r8-phone and r8-repin (the rows over r8-pbase and r8-rbase) are cut by cut-over.sh. It builds
# nothing; build-tree.sh does. Every git command names its tree with git -C and an absolute path.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"
BL="$(cd "$ITEM/../.." && pwd)"
REL=/Users/mkbabb/Programming/.glass-release-1112
BASE=980ecba68
NM=/Users/mkbabb/Programming/glass-ui/node_modules
[ -d "$T" ] && [ -d "$REL/.git" -o -f "$REL/.git" ]

fresh() {
    local d="$T/$1"
    [ ! -e "$d" ] || { echo "exists: $d" >&2; exit 2; }
    mkdir "$d"
    git -C "$REL" archive "$BASE" -- . ':(exclude)docs' | tar -x -C "$d"
    git init -q "$d"
    [ -d "$d/.git" ]
    git -C "$d" add -A
    git -C "$d" -c user.name=s -c user.email=s@l commit -qm "base: $BASE (release/11.1.2), without docs"
    ln -s "$NM" "$d/node_modules"
}
commit() {
    [ -d "$T/$1/.git" ]
    git -C "$T/$1" add -A -- . ':(exclude)node_modules'
    git -C "$T/$1" -c user.name=s -c user.email=s@l commit -qm "$2"
}
row() { # row <tree> <patch> <subject>
    git -C "$T/$1" apply "$2"
    commit "$1" "$3"
}
copy() { # copy <from-tree> <to-tree> <subject>: a new git root from another tree's head
    local d="$T/$2"
    [ ! -e "$d" ] || { echo "exists: $d" >&2; exit 2; }
    [ -d "$T/$1/.git" ]
    mkdir "$d"
    git -C "$T/$1" archive HEAD | tar -x -C "$d"
    rm -f "$d/node_modules"
    git init -q "$d"
    [ -d "$d/.git" ]
    git -C "$d" add -A
    git -C "$d" -c user.name=s -c user.email=s@l commit -qm "$3"
    ln -s "$NM" "$d/node_modules"
}

R="$ITEM/rows"
for name in "$@"; do
    case "$name" in
    r8-work)
        fresh r8-work
        row r8-work "$R/0-stand-in.patch" "stand-in: dock-frames' frame step (not this lane's)"
        row r8-work "$R/1-M-6.patch" M-6
        row r8-work "$R/2-M-3.patch" M-3
        row r8-work "$R/3-M-1.patch" M-1
        row r8-work "$R/4-M-5.patch" M-5
        row r8-work "$R/5-M-4.patch" M-4
        ;;
    r8-work-m2)
        [ -d "$T/r8-work/.git" ]
        row r8-work "$HERE/../rows-r7/6-M-2.patch" M-2
        ;;
    r8-base) fresh r8-base ;;
    r8-r7)
        fresh r8-r7
        git -C "$T/r8-r7" apply "$HERE/../cure-r7.patch"
        commit r8-r7 "round 7's cure.patch ($(shasum -a 256 "$HERE/../cure-r7.patch" | cut -c1-8))"
        ;;
    r8-cure) copy r8-work r8-cure "the head with round 8's rows (r8-work $(git -C "$T/r8-work" rev-parse --short HEAD))" ;;
    r8-pbase)
        fresh r8-pbase
        row r8-pbase "$BL/audit/phone-scroll/cure.patch" "phone cure.patch ($(shasum -a 256 "$BL/audit/phone-scroll/cure.patch" | cut -c1-8))"
        git -C "$T/r8-pbase" apply --include='src/*' --include='tests/*' "$BL/design/dock-frames/cure-11.1.2.patch"
        commit r8-pbase "dock-frames cure-11.1.2.patch ($(shasum -a 256 "$BL/design/dock-frames/cure-11.1.2.patch" | cut -c1-8)), src and tests"
        ;;
    r8-rbase)
        fresh r8-rbase
        row r8-rbase "$BL/design/repin-leave/cure-release-11.1.2.patch" "repin-leave cure-release-11.1.2.patch ($(shasum -a 256 "$BL/design/repin-leave/cure-release-11.1.2.patch" | cut -c1-8))"
        ;;
    *) echo "unknown tree: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/${name%-m2}" log --oneline | tr '\n' ';')"
done
