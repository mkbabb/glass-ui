#!/usr/bin/env bash
# apply-m953.sh: the rows against dock-hover's merge tree 953beac7 (11.1.4 into 11.2.0), read
# through a throwaway index file; nothing in merge-r3 is written.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic1/lib.sh"
M3="$BL/design/dock-hover/trees/merge-r3"
[ "$(git -C "$M3" rev-parse --show-toplevel)" = "$M3" ] || { echo "no merge-r3 root"; exit 2; }
git -C "$M3" cat-file -t 953beac7 || { echo "no 953beac7"; exit 2; }
IDX="$C1/readings/.m953.index"; rm -f "$IDX"
trap 'rm -f "$IDX"' EXIT
GIT_INDEX_FILE="$IDX" git -C "$M3" read-tree 953beac7
GIT_INDEX_FILE="$IDX" git -C "$M3" apply --cached --check -v "$BL/design/phone-register/cure.patch" 2>&1 | grep -E 'Hunk|error|Checking' | head -30
GIT_INDEX_FILE="$IDX" git -C "$M3" apply --cached "$BL/design/phone-register/cure.patch"
for p in "$SR/rows/g-hs-3.patch" "$SR/rows/g-hf-scroll-1.patch" "$SR/rows/mb-08.patch" "$SR/cure.patch"; do
  echo "== $(basename "$p") on 953beac7 + phone-register"
  GIT_INDEX_FILE="$IDX" git -C "$M3" apply --cached --check -v "$p" 2>&1 | grep -E 'Hunk|error' || echo "  clean, no offsets"
done
