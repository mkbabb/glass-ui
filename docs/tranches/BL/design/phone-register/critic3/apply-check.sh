#!/usr/bin/env bash
# apply-check.sh: round 3 critic's git apply --check of the lane's patches on trees/critic3-base,
# and of the patches it must stack with, through a throwaway index (no tree's files change).
set -euo pipefail
PR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register
B=$PR/trees/critic3-base
[ -d "$B/.git" ] && [ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ]
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
PHONE=$BL/audit/phone-scroll; LEAVE=$BL/design/repin-leave
IDX=$(mktemp -d "$PR/critic3/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
g() { git -C "$B" "$@"; }
fresh() { g read-tree HEAD; }
check() { local l="$1"; shift; if g apply --cached --check "$@" 2>"$IDX/err"; then echo "ok    $l"; else echo "FAIL  $l: $(head -2 "$IDX/err" | tr '\n' ' ')"; fi; }
stack() { fresh; if g apply --cached "$1" 2>"$IDX/err"; then check "$(basename "$1") then $(basename "$2")" "$2"; else echo "n/a   $(basename "$1") does not apply first: $(head -1 "$IDX/err")"; fi; }
echo "== base: $(g log -1 --format=%s)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do fresh; check "$(basename "$p") $(shasum -a 256 "$p" | cut -c1-12)" "$p"; done
echo "== rows together vs cure.patch"
fresh; for p in "$PR"/rows/*.patch; do g apply --cached "$p"; done; g diff --cached HEAD > "$IDX/rows.diff"
fresh; g apply --cached "$PR/cure.patch"; g diff --cached HEAD > "$IDX/cure.diff"
cmp -s "$IDX/rows.diff" "$IDX/cure.diff" && echo "ok    rows together = cure.patch (tree diff)" || echo "FAIL  rows together differ"
echo "== rows pairwise"
for a in "$PR"/rows/*.patch; do for b in "$PR"/rows/*.patch; do [ "$a" = "$b" ] && continue; stack "$a" "$b"; done; done
echo "== siblings"
git -C /Users/mkbabb/Programming/.glass-release-1112 show --format= c55b2add5 -- src tests README.md > "$IDX/leave-c55b2add5.patch"
for p in "$LEAVE/landing.patch" "$IDX/leave-c55b2add5.patch" "$PHONE/slide.patch"; do
  fresh; check "fwd $(basename "$p") $(shasum -a 256 "$p" | cut -c1-12)" "$p"
done
for p in "$LEAVE/landing.patch" "$IDX/leave-c55b2add5.patch"; do
  stack "$p" "$PR/cure.patch"; stack "$PR/cure.patch" "$p"
  for r in "$PR"/rows/*.patch; do stack "$p" "$r"; done
done
echo "== slide.patch styles hunks"
fresh; g apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" && check "slide styles then cure" "$PR/cure.patch"
fresh; g apply --cached "$PR/cure.patch" && check "cure then slide styles" --include=src/components/sheet/styles.css "$PHONE/slide.patch"
echo "== slide.patch, leave fix and cure, three together"
fresh; g apply --cached "$IDX/leave-c55b2add5.patch" && g apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" 2>"$IDX/err" && check "leave + slide styles then cure" "$PR/cure.patch" || echo "n/a leave then slide styles: $(head -1 "$IDX/err")"
echo "== hunks in sheet/styles.css"
for p in "$PR/cure.patch" "$PHONE/slide.patch" "$LEAVE/landing.patch" "$IDX/leave-c55b2add5.patch"; do
  echo "$(basename "$p"): $(awk '/^\+\+\+ b\//{f=($2=="b/src/components/sheet/styles.css")} f&&/^@@/{print $2, $3}' "$p" | tr '\n' ' ')"
done
echo "== files of cure.patch shared"
grep '^+++ b/' "$PR/cure.patch" | awk '{print $2}' | sort -u > "$IDX/mine"
for p in "$PHONE/slide.patch" "$LEAVE/landing.patch" "$IDX/leave-c55b2add5.patch"; do
  grep '^+++ b/' "$p" | awk '{print $2}' | sort -u > "$IDX/theirs"
  echo "$(basename "$p"): $(comm -12 "$IDX/mine" "$IDX/theirs" | tr '\n' ' ')"
done
