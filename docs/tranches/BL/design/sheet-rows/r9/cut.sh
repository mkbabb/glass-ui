#!/usr/bin/env bash
# cut.sh: MB-08 over release/11.2.0 as it stands (branch rel), from branch mb9: rows/mb-08.patch
# and cure.patch. Round 6's cut was kept as r6/rows/b172fbfed/mb-08.patch by setup.sh. Each apply
# is checked in a private index inside the tree's own .git; no tree's files are touched.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
echo "release/11.2.0 = $(git -C "$REL" rev-parse release/11.2.0) (ls-remote $(git -C "$REL" ls-remote origin refs/heads/release/11.2.0 | cut -c1-40))"
[ -f "$R9/../r6/rows/b172fbfed/mb-08.patch" ] || { echo "refused: round 6's cut is not kept" >&2; exit 9; }
t "$T" diff --binary rel mb9 > "$SR/rows/mb-08.patch"
cp "$SR/rows/mb-08.patch" "$SR/cure.patch"
for p in rows/mb-08.patch cure.patch r6/rows/b172fbfed/mb-08.patch; do
  echo "$(shasum -a 256 "$SR/$p" | cut -d' ' -f1) $(wc -c < "$SR/$p" | tr -d ' ') $p"
done
IDX="$T/.git/idx-cut9"
check() { # check <base-ref> <expect-tree-ref> <patch>
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"
  if GIT_INDEX_FILE="$IDX" t "$T" apply --cached "$3" 2>/dev/null; then
    local got; got=$(GIT_INDEX_FILE="$IDX" t "$T" write-tree)
    echo "  $1 + ${3#$SR/} -> $got $( [ "$got" = "$(t "$T" rev-parse "$2^{tree}")" ] && echo "= $2" || echo "!= $2")"
  else echo "  ${3#$SR/} on $1: FAILS"; GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check "$3" 2>&1 | head -3 || true; fi
  rm -f "$IDX"
}
echo "applies on the head (rel):"
check rel mb9 "$SR/cure.patch"
check rel mb9 "$SR/rows/mb-08.patch"
check rel mb "$SR/r6/rows/b172fbfed/mb-08.patch"
echo "round 9's change alone (mb..mb9):"
t "$T" diff --stat mb mb9 | cat
