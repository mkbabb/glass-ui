#!/usr/bin/env bash
# stack.sh (the round-8 critic, a copy of round 8 tools/r8/stack.sh over trees/cr8-base): this round's patches over release/11.2.0 at
# b3939cbb8 (trees/cr8-base), in a scratch index, so no tree is written. Which other lanes' patches the release holds, and each of
# mine alone, over and under each other lane's patch that applies forward; the rows in turn.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/cr8-base"
[ -d "$BASE/.git" ] || { echo "no tree: $BASE"; exit 1; }
D="$BL/design"
TMP="$(mktemp -d "${TMPDIR:-/private/tmp/claude-504/s/988127592248/scratchpad}/cr8stack.XXXX")"; IDX="$TMP/index"; trap 'rm -rf "$TMP"' EXIT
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
T=$LANE/trees/cr8-cure; W=$(cd "$T" && GIT_INDEX_FILE="$TMP/cure-index" git -C "$T" read-tree HEAD && GIT_INDEX_FILE="$TMP/cure-index" git -C "$T" add -A -- src tests && GIT_INDEX_FILE="$TMP/cure-index" git -C "$T" write-tree)
echo "  in turn: $a; in reverse: $c; cure.patch: $b; b8-cure's src and tests as they stand: $W"
echo "== one order: the release, then each other lane's patch that applies forward, then GM-5 and GM-12 in turn"
fresh; s=""
for o in "${OTHERS[@]}"; do try "$o" >/dev/null || s="$s ${o#"$BL"/}"; done
for m in "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch"; do try "$m" >/dev/null || s="$s ${m#"$LANE"/}"; done
echo "  ${s:-all apply}"
echo "== dock-frames' cure-11.1.2.patch (the patch the base is named by)"
echo "  $(shasum -a 256 "$D/dock-frames/cure-11.1.2.patch" | cut -c1-16); its release form 0f76cef5b an ancestor of b3939cbb8: $(git -C /Users/mkbabb/Programming/.glass-release-1120 merge-base --is-ancestor 0f76cef5b b3939cbb8 && echo yes || echo no)"
echo "== shared hunks with cure.patch (tools/r2/shared.py: a hunk of mine within 3 lines of one of theirs)"
for o in "${OTHERS[@]}" "$D/dock-frames/cure-11.1.2.patch" "$D/repin-leave/cure.patch" "$BL/audit/phone-scroll/cure.patch"; do python3 "$LANE/tools/r2/shared.py" "$LANE/cure.patch" "$o" 2>/dev/null | sed "s#$BL/##"; done
echo "== shared files with cure.patch, per forward-applying patch"
for o in "${OTHERS[@]}"; do
  s=$(comm -12 <(grep '^diff --git' "$LANE/cure.patch" | awk '{print $3}' | sort) <(grep '^diff --git' "$o" | awk '{print $3}' | sort) | tr '\n' ' ')
  echo "  ${o#"$BL"/}: ${s:-none}"
done
