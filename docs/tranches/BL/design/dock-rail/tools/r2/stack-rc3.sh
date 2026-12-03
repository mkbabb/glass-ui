#!/usr/bin/env bash
# stack-rc3.sh: the patches over release/11.2.0 at rc.3 (trees/r3-base, an archive of its
# head), in a scratch index, so no tree is written: this lane's patches alone and under or
# over the dock hover lane's two patches (11.1.4, to be merged forward); round 1's cure;
# which of the patches the rc.3 stack was proved with are in the landed tree.
set -u
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
BL="$(cd "$LANE/../.." && pwd)"
BASE="$LANE/trees/r3-base"
D="$BL/design"
IDX="$(mktemp -d)/index"
g() { GIT_INDEX_FILE="$IDX" git -C "$BASE" "$@"; }
HOVER="$D/dock-hover/cure.patch"; IDLE="$D/dock-hover/press-idle.patch"
MINE=("$LANE/cure.patch" "$LANE/rows/GM-5.patch" "$LANE/rows/GM-12.patch" "$LANE/rows/GM-4b.patch" "$LANE/rows/GM-8.patch" "$LANE/r1/cure.patch")
echo "base: $(git -C "$BASE" log -1 --format='%h %s')"
shasum -a 256 "$HOVER" "$IDLE" "${MINE[@]}" | sed "s#$BL/##" | cut -c1-16,65-
fresh() { g read-tree HEAD; }
try() { if out=$(g apply --cached "$@" 2>&1); then return 0; else echo "$out" | head -2 | tr '\n' ' '; return 1; fi; }
for m in "${MINE[@]}"; do
    n="${m#"$LANE"/}"
    fresh; if r=$(try "$m"); then a="applies"; else a="FAILS: $r"; fi
    fresh; if try "$HOVER" >/dev/null && try "$IDLE" >/dev/null; then if r=$(try "$m"); then b="applies"; else b="FAILS: $r"; fi; else b="(the hover lane's pair does not apply)"; fi
    fresh; if try "$m" >/dev/null; then if r=$(try "$HOVER") && r2=$(try "$IDLE"); then c="both apply"; else c="FAILS: $r ${r2:-}"; fi; else c="-"; fi
    echo "  $n: alone $a; over the hover pair $b; under it, the pair $c"
done
echo "== the hover lane's two alone on rc.3"
fresh; if r=$(try "$HOVER"); then echo "  cure.patch applies"; else echo "  cure.patch FAILS: $r"; fi
fresh; if r=$(try "$IDLE"); then echo "  press-idle.patch applies"; else echo "  press-idle.patch FAILS: $r"; fi
echo "== the patches the rc.3 stack was proved with: in the landed tree? (reverse-applies on rc.3)"
for p in "$D/m1-ports/M-8.patch" "$D/m1-ports/M-9.over-dock-frames.patch" "$D/m1-ports/M-10.over-dock-frames.patch" "$D/m1-ports/M-11.patch" "$D/m1-ports/M-12.patch" "$D/m1-ports/M-25.patch" "$D/m1-asks/M-13.over-M-10.patch" "$D/slider-tint/G-RC1-7.patch"; do
    fresh; if g apply --cached --check -R "$p" 2>/dev/null; then s="in it"; elif g apply --cached --check "$p" 2>/dev/null; then s="NOT in it (applies forward)"; else s="neither way (landed in another form)"; fi
    echo "  ${p#"$D"/}: $s"
done
: 
# The hover lane's merge of 11.1.4 into rc.3 (its merge/ folder: the four resolved files),
# written into a scratch index over rc.3; then each of this lane's patches over it.
M="$D/dock-hover/merge"
echo "== over the hover lane's merge of 11.1.4 into rc.3 (merge/, four resolved files)"
for m in "${MINE[@]}"; do
    g read-tree HEAD
    for f in src/components/dock/README.md src/components/dock/composables/useDockState.ts src/components/dock/composables/useDockShellProps.ts tests/components/custom/dock/GlassDock.persistent-hover.test.ts; do
        g update-index --add --cacheinfo "100644,$(git -C "$BASE" hash-object -w "$M/$f"),$f"
    done
    if r=$(try "$m"); then echo "  ${m#"$LANE"/}: applies"; else echo "  ${m#"$LANE"/}: FAILS: $r"; fi
done
: 
rm -f "$IDX"
