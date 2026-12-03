#!/usr/bin/env bash
# apply-check.sh: git apply --check of this lane's round 3 patches on the base tree
# (release/11.2.0 as archived), alone and stacked with the sibling lanes' patches, and on
# dock-hover's resolved merge of 11.1.4 (tree 953beac7, archived into trees/m953), through a
# throwaway index (GIT_INDEX_FILE) so no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/tools/lib.sh"
B="$TREES/base"; M="$TREES/m953"
t "$B" rev-parse --short HEAD > /dev/null; t "$M" rev-parse --short HEAD > /dev/null
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
PHONE=$BL/audit/phone-scroll; FRAMES=$BL/design/dock-frames; LEAVE=$BL/design/repin-leave
IDX=$(mktemp -d "$PR/trees/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
fresh() { t "${1:-$B}" read-tree HEAD; }
check() { # check <tree> <label> <args...>
    local tree="$1" label="$2"; shift 2
    if t "$tree" apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $label"; else echo "FAIL  $label: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi
}
stack() { # stack <first> <then>, on the base
    fresh
    if t "$B" apply --cached "$1" 2>"$IDX/err"; then check "$B" "$(basename "$(dirname "$1")")/$(basename "$1") then $(basename "$(dirname "$2")")/$(basename "$2")" "$2"
    else echo "n/a   $(basename "$1") does not apply first: $(head -1 "$IDX/err")"; fi
}
echo "== base $(t "$B" log -1 --format=%s); release/11.2.0 now at $(git -C /Users/mkbabb/Programming/.glass-release-1120 rev-parse --short release/11.2.0)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh; check "$B" "$(basename "$p")" "$p"; done
echo "== the three rows together equal cure.patch's tree"
fresh; for p in "$PR"/rows/*.patch; do t "$B" apply --cached "$p"; done; ROWS=$(t "$B" write-tree)
fresh; t "$B" apply --cached "$PR/cure.patch"; CURE=$(t "$B" write-tree)
echo "rows $ROWS cure $CURE $( [ "$ROWS" = "$CURE" ] && echo same || echo DIFFER )"
for p in $PHONE/cure.patch $PHONE/landing-1112.patch $PHONE/slide.patch $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch $LEAVE/landing.patch $LEAVE/cure.patch; do
    fresh; check "$B" "forward $(basename "$(dirname "$p")")/$(basename "$p") ($(shasum -a 256 "$p" | cut -c1-12))" "$p"
    fresh; check "$B" "reverse $(basename "$(dirname "$p")")/$(basename "$p")" -R "$p"
done
echo "== stacked"
for p in $PHONE/slide.patch $LEAVE/landing.patch $LEAVE/cure.patch $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch; do
    stack "$p" "$PR/cure.patch"; stack "$PR/cure.patch" "$p"
done
echo "== the leave fix as it landed on release/11.1.2 (c55b2add5, 11.1.4)"
git -C /Users/mkbabb/Programming/.glass-release-1112 show --format= c55b2add5 > "$IDX/leave-c55b2add5.patch"
stack "$IDX/leave-c55b2add5.patch" "$PR/cure.patch"; stack "$PR/cure.patch" "$IDX/leave-c55b2add5.patch"
for p in "$PR"/rows/*.patch; do stack "$IDX/leave-c55b2add5.patch" "$p"; done
echo "== slide.patch's sheet/styles.css hunks alone"
fresh; t "$B" apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" && check "$B" "slide.patch styles hunks then cure.patch" "$PR/cure.patch"
fresh; t "$B" apply --cached "$PR/cure.patch" && check "$B" "cure.patch then slide.patch styles hunks" --include=src/components/sheet/styles.css "$PHONE/slide.patch"
echo "== on dock-hover's merge of 11.1.4 into release/11.2.0 (tree 953beac7, $(t "$M" log -1 --format=%s))"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh "$M"; check "$M" "$(basename "$p") on 953beac7" "$p"; done
fresh "$M"; t "$M" apply --cached --check -v "$PR/cure.patch" 2>&1 | grep -E "^Checking|offset|fuzz" | sed 's/^/    /'
fresh "$M"; t "$M" apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" 2>"$IDX/err" && check "$M" "slide.patch styles hunks then cure.patch, on 953beac7" "$PR/cure.patch" || echo "n/a   slide.patch styles hunks on 953beac7: $(head -1 "$IDX/err")"
echo "== shared files"
grep '^+++ b/' "$PR/cure.patch" | awk '{print $2}' | sort > "$IDX/mine"
for p in $PHONE/slide.patch $LEAVE/landing.patch "$IDX/leave-c55b2add5.patch" $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch; do
    grep '^+++ b/' "$p" | awk '{print $2}' | sort > "$IDX/theirs"
    echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(comm -12 "$IDX/mine" "$IDX/theirs" | tr '\n' ' ')"
done
echo "dock-hover's merge (d515ec44b to 953beac7) and this lane: $(comm -12 "$IDX/mine" <(git -C /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover/trees/merge-r3 diff --name-only d515ec44b 953beac7020e8813d7ccd4ec979a44ed8806a9d9 | sed 's#^#b/#' | sort) | tr '\n' ' ')"
echo "== hunks in the shared file, src/components/sheet/styles.css"
for p in "$PR/cure.patch" $PHONE/slide.patch $LEAVE/landing.patch "$IDX/leave-c55b2add5.patch"; do
    echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(awk '/^\+\+\+ b\//{f=($2=="b/src/components/sheet/styles.css")} f&&/^@@/{print $2}' "$p" | tr '\n' ' ')"
done
