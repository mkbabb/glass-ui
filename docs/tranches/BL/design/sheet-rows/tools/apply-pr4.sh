#!/usr/bin/env bash
# apply-pr4.sh: git apply --check of the phone-register lane's round 4 patches on rc.3
# (d515ec44b, trees/pr's base commit), alone and stacked with the sibling lanes' patches, and
# on dock-hover's resolved merge of 11.1.4 (tree 953beac7, archived into trees/m953), through a
# throwaway index (GIT_INDEX_FILE) so no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
B="$TREES/pr"; M="$TREES/m953"; PR="$BL/design/phone-register"
t "$B" rev-parse --short HEAD > /dev/null; t "$M" rev-parse --short HEAD > /dev/null
PHONE=$BL/audit/phone-scroll; LEAVE=$BL/design/repin-leave
IDX=$(mktemp -d "$TREES/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
BASEREV=ac77721
fresh() { if [ "${1:-$B}" = "$B" ]; then t "$B" read-tree "$BASEREV"; else t "$1" read-tree HEAD; fi; }
check() { local tree="$1" label="$2"; shift 2
    if t "$tree" apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $label"; else echo "FAIL  $label: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi; }
stack() { fresh
    if t "$B" apply --cached "$1" 2>"$IDX/err"; then check "$B" "$(basename "$(dirname "$1")")/$(basename "$1") then $(basename "$(dirname "$2")")/$(basename "$2")" "$2"
    else echo "n/a   $(basename "$1") does not apply first: $(head -1 "$IDX/err")"; fi; }
echo "== base: d515ec44b ($(t "$B" log -1 --format=%s $BASEREV)); release/11.2.0 now at $(git -C "$REL" rev-parse --short release/11.2.0)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh; check "$B" "$(basename "$p") ($(shasum -a 256 "$p" | cut -c1-12))" "$p"; done
echo "== the three rows together equal cure.patch's tree, and round 4's committed tree"
fresh; for p in "$PR"/rows/*.patch; do t "$B" apply --cached "$p"; done; ROWS=$(t "$B" write-tree)
fresh; t "$B" apply --cached "$PR/cure.patch"; CURE=$(t "$B" write-tree)
echo "rows $ROWS cure $CURE r4 $(t "$B" rev-parse b26a7e1^{tree}) $( [ "$ROWS" = "$CURE" ] && echo same || echo DIFFER )"
echo "== stacked with repin-leave's landing form, the leave fix as it landed, and the slide's styles hunks"
git -C /Users/mkbabb/Programming/.glass-release-1112 show --format= c55b2add5 > "$IDX/leave-c55b2add5.patch"
for p in "$LEAVE/landing.patch" "$IDX/leave-c55b2add5.patch"; do
    stack "$p" "$PR/cure.patch"; stack "$PR/cure.patch" "$p"
    for r in "$PR"/rows/*.patch; do stack "$p" "$r"; done
done
fresh; t "$B" apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" && check "$B" "slide.patch styles hunks then cure.patch" "$PR/cure.patch"
fresh; t "$B" apply --cached "$PR/cure.patch" && check "$B" "cure.patch then slide.patch styles hunks" --include=src/components/sheet/styles.css "$PHONE/slide.patch"
echo "== on dock-hover's merge of 11.1.4 into release/11.2.0 (tree 953beac7)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh "$M"; check "$M" "$(basename "$p") on 953beac7" "$p"; done
fresh "$M"; t "$M" apply --cached --check -v "$PR/rows/g-hs-2.patch" 2>&1 | grep -E "^Checking|offset|fuzz" | sed 's/^/    /'
echo "== hunks in src/components/sheet/styles.css"
for p in "$PR/cure.patch" "$PR/rows/round3/g-hs-2.patch" "$LEAVE/landing.patch" "$IDX/leave-c55b2add5.patch"; do
    echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(awk '/^\+\+\+ b\//{f=($2=="b/src/components/sheet/styles.css")} f&&/^@@/{print $2}' "$p" | tr '\n' ' ')"
done
