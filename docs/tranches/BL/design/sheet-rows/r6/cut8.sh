#!/usr/bin/env bash
# cut8.sh: MB-08 over release/11.2.0 as it stands after the surfaces lane's nine landed
# (b172fbfed, branch rel4), from branch mb8: rows/mb-08.patch and cure.patch. The cuts this
# round wrote over 908a3d985 (cut.sh) move to r6/rows/908a3d985/. Each apply is checked in a
# private index; no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
echo "release/11.2.0 = $(git -C "$REL" rev-parse release/11.2.0) (ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -c1-40))"
OLD="$R6/rows/908a3d985"; mkdir -p "$OLD"
for f in mb-08.patch mb-08.over-r203.patch mb-08.over-surfaces.patch; do
  [ -f "$SR/rows/$f" ] && mv "$SR/rows/$f" "$OLD/$f"
done
t "$T" diff --binary rel4 mb8 > "$SR/rows/mb-08.patch"
cp "$SR/rows/mb-08.patch" "$SR/cure.patch"
for p in rows/mb-08.patch cure.patch r6/rows/908a3d985/mb-08.over-surfaces.patch r6/rows/908a3d985/mb-08.over-r203.patch r6/rows/908a3d985/mb-08.patch; do
  echo "$(shasum -a 256 "$SR/$p" | cut -d' ' -f1) $(wc -c < "$SR/$p" | tr -d ' ') $p"
done
cmp -s "$SR/rows/mb-08.patch" "$OLD/mb-08.over-surfaces.patch" && echo "rows/mb-08.patch is byte for byte the over-surfaces cut over 908a3d985" || echo "rows/mb-08.patch DIFFERS from the over-surfaces cut"
IDX="$R6/readings/.idx-cut8"
check() { # check <base-ref> <expect-tree-ref> <patch>
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$1"
  if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$3" 2>/dev/null; then
    local got; got=$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)
    echo "  $1 + $(basename "$3") -> $got $( [ "$got" = "$(git -C "$T" rev-parse "$2^{tree}")" ] && echo "= $2" || echo "!= $2")"
  else echo "  $(basename "$3") on $1: FAILS"; GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$3" 2>&1 | head -3 || true; fi
  rm -f "$IDX"
}
echo "applies on the head (rel4):"
check rel4 mb8 "$SR/cure.patch"
check rel4 mb8 "$SR/rows/mb-08.patch"
echo "the old cuts on the head (none should apply):"
for p in "$OLD/mb-08.over-r203.patch" "$OLD/mb-08.patch" "$SR/r5/rows/mb-08.over-r203.patch"; do
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree rel4
  echo "  $(basename "$(dirname "$p")")/$(basename "$p"): $(GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$p" 2>&1 | head -1 || true)"
  rm -f "$IDX"
done
echo "round 6's change over round 5's cut on the head (mb5h..mb8) = mbo..mb7o:"
diff <(t "$T" diff mbo mb7o | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)') <(t "$T" diff mb5h mb8 | grep -E '^[-+]' | grep -vE '^(\+\+\+|---)') >/dev/null && echo "  the same changed lines" || echo "  DIFFERS"
