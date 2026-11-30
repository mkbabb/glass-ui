#!/usr/bin/env bash
# combine-q7.sh: the seventh round's critic's application checks (no browser). Fresh `git
# archive`s holding only src/, tests/, scripts/ and the one tests-visual/ file dock-frames'
# patch touches, each patched with `patch -p1 -F0 -N` (no fuzz). Logs to logs/q7/combine.log.
# Trees go under trees/q7-comb/ and are removed by the caller once read.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/.." && pwd)"
GLASS=/Users/mkbabb/Programming/glass-ui
DESIGN="$GLASS/docs/tranches/BL/design"
OUT="$REC/trees/q7-comb"
LOG="$HERE/logs/q7/combine.log"
mkdir -p "$OUT" "$HERE/logs/q7/lanes"
: > "$LOG"
CURE="$REC/cure.patch"
cp "$DESIGN/dock-frames/cure-11.1.2.patch" "$HERE/logs/q7/lanes/dock-frames.patch"
cp "$DESIGN/repin-ink/cure.patch" "$HERE/logs/q7/lanes/repin-ink.patch"
cp "$DESIGN/repin-leave/cure.patch" "$HERE/logs/q7/lanes/repin-leave.patch"
cp "$DESIGN/repin-leave/cure-release-11.1.2.patch" "$HERE/logs/q7/lanes/repin-leave-1112.patch"
(cd "$HERE/logs/q7/lanes" && shasum -a 256 ./*.patch; date "+copied %F %T") > "$HERE/logs/q7/lane-patches.sha"
cp "$CURE" "$HERE/logs/q7/lanes/cure.patch"

fresh() { # fresh <name> <rev>
    local d="$OUT/$1"
    rm -rf "$d"; mkdir -p "$d"
    git -C "$GLASS" archive "$2" src tests scripts tests-visual/release-11-0-2.spec.ts | tar -x -C "$d"
    echo "$d"
}
apply() { # apply <dir> <patch> <label>
    local d="$1" p="$2" l="$3" out rc
    out="$(cd "$d" && patch -p1 -F0 -N -V none < "$p" 2>&1)"; rc=$?
    echo "  $l: rc=$rc" >> "$LOG"
    echo "$out" | grep -E -i 'offset|fuzz|FAILED|reject|ignored|malformed' | sed 's/^/    /' >> "$LOG"
    find "$d" -name '*.rej' | sed "s|$OUT/||; s/^/    rej: /" >> "$LOG"
    return $rc
}
sumtree() { (cd "$1" && find src tests scripts tests-visual -type f ! -name '*.orig' ! -name '*.rej' -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256 | cut -c1-16); }

for base in "1111:82d8691c8" "1112:980ecba68" "c61b:c61bad04b"; do
    tag="${base%%:*}"; rev="${base##*:}"
    echo "== base $tag ($rev)" >> "$LOG"
    d="$(fresh "$tag-cure" "$rev")"; apply "$d" "$CURE" "cure.patch alone"
    echo "    tree $(sumtree "$d")" >> "$LOG"
    lanes="dock-frames repin-ink repin-leave"
    [ "$tag" != 1111 ] && lanes="dock-frames repin-ink repin-leave-1112"
    for lane in $lanes; do
        lp="$HERE/logs/q7/lanes/$lane.patch"
        a="$(fresh "$tag-$lane-ab" "$rev")"
        apply "$a" "$CURE" "cure then $lane (cure)"; apply "$a" "$lp" "cure then $lane ($lane)"
        b="$(fresh "$tag-$lane-ba" "$rev")"
        apply "$b" "$lp" "$lane then cure ($lane)"; apply "$b" "$CURE" "$lane then cure (cure)"
        echo "    trees: ab $(sumtree "$a") ba $(sumtree "$b")" >> "$LOG"
        rm -rf "$a" "$b"
    done
done
du -sh "$OUT" >> "$LOG"
echo "done $(date +%T)" >> "$LOG"
