#!/usr/bin/env bash
# cut.sh: cuts rows/NN-*.patch (one per commit, stack2..r2; numbered as in round 1, with
# row 11 withdrawn, the slim 12 and the LabeledSwitch row 13) and cure.patch (stack2 to
# r2) from trees/d1, then checks each in a scratch index:
#   each row alone over the base, over base + the dwell fold, and over the full stack;
#   the rows in order give cure.patch's tree;
#   cure.patch with the fold, reduced-1121 and controls-1121 in each order, against both
#   controls cures (round 2's 528fbe8a, kept as stack2's last commit, and the file now on disk);
#   cure.patch reverses on the cured tree to the stack's tree.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/tools/r2/scratch
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
REDUCED=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121/cure.patch
CONTROLS_NOW=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/controls-1121/cure.patch
LINGER=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/cure.patch
mkdir -p "$S" "$D/rows"
CONTROLS_R2="$S/controls-528fbe8a.patch"
git -C "$T" diff --full-index 9e816a4 fcf7925 > "$CONTROLS_R2"
git -C "$T" format-patch -q --no-signature --zero-commit -o "$D/rows" stack2..r2
( cd "$D/rows" && for f in 00*.patch; do
    n=$((10#${f:0:4})); [ $n -ge 11 ] && n=$((n+1))
    mv "$f" "$(printf %02d "$n")-${f:5}"; done )
git -C "$T" diff --full-index stack2 r2 > "$D/cure.patch"
IDX="$S/idx"
chk() { # chk <label> <base-commit> <patch>...
  local label="$1" base="$2"; shift 2
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$base"
  local p ok=1
  for p in "$@"; do GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$p" 2>/dev/null || { ok=0; echo "FAIL  $label at $(basename "$(dirname "$p")")/$(basename "$p")"; break; }; done
  [ $ok = 1 ] && echo "ok    $label"
  return 0
}
BASE=5dae22f FOLD=1b88678
for r in "$D"/rows/[0-9][0-9]-*.patch; do
  b=$(basename "$r")
  chk "${b:0:2} alone over the base" "$BASE" "$r"
  chk "${b:0:2} alone over base+fold" "$FOLD" "$r"
  chk "${b:0:2} alone over the stack" stack2 "$r"
done
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree stack2
for r in "$D"/rows/[0-9][0-9]-*.patch; do GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$r"; done
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse r2^{tree})" ] && echo "ok    the rows in order over the stack give cure.patch's tree"
for C in "$CONTROLS_R2" "$CONTROLS_NOW"; do
  c=$(shasum -a 256 "$C" | cut -c1-8)
  chk "fold, reduced, controls $c, cure.patch from the base" "$BASE" "$LINGER" "$REDUCED" "$C" "$D/cure.patch"
  chk "fold, controls $c, reduced, cure.patch from the base" "$BASE" "$LINGER" "$C" "$REDUCED" "$D/cure.patch"
  chk "fold, cure.patch, reduced, controls $c from the base" "$BASE" "$LINGER" "$D/cure.patch" "$REDUCED" "$C"
  chk "fold, cure.patch, controls $c, reduced from the base" "$BASE" "$LINGER" "$D/cure.patch" "$C" "$REDUCED"
done
chk "cure.patch over base+fold" "$FOLD" "$D/cure.patch"
chk "cure.patch over the base without the fold" "$BASE" "$D/cure.patch"
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree r2
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached -R "$D/cure.patch" && echo "ok    cure.patch reverses on the cured tree"
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse stack2^{tree})" ] && echo "ok    the reverse gives the stack's tree"
rm -f "$IDX"
( cd "$D" && shasum -a 256 cure.patch rows/*.patch && wc -l cure.patch )
# Row 12 edits lines row 01 writes in capsule.css: it applies on 01.
for base in stack2 "$FOLD"; do
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$base"
  GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$D"/rows/01-*.patch
  GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$D"/rows/12-*.patch && echo "ok    12 on 01 over $base"
done
rm -f "$IDX"
