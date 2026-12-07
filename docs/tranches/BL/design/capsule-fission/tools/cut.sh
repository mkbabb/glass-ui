#!/usr/bin/env bash
# cut.sh: cuts rows/NN-*.patch (one per commit, base..r1) and cure.patch (base to r1) from
# trees/c1, then checks in a scratch index how they stack with the patches beside them:
#   each row alone over the base; the rows in order give cure.patch's tree;
#   cure.patch with the dwell fold (dock-linger), in both orders;
#   cure.patch with the fold, reduced-1121 and controls-1121 (dock-1112's stack);
#   each dock-1112 row over the stack with this cure, and this cure over the stack with
#   each dock-1112 row; dock-1112's cure.patch and this one, in both orders;
#   cure.patch reverses on the cured tree to the base.
# The base is release/11.2.0 at 24cb192d1 without docs/; its tree is the same as
# dock-1112's base (6b9a985c7079).
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
T=$L/trees/c1
S=/private/tmp/claude-504/s/988127592248/scratchpad
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
FOLD=$B/dock-linger/cure.patch
REDUCED=$B/reduced-1121/cure.patch
CONTROLS=$B/controls-1121/cure.patch
DOCK=$B/dock-1112/cure.patch
mkdir -p "$L/rows"
rm -f "$L"/rows/[0-9][0-9]-*.patch
git -C "$T" format-patch -q --no-signature --zero-commit -o "$L/rows" base..r1
( cd "$L/rows" && for f in 00*.patch; do mv -f "$f" "${f:2}"; done )
git -C "$T" diff --full-index base r1 > "$L/cure.patch"
IDX="$S/capsule-idx"
chk() { # chk <label> <patch>...: from the base
  local label="$1"; shift
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree base
  local p ok=1
  for p in "$@"; do GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$p" 2>/dev/null || { ok=0; echo "FAIL  $label (at $(basename "$(dirname "$p")")/$(basename "$p"))"; break; }; done
  [ $ok = 1 ] && echo "ok    $label"
  return 0
}
for r in "$L"/rows/[0-9][0-9]-*.patch; do chk "row ${r##*/rows/} alone over the base" "$r"; done
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree base
for r in "$L"/rows/[0-9][0-9]-*.patch; do GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$r"; done
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse 'r1^{tree}')" ] && echo "ok    the rows in order give cure.patch's tree"
chk "fold, then cure.patch" "$FOLD" "$L/cure.patch"
chk "cure.patch, then fold" "$L/cure.patch" "$FOLD"
chk "fold, reduced, controls, then cure.patch" "$FOLD" "$REDUCED" "$CONTROLS" "$L/cure.patch"
chk "cure.patch, then fold, reduced, controls" "$L/cure.patch" "$FOLD" "$REDUCED" "$CONTROLS"
chk "fold, cure.patch, reduced, controls" "$FOLD" "$L/cure.patch" "$REDUCED" "$CONTROLS"
for r in "$B"/dock-1112/rows/[0-9][0-9]-*.patch; do
  n=$(basename "$r" | cut -c1-2)
  chk "dock-1112 row $n over the stack and this cure" "$FOLD" "$REDUCED" "$CONTROLS" "$L/cure.patch" "$r"
  chk "this cure over the stack and dock-1112 row $n" "$FOLD" "$REDUCED" "$CONTROLS" "$r" "$L/cure.patch"
done
chk "dock-1112 cure.patch, then this cure" "$FOLD" "$REDUCED" "$CONTROLS" "$DOCK" "$L/cure.patch"
chk "this cure, then dock-1112 cure.patch" "$FOLD" "$REDUCED" "$CONTROLS" "$L/cure.patch" "$DOCK"
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree r1
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached -R "$L/cure.patch" && echo "ok    cure.patch reverses on the cured tree"
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse 'base^{tree}')" ] && echo "ok    the reverse gives the base's tree"
rm -f "$IDX"
( cd "$L" && shasum -a 256 cure.patch rows/*.patch "$FOLD" "$REDUCED" "$CONTROLS" "$DOCK" && wc -c cure.patch && git -C "$T" diff --shortstat base r1 )
