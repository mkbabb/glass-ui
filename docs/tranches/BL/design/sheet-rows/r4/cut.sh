#!/usr/bin/env bash
# cut.sh: writes round 4's patches from trees/sr4 into rows/ and cure.patch, then checks each
# applies where LANDING says, in a private index over the tree's objects (no tree's files touched).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r4/lib.sh"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
date '+%F %T'
mkdir -p "$SR/rows"
t "$T" diff --binary rel mb4 > "$SR/rows/mb-08.patch"
t "$T" diff --binary r203 mb4o > "$SR/rows/mb-08.over-r203.patch"
t "$T" diff --binary st mb4s > "$SR/rows/mb-08.over-surfaces.patch"
cp "$SR/rows/mb-08.patch" "$SR/cure.patch"
for p in rows/mb-08.patch rows/mb-08.over-r203.patch rows/mb-08.over-surfaces.patch cure.patch; do
  echo "$(shasum -a 256 "$SR/$p" | cut -d' ' -f1) $(wc -c < "$SR/$p" | tr -d ' ') $p"
done
IDX="$R4/readings/.idx-cut"
check() { # check <base-ref> <expect-tree-ref> <patch...>
  local base="$1" want="$2"; shift 2
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" git -C "$T" read-tree "$base"
  local p
  for p in "$@"; do
    if GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$p" 2>/dev/null; then
      GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached "$p"
    else
      echo "  $(basename "$p") on $base: FAILS"; GIT_INDEX_FILE="$IDX" git -C "$T" apply --cached --check "$p" 2>&1 | head -4; rm -f "$IDX"; return 0
    fi
  done
  local got; got=$(GIT_INDEX_FILE="$IDX" git -C "$T" write-tree)
  echo "  $base + $(for p in "$@"; do printf '%s ' "$(basename "$p")"; done)-> $got $( [ "$got" = "$(git -C "$T" rev-parse "$want^{tree}")" ] && echo "= $want" || echo "!= $want")"
  rm -f "$IDX"
}
echo "applies:"
check rel mb4 "$SR/rows/mb-08.patch"
check rel mb4 "$SR/cure.patch"
check rel mb4o "$SU/r203.patch" "$SR/rows/mb-08.over-r203.patch"
check rel mb4s "$SU/r85.patch" "$SU/r67.patch" "$SU/r65.patch" "$SU/r71.patch" "$SU/r68.patch" "$SU/r203.patch" "$SU/r167.patch" "$SU/r218.patch" "$SU/r86.patch" "$SR/rows/mb-08.over-surfaces.patch"
echo "the surfaces patches read: $(for r in 85 67 65 71 68 203 167 218 86; do printf 'r%s %s  ' $r "$(shasum -a 256 "$SU/r$r.patch" | cut -c1-8)"; done)"
