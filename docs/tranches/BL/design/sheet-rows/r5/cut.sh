#!/usr/bin/env bash
# cut.sh: round 5's three MB-08 cuts over release/11.2.0 at 908a3d985 (branches mb6, mb6o,
# mb6s of trees/sr5), and cure.patch as the cut that lands (the over-row-203 cut). Round 4's
# cuts move to r4/rows/ (its cuts over 49cc730ea to r4/rows/49cc730ea/). Every apply is checked
# where LANDING says, in a private index over the tree's objects; no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r5/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
OLD="$SR/r4/rows"; mkdir -p "$OLD"
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do
  [ -f "$OLD/$f" ] || cp "$SR/rows/$f" "$OLD/$f"
done
if [ -d "$SR/rows/49cc730ea" ] && [ ! -e "$OLD/49cc730ea" ]; then mv "$SR/rows/49cc730ea" "$OLD/49cc730ea"; fi
t "$T" diff --binary rel mb6 > "$SR/rows/mb-08.patch"
t "$T" diff --binary r203 mb6o > "$SR/rows/mb-08.over-r203.patch"
t "$T" diff --binary st mb6s > "$SR/rows/mb-08.over-surfaces.patch"
cp "$SR/rows/mb-08.over-r203.patch" "$SR/cure.patch"
for p in rows/mb-08.over-r203.patch cure.patch rows/mb-08.over-surfaces.patch rows/mb-08.patch \
         r4/rows/mb-08.over-r203.patch r4/rows/mb-08.over-surfaces.patch r4/rows/mb-08.patch; do
  echo "$(shasum -a 256 "$SR/$p" | cut -d' ' -f1) $(wc -c < "$SR/$p" | tr -d ' ') $p"
done
echo "round 4 to round 5, the changed lines of each cut (outside index lines):"
for f in mb-08.over-r203.patch mb-08.over-surfaces.patch mb-08.patch; do
  echo "  $f: $(diff <(grep -v '^index \|^@@' "$OLD/$f") <(grep -v '^index \|^@@' "$SR/rows/$f") | grep -c '^[<>]' || true) lines differ"
done
IDX="$R5/readings/.idx-cut"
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
check rel mb6o "$SU/r203.patch" "$SR/rows/mb-08.over-r203.patch"
check rel mb6o "$SU/r203.patch" "$SR/cure.patch"
check rel mb6s "$SU/r85.patch" "$SU/r67.patch" "$SU/r65.patch" "$SU/r71.patch" "$SU/r68.patch" "$SU/r203.patch" "$SU/r167.patch" "$SU/r218.patch" "$SU/r86.patch" "$SR/rows/mb-08.over-surfaces.patch"
check rel mb6 "$SR/rows/mb-08.patch"
echo "the over-row-203 cut on the head alone (it must not land there):"
rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree rel
GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$SR/cure.patch" 2>&1 | head -3 | sed 's/^/  /' || true
rm -f "$IDX"
echo "the surfaces patches read: $(for r in 85 67 65 71 68 203 167 218 86; do printf 'r%s %s  ' $r "$(shasum -a 256 "$SU/r$r.patch" | cut -c1-8)"; done)"
