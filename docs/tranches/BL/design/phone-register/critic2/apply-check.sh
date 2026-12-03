#!/usr/bin/env bash
# apply-check.sh: round 2 critic's git apply --check of the lane's patches on trees/critic2-base
# through a throwaway index, so the tree's files never change.
set -euo pipefail
PR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register
B=$PR/trees/critic2-base
[ -d "$B/.git" ] && [ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ]
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
PHONE=$BL/audit/phone-scroll; FRAMES=$BL/design/dock-frames; LEAVE=$BL/design/repin-leave
IDX=$(mktemp -d "$PR/critic2/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
g() { git -C "$B" "$@"; }
fresh() { g read-tree HEAD; }
check() { local l="$1"; shift; if g apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $l"; else echo "FAIL  $l: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi; }
stack() { fresh; if g apply --cached "$1" 2>"$IDX/err"; then check "$(basename "$(dirname "$1")")/$(basename "$1") then $(basename "$2")" "$2"; else echo "n/a   $(basename "$(dirname "$1")")/$(basename "$1") does not apply first: $(head -1 "$IDX/err")"; fi; }
echo "== base: $(g log -1 --format=%s)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh; check "$(basename "$p")" "$p"; done
echo "== rows together vs cure.patch"
fresh; for p in "$PR"/rows/*.patch; do g apply --cached "$p"; done
g diff --cached HEAD > "$IDX/rows.diff"
fresh; g apply --cached "$PR/cure.patch"; g diff --cached HEAD > "$IDX/cure.diff"
cmp -s "$IDX/rows.diff" "$IDX/cure.diff" && echo "ok    rows together = cure.patch (tree diff)" || echo "FAIL  rows together differ from cure.patch"
cat "$PR"/rows/*.patch | cmp -s - "$PR/cure.patch" && echo "ok    rows concatenated = cure.patch bytes" || echo "note  rows concatenated differ in bytes from cure.patch"
echo "== siblings alone, forward and reverse"
for p in $PHONE/cure.patch $PHONE/landing-1112.patch $PHONE/slide.patch $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch $LEAVE/landing.patch $LEAVE/cure.patch; do
  fresh; check "fwd $(basename "$(dirname "$p")")/$(basename "$p") $(shasum -a 256 "$p" | cut -c1-12)" "$p"
  fresh; check "rev $(basename "$(dirname "$p")")/$(basename "$p")" -R "$p"
done
echo "== stacked, both orders"
for p in $LEAVE/landing.patch $LEAVE/cure.patch $PHONE/slide.patch $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch; do
  stack "$p" "$PR/cure.patch"; stack "$PR/cure.patch" "$p"
  for r in "$PR"/rows/*.patch; do stack "$p" "$r"; done
done
echo "== the leave fix as landed on release/11.1.2 (c55b2add5)"
git -C /Users/mkbabb/Programming/.glass-release-1112 show --format= c55b2add5 -- src tests README.md > "$IDX/leave.patch"
stack "$IDX/leave.patch" "$PR/cure.patch"; stack "$PR/cure.patch" "$IDX/leave.patch"
echo "== slide.patch styles hunks alone"
fresh; g apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" && check "slide styles then cure" "$PR/cure.patch"
fresh; g apply --cached "$PR/cure.patch" && check "cure then slide styles" --include=src/components/sheet/styles.css "$PHONE/slide.patch"
echo "== shared files with cure.patch"
grep '^+++ b/' "$PR/cure.patch" | awk '{print $2}' | sort -u > "$IDX/mine"
for p in $PHONE/slide.patch $LEAVE/landing.patch $LEAVE/cure.patch "$IDX/leave.patch" $FRAMES/cure-11.1.2.patch $FRAMES/cure-release-11.1.2.patch; do
  grep '^+++ b/' "$p" | awk '{print $2}' | sort -u > "$IDX/theirs"
  echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(comm -12 "$IDX/mine" "$IDX/theirs" | tr '\n' ' ')"
done
echo "== hunks in sheet/styles.css"
for p in "$PR/cure.patch" $PHONE/slide.patch $LEAVE/landing.patch $LEAVE/cure.patch "$IDX/leave.patch"; do
  echo "$(basename "$(dirname "$p")")/$(basename "$p"): $(awk '/^\+\+\+ b\//{f=($2=="b/src/components/sheet/styles.css")} f&&/^@@/{print $2, $3}' "$p" | tr '\n' ' ')"
done
