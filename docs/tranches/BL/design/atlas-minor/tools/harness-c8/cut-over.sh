#!/usr/bin/env bash
# cut-over.sh <r8-phone|r8-repin> (round 8 build seat): the rows over another lane's patch.
#   r8-phone  r8-pbase (the phone's cure and dock-frames') with M-6, M-3, M-1, M-5 as they are,
#             M-4 as round 7's over-phone cut plus this round's change to M-4 (r8-work's M-4
#             against round 7's, 69a1d3d), then M-2. No stand-in: dock-frames brings frameStep.
#   r8-repin  r8-rbase (repin-leave's release patch) with the stand-in, M-6, M-3, M-1, M-5 merged
#             three ways over repin-leave's detent hunk, M-4 and M-2 as they are.
# Each row is a commit whose subject names its cut, which assemble.sh reads.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; R="$ITEM/rows"; R7="$ITEM/tools/rows-r7"
NM=/Users/mkbabb/Programming/glass-ui/node_modules
W="$T/r8-work"
[ -d "$W/.git" ]
commit() { git -C "$1" add -A -- . ':(exclude)node_modules' && git -C "$1" -c user.name=s -c user.email=s@l commit -qm "$2"; }
copy() {
    local from="$T/$1" d="$T/$2"
    [ -d "$from/.git" ] && [ ! -e "$d" ]
    mkdir "$d"
    git -C "$from" archive HEAD | tar -x -C "$d"
    rm -f "$d/node_modules"
    git init -q "$d"
    [ -d "$d/.git" ]
    git -C "$d" add -A
    git -C "$d" -c user.name=s -c user.email=s@l commit -qm "$1 $(git -C "$from" rev-parse --short HEAD)"
    ln -s "$NM" "$d/node_modules"
}
m4=$(git -C "$W" log --format=%H --grep='^M-4$' -n 1)
delta() { git -C "$W" diff 69a1d3d "$m4" -- src tests; }

case "$1" in
r8-phone)
    copy r8-pbase r8-phone
    D="$T/r8-phone"
    for p in 1-M-6 2-M-3 3-M-1 4-M-5; do git -C "$D" apply "$R/$p.patch"; commit "$D" "$p"; done
    git -C "$D" apply "$R7/5-M-4.over-phone.patch"
    delta | git -C "$D" apply
    commit "$D" "5-M-4.over-phone"
    git -C "$D" apply "$R/6-M-2.patch"; commit "$D" "6-M-2"
    ;;
r8-repin)
    copy r8-rbase r8-repin
    D="$T/r8-repin"
    for p in 0-stand-in 1-M-6 2-M-3 3-M-1; do git -C "$D" apply "$R/$p.patch"; commit "$D" "$p"; done
    # The merge needs the head's detent engine, the blob M-5 was cut against.
    git -C "$D" hash-object -w "$T/r8-base/src/components/sheet/detents/use.ts" > /dev/null
    git -C "$D" apply --3way "$R/4-M-5.patch"
    git -C "$D" diff --cached --quiet && { echo "M-5 merged to nothing" >&2; exit 2; }
    ! git -C "$D" diff --name-only --diff-filter=U | grep -q . || { echo "M-5 conflicts" >&2; exit 2; }
    commit "$D" "4-M-5.over-repin"
    for p in 5-M-4 6-M-2; do git -C "$D" apply "$R/$p.patch"; commit "$D" "$p"; done
    ;;
*) echo "usage: $0 r8-phone|r8-repin" >&2; exit 2 ;;
esac
echo "made $1: $(git -C "$T/$1" log --oneline | tr '\n' ';')"
