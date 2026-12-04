#!/usr/bin/env bash
# stack.sh (critic round 7): this round's patches over release/11.2.0 at 1520836d4 (trees/cr7-base),
# in a scratch index, so no tree is written. Which other lanes' patches the release holds, and each of
# mine alone, over and under each other lane's patch that applies forward; the rows in turn.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/cr7-base"
[ -d "$BASE/.git" ] || { echo "no tree: $BASE"; exit 1; }
D="$BL/design"
TMP="$(mktemp -d "${TMPDIR:-/private/tmp/claude-504/s/988127592248/scratchpad}/cr7stack.XXXX")"; IDX="$TMP/index"; trap 'rm -rf "$TMP"' EXIT
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
echo "base: $(git -C "$BASE" log -1 --format='%h %s' | cut -c1-80)"
OTHERS_ALL=(
 "$D/dock-frames/cure-11.1.2.patch" "$D/dock-frames/cure-release-11.1.2.patch"
 "$D/repin-leave/cure.patch" "$D/repin-leave/landing.patch"
 "$BL/audit/phone-scroll/cure.patch" "$BL/audit/phone-scroll/landing-1112.patch"
 "$D/phone-register/cure.patch" "$D/dock-hover/press-idle.patch" "$D/dock-hover/cure.patch"
 "$D/dock-safari/cure.patch" "$D/dock-safari/landing-11.1.3.patch" "$D/overflow/cure.patch"
 "$D/repin-ink/cure.patch" "$D/specular/cure-release-11.1.2.patch" "$D/atlas-minor/cure.patch"
 "$D/surfaces-1112/r85.patch" "$D/surfaces-1112/r203.patch" "$D/surfaces-1112/r68.patch" "$D/surfaces-1112/r167.patch"
 "$D/sheet-rows/cure.patch" "$D/atlas-rows-1112/cure.patch"
 "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch")
MINE=("$LANE/cure.patch" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch")
for p in "${OTHERS_ALL[@]}" "${MINE[@]}"; do [ -f "$p" ] && echo "  $(shasum -a 256 "$p" | cut -c1-8) ${p#"$BL"/}"; done
fresh() { g read-tree HEAD; }
try() { if out=$(g apply --cached "$@" 2>&1); then return 0; else echo "$out" | head -2 | tr '\n' ' '; return 1; fi; }
echo "== in the release? (reverse-applies)"
OTHERS=()
for p in "${OTHERS_ALL[@]}"; do
    [ -f "$p" ] || { echo "  ${p#"$BL"/}: no file"; continue; }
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
echo "== the rows in turn, and in reverse, give cure.patch's tree"
fresh; for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch"; do try "$m" >/dev/null; done; a=$(g write-tree)
fresh; for m in "$LANE/rows/GM-12.patch" "$LANE/rows/GM-5.patch"; do try "$m" >/dev/null; done; c=$(g write-tree)
fresh; try "$LANE/cure.patch" >/dev/null; b=$(g write-tree)
echo "  in turn: $a; in reverse: $c; cure.patch: $b; cr7-cure HEAD tree: $(git -C "$LANE/trees/cr7-cure" rev-parse HEAD^{tree})"
echo "== shared files with cure.patch, per forward-applying patch"
for o in "${OTHERS[@]}"; do
  s=$(comm -12 <(grep '^diff --git' "$LANE/cure.patch" | awk '{print $3}' | sort) <(grep '^diff --git' "$o" | awk '{print $3}' | sort) | tr '\n' ' ')
  echo "  ${o#"$BL"/}: ${s:-none}"
done
