#!/usr/bin/env bash
# combine-c8.sh: the round-8 critic's application checks (no browser). Two small bases, each a
# `git archive` of only src/, tests/, scripts/ and the one tests-visual file dock-frames' patch
# touches: release/11.1.1 at 82d8691c8 and release/11.1.2 at its head. Each check copies a base
# into one scratch directory, applies patches with `patch -p1 -F0 -N` (no fuzz) in the order
# given, prints each patch's rc and its rejected hunks, and sums the tree. The lanes' patches are
# copied with their sha256 into logs/c8/lanes/ first, so the result names the copies read.
set -uo pipefail
cd "$(dirname "$0")"
G=/Users/mkbabb/Programming/glass-ui
REC="$(cd .. && pwd)"
B="$REC/trees/c8-comb"
L=logs/c8
mkdir -p "$L/lanes" "$B"
HEAD1112="$(git -C "$G" rev-parse --short release/11.1.2)"
cp "$G/docs/tranches/BL/design/dock-frames/cure-11.1.2.patch" "$L/lanes/dock-frames.patch"
cp "$G/docs/tranches/BL/design/dock-frames/cure-release-11.1.2.patch" "$L/lanes/dock-frames-1112.patch"
cp "$G/docs/tranches/BL/design/repin-ink/cure.patch" "$L/lanes/repin-ink.patch"
cp "$G/docs/tranches/BL/design/repin-leave/cure.patch" "$L/lanes/repin-leave.patch"
cp "$G/docs/tranches/BL/design/repin-leave/cure-release-11.1.2.patch" "$L/lanes/repin-leave-1112.patch"
cp "$REC/cure.patch" "$L/lanes/cure.patch"
(cd "$L/lanes" && shasum -a 256 *.patch && echo "copied $(date '+%F %T')") > "$L/lane-patches.sha"
for spec in 1111:82d8691c8 1112:$HEAD1112; do
    n=${spec%%:*}; c=${spec##*:}
    rm -rf "$B/base-$n"; mkdir -p "$B/base-$n"
    git -C "$G" archive "$c" src tests scripts tests-visual/release-11-0-2.spec.ts | tar -x -C "$B/base-$n"
done
sum() { (cd "$1" && find . -type f ! -name '*.orig' ! -name '*.rej' -print0 | sort -z | xargs -0 shasum -a 256 | shasum -a 256 | cut -c1-12); }
check() {
    local base="$1"; shift
    local w="$B/w"
    rm -rf "$w"; cp -R "$B/base-$base" "$w"
    local line="[$base] $*:"
    for p in "$@"; do
        local out; out="$(cd "$w" && patch -p1 -F0 -N < "$OLDPWD/$L/lanes/$p.patch" 2>&1)"; local rc=$?
        local rej; rej="$(echo "$out" | grep -Ei 'failed|reversed|ignored|offset' | sed -E 's/^/      /')"
        line="$line $p rc=$rc;"
        [ -n "$rej" ] && line="$line
$rej"
    done
    echo "$line sum=$(sum "$w")"
    rm -rf "$w"
}
{
echo "combine-c8 $(date '+%F %T'); release/11.1.2 head $HEAD1112"
check 1111 cure
check 1112 cure
check 1111 dock-frames
check 1111 dock-frames cure
check 1111 cure dock-frames
check 1112 dock-frames
check 1112 dock-frames cure
check 1112 cure dock-frames
check 1112 dock-frames-1112
check 1112 dock-frames-1112 cure
check 1112 cure dock-frames-1112
check 1111 repin-ink cure
check 1111 cure repin-ink
check 1112 repin-ink cure
check 1112 cure repin-ink
check 1111 dock-frames cure repin-ink
check 1112 dock-frames cure repin-ink
check 1112 dock-frames-1112 cure repin-ink
check 1111 repin-leave
check 1111 repin-leave cure
check 1111 cure repin-leave
check 1112 repin-leave-1112
check 1112 repin-leave-1112 cure
check 1112 cure repin-leave-1112
} 2>&1
