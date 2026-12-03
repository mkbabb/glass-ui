#!/usr/bin/env bash
# stack.sh (round 6): this round's patches over release/11.2.0 at 8c2edbd54 (trees/b6-base),
# in a scratch index, so no tree is written. Which of the other lanes' patches the release
# holds (reverse-apply); each of mine alone, over and under each other lane's patch that still
# applies; then all of mine in turn over those, in one order.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/b6-base"
[ -d "$BASE/.git" ] || { echo "no tree: $BASE"; exit 1; }
D="$BL/design"
TMP="$(mktemp -d)"; IDX="$TMP/index"; trap 'rm -rf "$TMP"' EXIT
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
FRAMES="$D/dock-frames/cure-11.1.2.patch"; FRAMES_R="$D/dock-frames/cure-release-11.1.2.patch"
LEAVE_C="$D/repin-leave/cure.patch"; LEAVE_L="$D/repin-leave/landing.patch"
PHONE="$BL/audit/phone-scroll/cure.patch"; PHONE_L="$BL/audit/phone-scroll/landing-1112.patch"
PHONE_R="$D/phone-register/cure.patch"; IDLE="$D/dock-hover/press-idle.patch"
MINE=("$LANE/cure.patch" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch")
echo "base: $(git -C "$BASE" log -1 --format='%h %s' | cut -c1-80)"
shasum -a 256 "$FRAMES" "$FRAMES_R" "$LEAVE_C" "$LEAVE_L" "$PHONE" "$PHONE_L" "$PHONE_R" "$IDLE" "${MINE[@]}" | sed "s#$BL/##" | cut -c1-16,65-
fresh() { g read-tree HEAD; }
try() { if out=$(g apply --cached "$@" 2>&1); then return 0; else echo "$out" | head -2 | tr '\n' ' '; return 1; fi; }
echo "== in the release? (reverse-applies)"
OTHERS=()
for p in "$FRAMES" "$FRAMES_R" "$PHONE_L" "$LEAVE_L" "$LEAVE_C" "$PHONE" "$PHONE_R" "$IDLE"; do
    fresh; if g apply --cached --check -R "$p" 2>/dev/null; then s="in it"; elif g apply --cached --check "$p" 2>/dev/null; then s="not in it (applies forward)"; OTHERS+=("$p"); else s="neither way"; fi
    echo "  ${p#"$BL"/}: $s"
done
echo "== each of mine alone, then over and under each other lane's patch that applies forward"
for m in "${MINE[@]}"; do
    n="${m#"$LANE"/}"
    fresh; if r=$(try "$m"); then echo "  $n alone: applies"; else echo "  $n alone: FAILS: $r"; fi
    for o in "${OTHERS[@]}"; do
        on="${o#"$BL"/}"
        fresh; try "$o" >/dev/null; if r=$(try "$m"); then a="applies"; else a="FAILS: $r"; fi
        fresh; try "$m" >/dev/null; if r=$(try "$o"); then b="theirs applies"; else b="theirs FAILS: $r"; fi
        echo "    over $on: $a; under it: $b"
    done
done
echo "== one order: the release, then each other lane's patch that applies forward, then the four rows in turn"
fresh; s=""
for o in "${OTHERS[@]}"; do try "$o" >/dev/null || s="$s ${o#"$BL"/}"; done
for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch"; do try "$m" >/dev/null || s="$s ${m#"$LANE"/}"; done
echo "  ${s:-all apply}"
echo "== the four rows in turn give cure.patch's tree"
fresh; for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch"; do try "$m" >/dev/null; done; a=$(g write-tree)
fresh; try "$LANE/cure.patch" >/dev/null; b=$(g write-tree)
echo "  rows: $a; cure.patch: $b"
