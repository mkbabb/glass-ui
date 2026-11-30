#!/usr/bin/env bash
# combine-k8.sh: round 8's application checks (no browser). Two `git archive`s holding only
# src/, tests/, scripts/ and the one tests-visual/ file dock-frames' patch touches (about
# 10 MB each), of release/11.1.1 at 82d8691c8 and release/11.1.2 at 980ecba68, under
# trees/k8-comb/. Each check copies a base into one scratch directory (rsync), applies the
# patches with `patch -p1 -F0 -N` (no fuzz) and `--verbose` (so offsets are printed), and
# sums the tree, so the two orders can be compared. Logs to logs/k8/combine.log. The
# directory stays for the owner to remove (this seat cannot delete trees).
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
REC="$(cd "$HERE/.." && pwd)"
GLASS=/Users/mkbabb/Programming/glass-ui
DESIGN="$GLASS/docs/tranches/BL/design"
OUT="$REC/trees/k8-comb"
LOG="$HERE/logs/k8/combine.log"
LANES="$HERE/logs/k8/lanes"
mkdir -p "$OUT" "$LANES"
: > "$LOG"
cp "$DESIGN/dock-frames/cure-11.1.2.patch" "$LANES/dock-frames.patch"
cp "$DESIGN/repin-ink/cure.patch" "$LANES/repin-ink.patch"
cp "$DESIGN/repin-leave/cure.patch" "$LANES/repin-leave.patch"
cp "$DESIGN/repin-leave/cure-release-11.1.2.patch" "$LANES/repin-leave-1112.patch"
cp "$REC/cure.patch" "$LANES/cure.patch"
cp "$REC/slide.patch" "$LANES/slide.patch"
(cd "$LANES" && shasum -a 256 ./*.patch; date "+copied %F %T") > "$HERE/logs/k8/lane-patches.sha"
CURE="$LANES/cure.patch"

for base in "1111:82d8691c8" "1112:980ecba68"; do
    tag="${base%%:*}"; rev="${base##*:}"
    if [ ! -d "$OUT/base-$tag" ]; then
        mkdir -p "$OUT/base-$tag"
        git -C "$GLASS" archive "$rev" src tests scripts tests-visual/release-11-0-2.spec.ts | tar -x -C "$OUT/base-$tag"
    fi
done
mkdir -p "$OUT/w"
fresh() { rsync -a --delete "$OUT/base-$1/" "$OUT/w/"; }
apply() { # apply <patch> <label>
    local p="$1" l="$2" out rc
    out="$(cd "$OUT/w" && patch -p1 -F0 -N --verbose < "$p" 2>&1)"; rc=$?
    echo "  $l: rc=$rc" >> "$LOG"
    echo "$out" | grep -E -i 'offset|fuzz|FAILED|reject|ignored|malformed|Reversed' | sed 's/^/    /' >> "$LOG"
    (cd "$OUT/w" && find . -name '*.rej' | sed 's/^/    rej: /') >> "$LOG"
    return $rc
}
sumtree() { (cd "$OUT/w" && find src tests scripts tests-visual -type f ! -name '*.orig' ! -name '*.rej' -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256 | cut -c1-16); }

for tag in 1111 1112; do
    echo "== base $tag" >> "$LOG"
    fresh "$tag"; apply "$CURE" "cure.patch alone"; echo "    tree $(sumtree)" >> "$LOG"
    apply "$LANES/slide.patch" "slide.patch over it"; echo "    tree $(sumtree)" >> "$LOG"
    lanes="dock-frames repin-ink repin-leave"
    [ "$tag" = 1112 ] && lanes="dock-frames repin-ink repin-leave-1112"
    for lane in $lanes; do
        lp="$LANES/$lane.patch"
        fresh "$tag"; apply "$CURE" "cure then $lane (cure)"; apply "$lp" "cure then $lane ($lane)"; ab="$(sumtree)"
        fresh "$tag"; apply "$lp" "$lane then cure ($lane)"; apply "$CURE" "$lane then cure (cure)"; ba="$(sumtree)"
        echo "    trees: ab $ab ba $ba" >> "$LOG"
        fresh "$tag"; apply "$lp" "$lane alone"
    done
    fresh "$tag"
    apply "$LANES/dock-frames.patch" "dock-frames, then cure, then repin-ink (dock-frames)"
    apply "$CURE" "dock-frames, then cure, then repin-ink (cure)"
    apply "$LANES/repin-ink.patch" "dock-frames, then cure, then repin-ink (repin-ink)"
    echo "    tree $(sumtree)" >> "$LOG"
done
du -sh "$OUT" >> "$LOG"
echo "done $(date +%T)" >> "$LOG"
