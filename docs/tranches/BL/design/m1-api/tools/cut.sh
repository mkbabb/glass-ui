#!/usr/bin/env bash
# cut.sh: one patch per row (stack..rows in trees/r1; round 2: stack is release/11.2.1, base2 is v11.2.0) into rows/, the combined cure.patch, their sha256,
# and apply checks against temporary indexes (the tree's working files are never touched).
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
rm -f "$D"/rows/*.patch
n=0
for c in $(git -C "$T" rev-list --reverse stack..rows); do
  n=$((n+1))
  key=$(git -C "$T" log -1 --format=%s "$c" | sed -E 's/^([A-Za-z0-9-]+( [0-9]+)?).*/\1/; s/ /-/')
  git -C "$T" format-patch -q --stdout -1 "$c" > "$D/rows/$(printf %02d $n)-$key.patch"
done
git -C "$T" diff --binary stack rows > "$D/cure.patch"
( cd "$D" && shasum -a 256 rows/*.patch cure.patch ) > "$D/rows/SHA256SUMS"
check() { # label, base commit, patches...
  local label=$1 base=$2; shift 2
  local idx; idx=/private/tmp/claude-504/s/988127592248/scratchpad/cut-idx
  GIT_INDEX_FILE=$idx git -C "$T" read-tree "$base"
  local ok=1
  for p in "$@"; do
    GIT_INDEX_FILE=$idx git -C "$T" apply --cached "$p" 2>/dev/null || { echo "  $label: FAILS at $(basename "$p")"; ok=0; break; }
  done
  if [ $ok = 1 ]; then echo "  $label: applies"; fi
}
echo "the rows in order, over the stack:"; check "rows over stack" stack "$D"/rows/*.patch
echo "cure.patch over the stack:"; check "cure over stack" stack "$D/cure.patch"
echo "cure.patch over the bare base, v11.2.0 (no 11.2.1 rows):"; check "cure over base" base2 "$D/cure.patch"
echo "each row alone over the stack:"
for p in "$D"/rows/*.patch; do check "$(basename "$p" .patch)" stack "$p"; done
