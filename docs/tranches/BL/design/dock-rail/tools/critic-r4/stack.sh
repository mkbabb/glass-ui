#!/usr/bin/env bash
# stack.sh (the round-4 critic's copy of the seat's tools/r4/stack.sh, over trees/cr4-base): this
# round's patches over release/11.2.0 at rc.3 (trees/r4-base, an archive of
# d515ec44b), in a scratch index, so no tree is written. Each of mine alone; over and under
# repin-leave's cure.patch and landing.patch, the phone lane's cure.patch, the hover lane's
# press-idle.patch and its merge of 11.1.4 (merge/, the four resolved files); then the
# stacks in one order. And which earlier patches are in rc.3 (reverse-apply).
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/cr4-base"
[ -d "$BASE/.git" ] || { echo "no tree: $BASE"; exit 1; }
D="$BL/design"
IDX="$LANE/readings/critic-r4/.stack-index"
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
LEAVE_C="$D/repin-leave/cure.patch"; LEAVE_L="$D/repin-leave/landing.patch"
PHONE="$BL/audit/phone-scroll/cure.patch"; PHONE_L="$BL/audit/phone-scroll/landing-1112.patch"
PHONE_R="$D/phone-register/cure.patch"
IDLE="$D/dock-hover/press-idle.patch"; FRAMES="$D/dock-frames/cure-11.1.2.patch"
MINE=("$LANE/cure.patch" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch")
echo "base: $(git -C "$BASE" log -1 --format='%h %s' | cut -c1-80)"
shasum -a 256 "$LEAVE_C" "$LEAVE_L" "$PHONE" "$PHONE_L" "$PHONE_R" "$IDLE" "$FRAMES" "$D/dock-frames/cure-release-11.1.2.patch" "${MINE[@]}" | sed "s#$BL/##" | cut -c1-16,65-
fresh() { g read-tree HEAD; }
try() { if out=$(g apply --cached "$@" 2>&1); then return 0; else echo "$out" | head -2 | tr '\n' ' '; return 1; fi; }
merge() {
    local M="$D/dock-hover/merge" f
    for f in src/components/dock/README.md src/components/dock/composables/useDockState.ts src/components/dock/composables/useDockShellProps.ts tests/components/custom/dock/GlassDock.persistent-hover.test.ts; do
        g update-index --add --cacheinfo "100644,$(git -C "$BASE" hash-object -w "$M/$f"),$f"
    done
}
echo "== in rc.3? (reverse-applies)"
for p in "$FRAMES" "$D/dock-frames/cure-release-11.1.2.patch" "$PHONE_L" "$LEAVE_C" "$LEAVE_L" "$PHONE" "$PHONE_R" "$IDLE"; do
    fresh; if g apply --cached --check -R "$p" 2>/dev/null; then s="in it"; elif g apply --cached --check "$p" 2>/dev/null; then s="not in it (applies forward)"; else s="neither way"; fi
    echo "  ${p#"$BL"/}: $s"
done
for m in "${MINE[@]}"; do
    n="${m#"$LANE"/}"
    fresh; if r=$(try "$m"); then echo "  $n alone: applies"; else echo "  $n alone: FAILS: $r"; fi
    for o in "$LEAVE_C" "$LEAVE_L" "$PHONE" "$PHONE_R" "$IDLE" merge; do
        on="${o#"$BL"/}"
        fresh; if [ "$o" = merge ]; then merge; ok=0; else try "$o" >/dev/null; ok=$?; fi
        if [ $ok -ne 0 ]; then a="(theirs does not apply on rc.3)"; elif r=$(try "$m"); then a="applies"; else a="FAILS: $r"; fi
        if [ "$o" = merge ]; then b="-"; else fresh; if try "$m" >/dev/null; then if r=$(try "$o"); then b="theirs applies"; else b="theirs FAILS: $r"; fi; else b="-"; fi; fi
        echo "    over $on: $a; under it: $b"
    done
done
echo "== one order: rc.3, repin-leave's landing.patch, the phone lane's cure.patch, the hover merge, press-idle.patch, then each of mine"
for m in "${MINE[@]}"; do
    fresh; s=""
    try "$LEAVE_L" >/dev/null || s="$s leave"
    try "$PHONE" >/dev/null || s="$s phone"
    merge
    try "$IDLE" >/dev/null || s="$s idle"
    if r=$(try "$m"); then echo "  ${m#"$LANE"/}: applies${s:+ (did not apply under it:$s)}"; else echo "  ${m#"$LANE"/}: FAILS: $r${s:+ (did not apply under it:$s)}"; fi
done
echo "== the same with repin-leave's cure.patch in place of landing.patch"
for m in "${MINE[@]}"; do
    fresh; s=""
    try "$LEAVE_C" >/dev/null || s="$s leave"
    try "$PHONE" >/dev/null || s="$s phone"
    merge
    try "$IDLE" >/dev/null || s="$s idle"
    if r=$(try "$m"); then echo "  ${m#"$LANE"/}: applies${s:+ (did not apply under it:$s)}"; else echo "  ${m#"$LANE"/}: FAILS: $r${s:+ (did not apply under it:$s)}"; fi
done
echo "== GM-8.over-leave.patch: over rc.3 and repin-leave's landing.patch, then with the rest"
OVL="$LANE/rows/GM-8.over-leave.patch"
shasum -a 256 "$OVL" | sed "s#$BL/##" | cut -c1-16,65-
fresh; if try "$OVL" >/dev/null; then echo "  on rc.3 alone: applies (not expected)"; else echo "  on rc.3 alone: does not apply (cut over landing.patch)"; fi
fresh; try "$LEAVE_L" >/dev/null; if r=$(try "$OVL"); then echo "  over landing.patch: applies"; else echo "  over landing.patch: FAILS: $r"; fi
fresh; try "$LEAVE_L" >/dev/null; merge; try "$IDLE" >/dev/null; s=""
for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$OVL"; do try "$m" >/dev/null || s="$s ${m#"$LANE"/}"; done
echo "  over landing.patch, the hover merge and press-idle.patch, the four in turn (GM-5, GM-12, GM-4b, GM-8.over-leave): ${s:-all apply}"
fresh; s=""
for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch"; do try "$m" >/dev/null || s="$s ${m#"$LANE"/}"; done
try "$LEAVE_L" >/dev/null || s="$s landing.patch"; try "$OVL" >/dev/null || s="$s GM-8.over-leave"
echo "  the three rows first, then landing.patch, then GM-8.over-leave: ${s:-all apply}"
rm -f "$IDX"
