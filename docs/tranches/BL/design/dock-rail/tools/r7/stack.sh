#!/usr/bin/env bash
# stack.sh (round 7): this round's patches over release/11.2.0 at 64ba4a8df (trees/b7-base), in
# a scratch index, so no tree is written. Which of the other lanes' patches the release holds
# (reverse-applies), GM-4b and GM-8 among them; each of mine alone, over and under each other
# lane's patch that applies forward; the rows in turn; and the shared hunks with each (tools/r2/shared.py).
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/b7-base"
[ -d "$BASE/.git" ] || { echo "no tree: $BASE"; exit 1; }
D="$BL/design"
TMP="$(mktemp -d)"; IDX="$TMP/index"; trap 'rm -rf "$TMP"' EXIT
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
FRAMES="$D/dock-frames/cure-11.1.2.patch"; FRAMES_R="$D/dock-frames/cure-release-11.1.2.patch"
LEAVE_C="$D/repin-leave/cure.patch"; LEAVE_L="$D/repin-leave/landing.patch"
PHONE="$BL/audit/phone-scroll/cure.patch"; PHONE_L="$BL/audit/phone-scroll/landing-1112.patch"
PHONE_R="$D/phone-register/cure.patch"; IDLE="$D/dock-hover/press-idle.patch"; HOVER="$D/dock-hover/cure.patch"
GM4B="$LANE/rows/GM-4b.patch"; GM8="$LANE/rows/GM-8.patch"
MINE=("$LANE/cure.patch" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch")
echo "base: $(git -C "$BASE" log -1 --format='%h %s' | cut -c1-80)"
shasum -a 256 "$FRAMES" "$FRAMES_R" "$LEAVE_C" "$LEAVE_L" "$PHONE" "$PHONE_L" "$PHONE_R" "$IDLE" "$HOVER" "$GM4B" "$GM8" "${MINE[@]}" | sed "s#$BL/##" | cut -c1-16,65-
fresh() { g read-tree HEAD; }
try() { if out=$(g apply --cached "$@" 2>&1); then return 0; else echo "$out" | head -2 | tr '\n' ' '; return 1; fi; }
echo "== in the release? (reverse-applies)"
OTHERS=()
for p in "$GM4B" "$GM8" "$FRAMES" "$FRAMES_R" "$PHONE_L" "$LEAVE_L" "$LEAVE_C" "$PHONE" "$PHONE_R" "$IDLE" "$HOVER"; do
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
echo "== one order: the release, then each other lane's patch that applies forward, then GM-5 and GM-12 in turn"
fresh; s=""
for o in "${OTHERS[@]}"; do try "$o" >/dev/null || s="$s ${o#"$BL"/}"; done
for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch"; do try "$m" >/dev/null || s="$s ${m#"$LANE"/}"; done
echo "  ${s:-all apply}"
echo "== the rows in turn, and in reverse, give cure.patch's tree"
fresh; for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch"; do try "$m" >/dev/null; done; a=$(g write-tree)
fresh; for m in "$LANE/rows/GM-12.patch" "$LANE/rows/GM-5.patch"; do try "$m" >/dev/null; done; c=$(g write-tree)
fresh; try "$LANE/cure.patch" >/dev/null; b=$(g write-tree)
echo "  in turn: $a; in reverse: $c; cure.patch: $b"
echo "== shared hunks (a hunk of mine within 3 lines of one of theirs)"
for o in "$PHONE_R" "$PHONE" "$LEAVE_C" "$FRAMES" "$IDLE" "$HOVER"; do python3 "$LANE/tools/r2/shared.py" "$LANE/cure.patch" "$o" 2>/dev/null | sed "s#$BL/##"; done
