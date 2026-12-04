#!/usr/bin/env bash
# cut5.sh: the three MB-08 cuts over release/11.2.0 at 237e9fa69 (branches mb5, mb5o, mb5s of
# trees/sr4, from head237.sh). The cuts over 49cc730ea move to rows/49cc730ea/. Each new cut is
# checked where LANDING says, in a private index over the tree's objects; the plain cut and the
# old ones also against the release checkout's own 237e9fa69, --check only (nothing written there).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
OLDD="$SR/rows/49cc730ea"; mkdir -p "$OLDD"
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do
  [ -f "$OLDD/$f" ] || mv "$SR/rows/$f" "$OLDD/$f"
done
t "$T" diff --binary rel2 mb5 > "$SR/rows/mb-08.patch"
t "$T" diff --binary r2032 mb5o > "$SR/rows/mb-08.over-r203.patch"
t "$T" diff --binary st3 mb5s > "$SR/rows/mb-08.over-surfaces.patch"
cp "$SR/rows/mb-08.patch" "$SR/cure.patch"
for p in rows/mb-08.patch rows/mb-08.over-r203.patch rows/mb-08.over-surfaces.patch cure.patch \
         rows/49cc730ea/mb-08.patch rows/49cc730ea/mb-08.over-r203.patch rows/49cc730ea/mb-08.over-surfaces.patch; do
  echo "$(shasum -a 256 "$SR/$p" | cut -d' ' -f1) $(wc -c < "$SR/$p" | tr -d ' ') $p"
done
echo "what changed in each cut (old > new), outside the index lines:"
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do
  echo "  $f:"; diff <(grep -v '^index ' "$OLDD/$f") <(grep -v '^index ' "$SR/rows/$f") | sed 's/^/    /' || true
done
IDX="$R4/readings/.idx-cut5"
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
echo "applies, over 237e9fa69 (rel2):"
check rel2 mb5 "$SR/rows/mb-08.patch"
check rel2 mb5 "$SR/cure.patch"
check rel2 mb5o "$SU/r203.patch" "$SR/rows/mb-08.over-r203.patch"
check rel2 mb5s "$SU/r85.patch" "$SU/r67.patch" "$SU/r65.patch" "$SU/r71.patch" "$SU/r68.patch" "$SU/r203.patch" "$SU/r167.patch" "$SU/r218.patch" "$SU/r86.patch" "$SR/rows/mb-08.over-surfaces.patch"
echo "applies, the old cuts over 49cc730ea (rel):"
check rel mb4 "$OLDD/mb-08.patch"
check rel mb4o "$SU/r203.patch" "$OLDD/mb-08.over-r203.patch"
check rel mb4s2 "$SU/r85.patch" "$SU/r67.patch" "$SU/r65.patch" "$SU/r71.patch" "$SU/r68.patch" "$SU/r203.patch" "$SU/r167.patch" "$SU/r218.patch" "$SU/r86.patch" "$OLDD/mb-08.over-surfaces.patch"
echo "the release checkout's own 237e9fa69, --check only:"
RIDX="$R4/readings/.idx-rel"; rm -f "$RIDX"
GIT_INDEX_FILE="$RIDX" git -C "$REL" read-tree 237e9fa69c623a82a0dc0c17b86b02715cbc8818
for p in "$SR/rows/mb-08.patch" "$SR/cure.patch" "$OLDD/mb-08.patch"; do
  if GIT_INDEX_FILE="$RIDX" git -C "$REL" apply --cached --check "$p" 2>/dev/null; then echo "  ${p#$SR/}: applies"
  else echo "  ${p#$SR/}: does not apply ($(GIT_INDEX_FILE="$RIDX" git -C "$REL" apply --cached --check "$p" 2>&1 | head -1))"; fi
done
rm -f "$RIDX"
echo "the surfaces patches read: $(for r in 85 67 65 71 68 203 167 218 86; do printf 'r%s %s  ' $r "$(shasum -a 256 "$SU/r$r.patch" | cut -c1-8)"; done)"
