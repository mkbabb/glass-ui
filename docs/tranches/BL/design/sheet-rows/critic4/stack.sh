#!/usr/bin/env bash
# stack.sh: apply checks in a private index over trees/critic4's objects (no tree file is
# touched): the dock-rail rows and the ports-1112 sheet rows on rel, mb and mbo; each
# surfaces patch on mb and on mbo; row 203 re-cut over MB-08 (r3) on mb; the trees of the
# two orders compared.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic4/lib.sh"
DR="$BL/design/dock-rail"; PT="$BL/design/ports-1112/patches"
IDX="$C4/readings/.idx"; rm -f "$IDX"
chk() { # chk <branch> <patch> [-3|-R]
  local b="$1" p="$2" f="${3:-}"
  GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$b"
  if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check $f "$p" 2>/tmp/.c4err.$$; then r=ok; else r="FAILS: $(head -2 /tmp/.c4err.$$ | tr '\n' ' ')"; fi
  rm -f /tmp/.c4err.$$
  echo "$b ${f:-plain} $(basename "$p") ($(shasum -a 256 "$p" | cut -c1-8)): $r"
}
for b in rel mb mbo; do
  for p in "$DR/rows/GM-12.patch" "$DR/cure.patch"; do chk $b "$p"; done
  for p in "$DR/rows/GM-4b.patch" "$DR/rows/GM-5.patch" "$DR/rows/GM-8.patch"; do chk $b "$p" -R; done
  for p in "$PT/49-sheet-slider-keeps-drag.patch" "$PT/55-sheet-close-whole-face.patch" "$PT/56-sheet-option-tap-picks.patch"; do chk $b "$p"; chk $b "$p" -R; done
done
for b in mb mbo; do
  for r in 85 67 65 71 68 203 167 218 86 64c; do chk $b "$SU/r$r.patch"; done
done
chk rel "$PR" -R; chk mbo "$PR" -R
chk mb "$SR/r3/rows/r203.over-mb-08.patch"
# the two orders meet in one tree?
GIT_INDEX_FILE="$IDX" git -C "$T" read-tree mb
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$SR/r3/rows/r203.over-mb-08.patch"
a=$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree); b=$(git -C "$T" rev-parse 'mbo^{tree}')
echo "mb + r203.over-mb-08 tree $a; mbo tree $b: $([ "$a" = "$b" ] && echo SAME || echo DIFFER)"
rm -f "$IDX"
