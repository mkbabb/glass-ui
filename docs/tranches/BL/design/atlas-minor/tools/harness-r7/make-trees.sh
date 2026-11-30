#!/usr/bin/env bash
# make-trees.sh <tree> [<tree>...] (round 7 build seat): makes this round's trees under trees/,
# each a git archive of release/11.1.2 at the round's base without docs/, made its own git root
# with node_modules linked to the main checkout, then the patches its name says:
#   r7-base   the head
#   r7-r6     round 6's final source (trees/r6-work at f3d89b8), for the zero-plate RED
#   r7-cure   the head with this round's rows (trees/r7-work) and the harness switch
#   r7-pbase  the head with the phone's cure.patch and dock-frames' cure-11.1.2.patch (src, tests)
#   r7-sbase  r7-pbase with the phone's slide.patch
# r7-phone and r7-slide (the rows over r7-pbase and r7-sbase) are cut by hand in this round, as
# ROOT.md says, from copies of r7-pbase and r7-sbase. It builds nothing; build-tree.sh does.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"
BL="$(cd "$ITEM/../.." && pwd)"
REL=/Users/mkbabb/Programming/.glass-release-1112
BASE=c61bad04b
NM=/Users/mkbabb/Programming/glass-ui/node_modules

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
    git -C "$T/$1" add -A -- . ':(exclude)node_modules'
    git -C "$T/$1" -c user.name=s -c user.email=s@l commit -qm "$2"
}

for name in "$@"; do
    case "$name" in
    r7-base) fresh r7-base ;;
    r7-r6)
        d="$T/r7-r6"
        [ ! -e "$d" ] || { echo "exists: $d" >&2; exit 2; }
        mkdir "$d"
        git -C "$T/r6-work" archive f3d89b8 | tar -x -C "$d"
        rm -f "$d/node_modules"
        git init -q "$d"
        [ -d "$d/.git" ]
        git -C "$d" add -A
        git -C "$d" -c user.name=s -c user.email=s@l commit -qm "round 6's final source (r6-work f3d89b8)"
        ln -s "$NM" "$d/node_modules"
        ;;
    r7-cure)
        d="$T/r7-cure"
        [ ! -e "$d" ] || { echo "exists: $d" >&2; exit 2; }
        mkdir "$d"
        git -C "$T/r7-work" archive HEAD | tar -x -C "$d"
        git init -q "$d"
        [ -d "$d/.git" ]
        git -C "$d" add -A
        git -C "$d" -c user.name=s -c user.email=s@l commit -qm "the head with round 7's rows (r7-work $(git -C "$T/r7-work" rev-parse --short HEAD))"
        git -C "$d" apply "$HERE/stop-widths.patch"
        commit r7-cure "harness switch: stopped widths under reduced motion (not in the rows)"
        ln -s "$NM" "$d/node_modules"
        ;;
    r7-pbase)
        fresh r7-pbase
        git -C "$T/r7-pbase" apply "$BL/audit/phone-scroll/cure.patch"
        commit r7-pbase "phone cure.patch ($(shasum -a 256 "$BL/audit/phone-scroll/cure.patch" | cut -c1-8))"
        git -C "$T/r7-pbase" apply --include='src/*' --include='tests/*' "$BL/design/dock-frames/cure-11.1.2.patch"
        commit r7-pbase "dock-frames cure-11.1.2.patch ($(shasum -a 256 "$BL/design/dock-frames/cure-11.1.2.patch" | cut -c1-8)), src and tests"
        ;;
    r7-sbase)
        d="$T/r7-sbase"
        [ ! -e "$d" ] || { echo "exists: $d" >&2; exit 2; }
        mkdir "$d"
        git -C "$T/r7-pbase" archive HEAD | tar -x -C "$d"
        rm -f "$d/node_modules"
        git init -q "$d"
        [ -d "$d/.git" ]
        git -C "$d" add -A
        git -C "$d" -c user.name=s -c user.email=s@l commit -qm "r7-pbase $(git -C "$T/r7-pbase" rev-parse --short HEAD)"
        git -C "$d" apply "$BL/audit/phone-scroll/slide.patch"
        commit r7-sbase "phone slide.patch ($(shasum -a 256 "$BL/audit/phone-scroll/slide.patch" | cut -c1-8))"
        ln -s "$NM" "$d/node_modules"
        ;;
    *) echo "unknown tree: $name" >&2; exit 2 ;;
    esac
    echo "made $name: $(git -C "$T/$name" log --oneline | tr '\n' ';')"
done
