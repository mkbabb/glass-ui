#!/usr/bin/env bash
# cut.sh: cuts rows/NN-*.patch (one per row commit, stack..r1-rows) and cure.patch
# (stack to r1-rows) from trees/d1, then checks each in a scratch index:
#   alone over the base + the dwell fold (1b88678), alone over the full stack,
#   cure.patch over base + fold then reduced-1121 and controls-1121 on top, and
#   cure.patch reversing on the stack + cure.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
REDUCED=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121/cure.patch
CONTROLS=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/controls-1121/cure.patch
LINGER=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/cure.patch
mkdir -p "$D/rows"
git -C "$T" format-patch -q --no-signature --zero-commit -o "$D/rows" stack..r1-rows
( cd "$D/rows" && for f in 0*.patch; do n=$(echo "$f" | sed -E 's/^0+([0-9]{2})-/\1-/'); [ "$f" = "$n" ] || mv "$f" "$n"; done )
git -C "$T" diff --full-index stack r1-rows > "$D/cure.patch"
IDX=$(mktemp "${TMPDIR:-/tmp}/idx.XXXXXX"); trap 'rm -f "$IDX"' EXIT
chk() { # chk <label> <base-commit> <patch>...
  local label="$1" base="$2"; shift 2
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$base"
  local p ok=1
  for p in "$@"; do GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$p" 2>/dev/null || { ok=0; echo "FAIL  $label at $(basename "$p")"; break; }; done
  [ $ok = 1 ] && echo "ok    $label"
  return 0
}
BASE=$(git -C "$T" rev-list --max-parents=0 HEAD)
FOLD=$(git -C "$T" rev-parse "$BASE"~0)
FOLD=$(git -C "$T" log --format=%H --grep='dock-linger' -1 stack)
for r in "$D"/rows/[0-9][0-9]-*.patch; do
  chk "$(basename "$r") alone over base+fold" "$FOLD" "$r"
  chk "$(basename "$r") alone over the stack" stack "$r"
  chk "$(basename "$r") alone over the base" "$BASE" "$r"
done
chk "cure.patch over base+fold" "$FOLD" "$D/cure.patch"
chk "cure.patch over base+fold, then reduced, then controls" "$FOLD" "$D/cure.patch" "$REDUCED" "$CONTROLS"
chk "cure.patch over base+fold, then controls, then reduced" "$FOLD" "$D/cure.patch" "$CONTROLS" "$REDUCED"
chk "fold, reduced, controls, cure.patch from the base" "$BASE" "$LINGER" "$REDUCED" "$CONTROLS" "$D/cure.patch"
chk "cure.patch over the base without the fold" "$BASE" "$D/cure.patch"
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree r1-rows
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached -R "$D/cure.patch" && echo "ok    cure.patch reverses on the cured tree"
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse stack^{tree})" ] && echo "ok    the reverse gives the stack's tree"
( cd "$D" && shasum -a 256 cure.patch rows/*.patch )
