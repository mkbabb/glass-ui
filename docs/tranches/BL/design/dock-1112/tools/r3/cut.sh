#!/usr/bin/env bash
# cut.sh: cuts rows/NN-*.patch (one per commit, stack3..r3; numbered as in rounds 1 and 2,
# row 11 withdrawn) and cure.patch (stack3 to r3) from trees/d1, then checks each in a
# scratch index:
#   each row alone over the base, over base + the dwell fold, and over the full stack;
#   12 on 01 over the base, the base + the fold, and the stack;
#   the rows in order give cure.patch's tree;
#   cure.patch with the fold, reduced-1121 and controls-1121 (the file on disk) in each
#   order with the fold first;
#   cure.patch reverses on the cured tree to the stack's tree.
# stack3 is the base (24cb192d1 without docs/), then the fold, reduced-1121 and
# controls-1121's round-3 cure.patch, in that order.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112
S=$D/tools/r2/scratch
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
REDUCED=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121/cure.patch
CONTROLS=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/controls-1121/cure.patch
LINGER=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger/cure.patch
mkdir -p "$S" "$D/rows"
for f in "$D"/rows/[0-9][0-9]-*.patch; do : > "$f"; done
git -C "$T" format-patch -q --no-signature --zero-commit -o "$D/rows" stack3..r3
( cd "$D/rows" && for f in 00*.patch; do
    n=$((10#${f:0:4})); [ $n -ge 11 ] && n=$((n+1))
    mv -f "$f" "$(printf %02d "$n")-${f:5}"; done )
# A row whose subject changed this round leaves its old file empty: list them.
for f in "$D"/rows/[0-9][0-9]-*.patch; do [ -s "$f" ] || echo "EMPTY (stale name) $f"; done
git -C "$T" diff --full-index stack3 r3 > "$D/cure.patch"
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
  [ -s "$r" ] || continue
  b=$(basename "$r")
  chk "${b:0:2} alone over the base" "$BASE" "$r"
  chk "${b:0:2} alone over base+fold" "$FOLD" "$r"
  chk "${b:0:2} alone over the stack" stack3 "$r"
done
for base in "$BASE" "$FOLD" stack3; do chk "12 on 01 over $base" "$base" "$D"/rows/01-*.patch "$D"/rows/12-*.patch; done
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree stack3
for r in "$D"/rows/[0-9][0-9]-*.patch; do [ -s "$r" ] && GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$r"; done
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse r3^{tree})" ] && echo "ok    the rows in order over the stack give cure.patch's tree"
c=$(shasum -a 256 "$CONTROLS" | cut -c1-12)
chk "fold, reduced, controls $c, cure.patch from the base" "$BASE" "$LINGER" "$REDUCED" "$CONTROLS" "$D/cure.patch"
chk "fold, controls $c, reduced, cure.patch from the base" "$BASE" "$LINGER" "$CONTROLS" "$REDUCED" "$D/cure.patch"
chk "fold, reduced, cure.patch, controls $c from the base" "$BASE" "$LINGER" "$REDUCED" "$D/cure.patch" "$CONTROLS"
chk "fold, controls $c, cure.patch, reduced from the base" "$BASE" "$LINGER" "$CONTROLS" "$D/cure.patch" "$REDUCED"
chk "fold, cure.patch, reduced, controls $c from the base" "$BASE" "$LINGER" "$D/cure.patch" "$REDUCED" "$CONTROLS"
chk "fold, cure.patch, controls $c, reduced from the base" "$BASE" "$LINGER" "$D/cure.patch" "$CONTROLS" "$REDUCED"
chk "cure.patch over base+fold" "$FOLD" "$D/cure.patch"
chk "cure.patch over the base without the fold" "$BASE" "$D/cure.patch"
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree r3
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached -R "$D/cure.patch" && echo "ok    cure.patch reverses on the cured tree"
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse stack3^{tree})" ] && echo "ok    the reverse gives the stack's tree"
rm -f "$IDX"
( cd "$D" && shasum -a 256 cure.patch rows/*.patch "$LINGER" "$REDUCED" "$CONTROLS" && wc -c cure.patch && git -C "$T" diff --shortstat stack3 r3 )
