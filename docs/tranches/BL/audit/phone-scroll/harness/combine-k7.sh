#!/usr/bin/env bash
# combine-k7.sh <patch> <tag>: round 7. Applies <patch> beside each lane's current patch
# (copied into logs/k7/lanes/ with their sha256), on fresh archives of release/11.1.1
# (82d8691c8) and release/11.1.2 (c61bad04b) that hold only src/, tests/, scripts/ and
# the one tests-visual file dock-frames' patch touches, in each order, with no fuzz. No
# browser. Each archive is a directory under trees/k7-comb/<tag>/; the caller deletes it.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/.." && pwd)"
REPO="$(cd "$REC/../../../../.." && pwd)"
CURE="$(cd "$(dirname "$1")" && pwd)/$(basename "$1")"
TAG="$2"
L="$HERE/logs/k7/lanes"
OUT="$REC/trees/k7-comb/$TAG"; mkdir -p "$OUT"
sha() { case "$1" in 11.1.1) echo 82d8691c8;; 11.1.2) echo c61bad04b;; esac; }
arch() { git -C "$REPO" archive "$(sha "$1")" -- src tests scripts tests-visual/release-11-0-2.spec.ts | tar -x -C "$2"; }
one() {
    local base="$1" lane="$2" order="$3"
    local d="$OUT/$base-${lane%.patch}-$order"
    mkdir "$d" || { echo "exists: $d"; return; }
    arch "$base" "$d"
    local a b
    if [ "$order" = ab ]; then a="$CURE"; b="$L/$lane"; else a="$L/$lane"; b="$CURE"; fi
    echo "== $base, $( [ "$order" = ab ] && echo "$(basename "$CURE") then $lane" || echo "$lane then $(basename "$CURE")" )"
    ( cd "$d" && patch -p1 -F0 -N -V none < "$a" > ../first-$base-$lane-$order.log 2>&1; echo "first rc=$?"; grep -i 'fail\|offset\|fuzz' ../first-$base-$lane-$order.log | sed 's/^/  /' )
    ( cd "$d" && patch -p1 -F0 -N -V none < "$b" > ../second-$base-$lane-$order.log 2>&1; echo "second rc=$?"; grep -i 'fail\|offset\|fuzz' ../second-$base-$lane-$order.log | sed 's/^/  /' )
    ( cd "$d" && find . -name '*.rej' | sort | sed 's/^/  rej /'; find . -name '*.orig' -delete )
}
for o in ab ba; do
    one 11.1.1 dock-frames.patch "$o"
    one 11.1.2 dock-frames.patch "$o"
    one 11.1.1 repin-ink.patch "$o"
    one 11.1.1 repin-leave.patch "$o"
    one 11.1.2 repin-leave-1112.patch "$o"
done
for pair in "11.1.1 dock-frames" "11.1.2 dock-frames" "11.1.1 repin-ink"; do
    set -- $pair
    if diff -rq "$OUT/$1-$2-ab" "$OUT/$1-$2-ba" > /dev/null; then
        echo "$2 on $1: both orders give the same tree"
    else
        echo "$2 on $1: the orders differ"; diff -rq "$OUT/$1-$2-ab" "$OUT/$1-$2-ba" | head
    fi
done
