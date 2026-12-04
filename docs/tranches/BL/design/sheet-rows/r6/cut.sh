#!/usr/bin/env bash
# cut.sh: round 6's three MB-08 cuts over release/11.2.0 at 908a3d985 (branches mb7, mb7o,
# mb7s of trees/sr6), and cure.patch as the cut that lands (the over-row-203 cut). Round 5's
# cuts were copied to r5/rows/ by setup.sh. Every apply is checked where LANDING says, in a
# private index over the tree's objects; no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
echo "release/11.2.0 = $(git -C "$REL" rev-parse release/11.2.0)"
OLD="$SR/r5/rows"
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do [ -f "$OLD/$f" ] || { echo "refused: $OLD/$f missing" >&2; exit 9; }; done
t "$T" diff --binary rel mb7 > "$SR/rows/mb-08.patch"
t "$T" diff --binary r203 mb7o > "$SR/rows/mb-08.over-r203.patch"
t "$T" diff --binary st mb7s > "$SR/rows/mb-08.over-surfaces.patch"
cp "$SR/rows/mb-08.over-r203.patch" "$SR/cure.patch"
for p in rows/mb-08.over-r203.patch cure.patch rows/mb-08.over-surfaces.patch rows/mb-08.patch \
         r5/rows/mb-08.over-r203.patch r5/rows/mb-08.over-surfaces.patch r5/rows/mb-08.patch; do
  echo "$(shasum -a 256 "$SR/$p" | cut -d' ' -f1) $(wc -c < "$SR/$p" | tr -d ' ') $p"
done
echo "round 5 to round 6, the changed lines of each cut (outside index and hunk lines):"
for f in mb-08.over-r203.patch mb-08.over-surfaces.patch mb-08.patch; do
  echo "  $f: $(diff <(grep -v '^index \|^@@' "$OLD/$f") <(grep -v '^index \|^@@' "$SR/rows/$f") | grep -c '^[<>]' || true) lines differ"
done
IDX="$R6/readings/.idx-cut"
check() { # check <base-ref> <expect-tree-ref> <patch...>
  local base="$1" want="$2"; shift 2
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$base"
  local p
  for p in "$@"; do
    if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$p" 2>/dev/null; then
      GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$p"
    else
      echo "  $(basename "$p") on $base: FAILS"; GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$p" 2>&1 | head -4 || true; rm -f "$IDX"; return 0
    fi
  done
  local got; got=$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)
  echo "  $base + $(for p in "$@"; do printf '%s ' "$(basename "$p")"; done)-> $got $( [ "$got" = "$(git -C "$T" rev-parse "$want^{tree}")" ] && echo "= $want" || echo "!= $want")"
  rm -f "$IDX"
}
echo "applies, over 908a3d985 (rel):"
check rel mb7o "$SU/r203.patch" "$SR/rows/mb-08.over-r203.patch"
check rel mb7o "$SU/r203.patch" "$SR/cure.patch"
check rel mb7s "$SU/r85.patch" "$SU/r67.patch" "$SU/r65.patch" "$SU/r71.patch" "$SU/r68.patch" "$SU/r203.patch" "$SU/r167.patch" "$SU/r218.patch" "$SU/r86.patch" "$SR/rows/mb-08.over-surfaces.patch"
check rel mb7 "$SR/rows/mb-08.patch"
echo "the over-row-203 cut on the head alone (it must not land there):"
rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree rel
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$SR/cure.patch" 2>&1 | head -3 | sed 's/^/  /' || true
rm -f "$IDX"
echo "the plain cut over row 203, and the stack's cut on the head (neither must apply there):"
rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree r203
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$SR/rows/mb-08.patch" 2>&1 | head -2 | sed 's/^/  r203: /' || true
rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree rel
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$SR/rows/mb-08.over-surfaces.patch" 2>&1 | head -2 | sed 's/^/  rel: /' || true
rm -f "$IDX"
echo "the surfaces patches read: $(for r in 85 67 65 71 68 203 167 218 86; do printf 'r%s %s  ' $r "$(shasum -a 256 "$SU/r$r.patch" | cut -c1-8)"; done)"
