#!/usr/bin/env bash
# cut.sh: cuts rows/NN-*.patch (one per commit, h1121..r4; numbered as in rounds 1 to 3,
# row 11 withdrawn) and cure.patch (h1121 to r4) from trees/d1, then checks each in a
# scratch index (no work tree written):
#   each row alone over v11.2.0, over v11.2.0 with the dwell fold as landed (fold1121),
#   and over release/11.2.1's head (h1121);
#   12 on 01 over each of the three;
#   the rows in order over h1121 give cure.patch's tree;
#   cure.patch over h1121, over fold1121, and over v11.2.0 without the fold;
#   cure.patch reverses on the cured tree to h1121's tree;
#   with rings-1121's cure.patch, in both orders, over h1121;
#   with capsule-fission's cure-over-1121.patch, in both orders, over h1121, and which
#   rows apply over h1121 with capsule-fission's patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
D=$L/dock-1112
T=$D/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
RINGS=$L/rings-1121/cure.patch
FISSION=$L/capsule-fission/cure-over-1121.patch
mkdir -p "$D/rows"
for f in "$D"/rows/[0-9][0-9]-*.patch; do : > "$f"; done
git -C "$T" format-patch -q --no-signature --zero-commit -o "$D/rows" h1121..r4
( cd "$D/rows" && for f in 00*.patch; do
    n=$((10#${f:0:4})); [ $n -ge 11 ] && n=$((n+1))
    mv -f "$f" "$(printf %02d "$n")-${f:5}"; done )
for f in "$D"/rows/[0-9][0-9]-*.patch; do [ -s "$f" ] || echo "EMPTY (stale name) $f"; done
git -C "$T" diff --full-index h1121 r4 > "$D/cure.patch"
IDX=$(mktemp "${TMPDIR:-/tmp}/cutidx.XXXXXX"); trap 'rm -f "$IDX"' EXIT
chk() { # chk <label> <base-commit> <patch>...
  local label="$1" base="$2"; shift 2
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$base"
  local p ok=1
  for p in "$@"; do GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$p" 2>/dev/null || { ok=0; echo "FAIL  $label at $(basename "$(dirname "$p")")/$(basename "$p")"; break; }; done
  [ $ok = 1 ] && echo "ok    $label"
  return 0
}
for r in "$D"/rows/[0-9][0-9]-*.patch; do
  [ -s "$r" ] || continue
  b=$(basename "$r")
  chk "${b:0:2} alone over v11.2.0" v1120 "$r"
  chk "${b:0:2} alone over v11.2.0 with the fold" fold1121 "$r"
  chk "${b:0:2} alone over release/11.2.1" h1121 "$r"
  chk "${b:0:2} alone over release/11.2.1 with capsule-fission" h1121 "$FISSION" "$r"
done
for base in v1120 fold1121 h1121; do chk "12 on 01 over $base" "$base" "$D"/rows/01-*.patch "$D"/rows/12-*.patch; done
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree h1121
for r in "$D"/rows/[0-9][0-9]-*.patch; do [ -s "$r" ] && GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$r"; done
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse r4^{tree})" ] && echo "ok    the rows in order over release/11.2.1 give cure.patch's tree"
chk "cure.patch over release/11.2.1" h1121 "$D/cure.patch"
chk "cure.patch over v11.2.0 with the fold" fold1121 "$D/cure.patch"
chk "cure.patch over v11.2.0 without the fold" v1120 "$D/cure.patch"
chk "rings, then cure.patch" h1121 "$RINGS" "$D/cure.patch"
chk "cure.patch, then rings" h1121 "$D/cure.patch" "$RINGS"
chk "capsule-fission, then cure.patch" h1121 "$FISSION" "$D/cure.patch"
chk "cure.patch, then capsule-fission" h1121 "$D/cure.patch" "$FISSION"
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree r4
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached -R "$D/cure.patch" && echo "ok    cure.patch reverses on the cured tree"
[ "$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)" = "$(git -C "$T" rev-parse h1121^{tree})" ] && echo "ok    the reverse gives release/11.2.1's tree"
( cd "$D" && shasum -a 256 cure.patch rows/*.patch "$RINGS" "$FISSION" && wc -c cure.patch && git -C "$T" diff --shortstat h1121 r4 )
