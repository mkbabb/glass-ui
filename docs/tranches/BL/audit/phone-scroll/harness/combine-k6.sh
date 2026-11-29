#!/usr/bin/env bash
# combine-k6.sh: the sixth round's critic. Applies cure.patch beside each lane's current
# patch (copied into logs/k6/ with their sha256), on fresh archives of release/11.1.1 and
# release/11.1.2, in each order, with no fuzz. No browser. Each archive is a new directory
# under trees/k6-comb/ (named by base, lane and order); the caller deletes trees/k6-comb.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/.." && pwd)"
REPO="$(cd "$REC/../../../../.." && pwd)"
CURE="$REC/cure.patch"
L="$HERE/logs/k6"
OUT="$REC/trees/k6-comb"
OUT="$OUT/r2"; mkdir -p "$OUT"
one() {
    local base="$1" lane="$2" order="$3"
    local d="$OUT/$base-${lane%.patch}-$order"
    mkdir "$d" || { echo "exists: $d"; return; }
    git -C "$REPO" archive "release/$base" -- . ":!docs" | tar -x -C "$d"
    local a b
    if [ "$order" = ab ]; then a="$CURE"; b="$L/$lane"; else a="$L/$lane"; b="$CURE"; fi
    echo "== $base, $( [ "$order" = ab ] && echo "cure then $lane" || echo "$lane then cure" )"
    ( cd "$d" && patch -p1 -F0 -N --no-backup-if-mismatch < "$a" > ../first.log 2>&1; echo "first rc=$?"; grep -i 'fail\|offset\|fuzz' ../first.log | sed 's/^/  /' )
    ( cd "$d" && patch -p1 -F0 -N --no-backup-if-mismatch < "$b" > ../second.log 2>&1; echo "second rc=$?"; grep -B1 -i 'fail' ../second.log | grep -v '^--' | sed 's/^/  /' )
    ( cd "$d" && find . -name '*.rej' | sort | sed 's/^/  rej /' )
}
for o in ab ba; do
    one 11.1.1 lane-dock-frames.patch "$o"
    one 11.1.2 lane-dock-frames.patch "$o"
    one 11.1.1 lane-repin-leave.patch "$o"
    one 11.1.2 lane-repin-leave-1112.patch "$o"
    one 11.1.1 lane-repin-ink.patch "$o"
done
# The two dock-frames orders give the same tree?
for base in 11.1.1 11.1.2; do
    if diff -rq "$OUT/$base-lane-dock-frames-ab" "$OUT/$base-lane-dock-frames-ba" > /dev/null; then
        echo "dock-frames on $base: both orders give the same tree"
    else
        echo "dock-frames on $base: the orders differ"; diff -rq "$OUT/$base-lane-dock-frames-ab" "$OUT/$base-lane-dock-frames-ba" | head
    fi
done
