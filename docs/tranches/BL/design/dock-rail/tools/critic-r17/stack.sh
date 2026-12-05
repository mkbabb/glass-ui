#!/usr/bin/env bash
# stack.sh (the round-17 critic, a copy of round 17's tools/r17/stack.sh): this round's patches over the root commit of trees/b17-cure
# (release/11.2.0 at b172fbfed, docs/ left out; or trees/$BASE_TREE's root), in a scratch index, so no work tree is
# written. Which other lanes' patches the
# release holds (GM-4b, GM-8 and GM-5 of this lane among them), and cure.patch and GM-12 alone,
# over and under each other lane's patch that applies forward.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/${BASE_TREE:-b17-cure}"
ROOT="$(git -C "$BASE" rev-list --max-parents=0 HEAD)"
[ -d "$BASE/.git" ] || { echo "no tree: $BASE"; exit 1; }
D="$BL/design"
TMP="$(mktemp -d /private/tmp/claude-504/s/988127592248/scratchpad/c17stack.XXXX)"; IDX="$TMP/index"; trap 'rm -rf "$TMP"' EXIT
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
echo "base: $(git -C "$BASE" log -1 --format='%h %s' "$ROOT" | cut -c1-80)"
OTHERS_ALL=(
 "$D/dock-frames/cure-11.1.2.patch" "$D/dock-frames/cure-release-11.1.2.patch"
 "$D/repin-leave/cure.patch" "$D/repin-leave/landing.patch"
 "$BL/audit/phone-scroll/cure.patch" "$BL/audit/phone-scroll/landing-1112.patch"
 "$D/phone-register/cure.patch" "$D/dock-hover/press-idle.patch" "$D/dock-hover/cure.patch"
 "$D/dock-safari/cure.patch" "$D/dock-safari/landing-11.1.3.patch" "$D/overflow/cure.patch"
 "$D/repin-ink/cure.patch" "$D/specular/cure-release-11.1.2.patch" "$D/atlas-minor/cure.patch"
 "$D/surfaces-1112/r85.patch" "$D/surfaces-1112/r203.patch" "$D/surfaces-1112/r68.patch" "$D/surfaces-1112/r167.patch"
 "$D/sheet-rows/cure.patch" "$D/atlas-rows-1112/cure.patch" "$D/slider-1112/patches/149-touch-intent.1120.patch"
 "$D/slider-press/cure.patch" "$D/atlas-minor/rows/4-M-5.patch" "$D/atlas-minor/rows/5-M-4.patch" "$D/atlas-minor/rows/7-M-11-dialog.patch"
 "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch" "$LANE/rows/GM-5.patch")
MINE=("$LANE/cure.patch" "$LANE/rows/GM-12.patch")
for p in "${OTHERS_ALL[@]}" "${MINE[@]}"; do [ -f "$p" ] && echo "  $(shasum -a 256 "$p" | cut -c1-8) ${p#"$BL"/}"; done
fresh() { g read-tree "$ROOT"; }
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
    for o in ${OTHERS[@]+"${OTHERS[@]}"}; do
        on="${o#"$BL"/}"
        fresh; try "$o" >/dev/null; if r=$(try "$m"); then a="applies"; else a="FAILS: $r"; fi
        fresh; try "$m" >/dev/null; if r=$(try "$o"); then b="theirs applies"; else b="theirs FAILS: $r"; fi
        echo "    over $on: $a; under it: $b"
    done
done
echo "== cure.patch is GM-12 alone: its tree, and b17-cure's src and tests as committed"
fresh; try "$LANE/cure.patch" >/dev/null; b=$(g write-tree)
fresh; try "$LANE/rows/GM-12.patch" >/dev/null; a=$(g write-tree)
W=$(git -C "$LANE/trees/${CURE_TREE:-b17-cure}" rev-parse 'HEAD^{tree}')
echo "  GM-12: $a; cure.patch: $b; the cure tree's HEAD: $W"
echo "== one order: the release, then each other lane's patch that applies forward, then GM-12"
fresh; s=""
for o in ${OTHERS[@]+"${OTHERS[@]}"}; do try "$o" >/dev/null || s="$s ${o#"$BL"/}"; done
try "$LANE/rows/GM-12.patch" >/dev/null || s="$s rows/GM-12.patch"
echo "  fails at: ${s:- none}"
echo "== dock-frames' cure-11.1.2.patch (the patch the base is named by)"
echo "  $(shasum -a 256 "$D/dock-frames/cure-11.1.2.patch" | cut -c1-16); its release form 0f76cef5b an ancestor of release/11.2.0's head $(git -C /Users/mkbabb/Programming/.glass-release-1120 rev-parse --short release/11.2.0): $(git -C /Users/mkbabb/Programming/.glass-release-1120 merge-base --is-ancestor 0f76cef5b release/11.2.0 && echo yes || echo no)"
echo "== shared hunks with cure.patch (tools/r2/shared.py: a hunk of mine within 3 lines of one of theirs)"
for o in ${OTHERS[@]+"${OTHERS[@]}"} "$D/dock-frames/cure-11.1.2.patch" "$D/repin-leave/cure.patch" "$BL/audit/phone-scroll/cure.patch"; do python3 "$LANE/tools/r2/shared.py" "$LANE/cure.patch" "$o" 2>/dev/null | sed "s#$BL/##"; done
echo "== shared files with cure.patch, per forward-applying patch"
for o in ${OTHERS[@]+"${OTHERS[@]}"}; do
  s=$(comm -12 <(grep '^diff --git' "$LANE/cure.patch" | awk '{print $3}' | sort) <(grep '^diff --git' "$o" | awk '{print $3}' | sort) | tr '\n' ' ')
  echo "  ${o#"$BL"/}: ${s:-none}"
done
echo "== the landed rows, by patch-id against their commits"
for pair in "rows/GM-5.patch 49cc730ea" "rows/GM-4b.patch 2f2050b53" "rows/GM-8.patch 64ba4a8df"; do
    set -- $pair
    a=$(git patch-id --stable < "$LANE/$1" | cut -c1-12)
    b=$(git -C /Users/mkbabb/Programming/.glass-release-1120 show "$2" -- . ':(exclude)docs' | git patch-id --stable | cut -c1-12)
    echo "  $1: $a; $2 outside docs/: $b"
done
