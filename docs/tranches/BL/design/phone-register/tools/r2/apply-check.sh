#!/usr/bin/env bash
# apply-check.sh: git apply --check of this lane's patches on the base tree (release/11.2.0
# as archived), alone and stacked with the sibling lanes' patches, through a throwaway index
# (GIT_INDEX_FILE) so the base tree's files are never touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/tools/lib.sh"
B="$TREES/base"; t "$B" rev-parse --short HEAD > /dev/null
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
PHONE=$BL/audit/phone-scroll; FRAMES=$BL/design/dock-frames; LEAVE=$BL/design/repin-leave
IDX=$(mktemp -d "$PR/trees/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
fresh() { t "$B" read-tree HEAD; }
check() { # check <label> <args...>: one --check against the index as it stands
    local label="$1"; shift
    if t "$B" apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $label"; else echo "FAIL  $label: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi
}
stack() { # stack <first> <then>: apply <first> to a fresh index, then --check <then>
    fresh
    if t "$B" apply --cached "$1" 2>"$IDX/err"; then check "$(basename "$(dirname "$1")")/$(basename "$1") then $(basename "$(dirname "$2")")/$(basename "$2")" "$2"
    else echo "n/a   $(basename "$1") does not apply first: $(head -1 "$IDX/err")"; fi
}
echo "== base $(t "$B" log -1 --format=%s)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh; check "$(basename "$p")" "$p"; done
for p in $PHONE/cure.patch $PHONE/landing-1112.patch $PHONE/slide.patch $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch $LEAVE/landing.patch $LEAVE/cure.patch; do
    fresh; check "forward $(basename "$(dirname "$p")")/$(basename "$p") ($(shasum -a 256 "$p" | cut -c1-12))" "$p"
    fresh; check "reverse $(basename "$(dirname "$p")")/$(basename "$p")" -R "$p"
done
echo "== stacked"
for p in $PHONE/slide.patch $LEAVE/landing.patch $LEAVE/cure.patch $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch; do
    stack "$p" "$PR/cure.patch"; stack "$PR/cure.patch" "$p"
done
echo "== the leave fix as it landed on release/11.1.2 (c55b2add5, 11.1.4)"
git -C /Users/mkbabb/Programming/.glass-release-1112 show --format= c55b2add5 > "$IDX/leave-c55b2add5.patch"
stack "$IDX/leave-c55b2add5.patch" "$PR/cure.patch"; stack "$PR/cure.patch" "$IDX/leave-c55b2add5.patch"
echo "== slide.patch's sheet/styles.css hunks alone"
fresh; t "$B" apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" && check "slide.patch styles hunks then cure.patch" "$PR/cure.patch"
fresh; t "$B" apply --cached "$PR/cure.patch" && check "cure.patch then slide.patch styles hunks" --include=src/components/sheet/styles.css "$PHONE/slide.patch"
echo "== shared files"
grep '^+++ b/' "$PR/cure.patch" | awk '{print $2}' | sort > "$IDX/mine"
for p in $PHONE/slide.patch $LEAVE/landing.patch "$IDX/leave-c55b2add5.patch" $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch; do
    grep '^+++ b/' "$p" | awk '{print $2}' | sort > "$IDX/theirs"
    echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(comm -12 "$IDX/mine" "$IDX/theirs" | tr '\n' ' ')"
done
echo "== hunks in the shared file, src/components/sheet/styles.css"
for p in "$PR/cure.patch" $PHONE/slide.patch $LEAVE/landing.patch "$IDX/leave-c55b2add5.patch"; do
    echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(awk '/^\+\+\+ b\//{f=($2=="b/src/components/sheet/styles.css")} f&&/^@@/{print $2}' "$p" | tr '\n' ' ')"
done
