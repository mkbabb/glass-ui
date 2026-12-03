#!/usr/bin/env bash
# apply-merge.sh: the lane's patches on dock-hover's resolved merge tree 953beac7 (11.1.4 into
# release/11.2.0), read from its scratch clone's object store into a throwaway index only.
set -euo pipefail
PR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover/trees/merge-r3
PHONE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/audit/phone-scroll
IDX=$(mktemp -d "$PR/critic3/.idx-XXXX"); trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
g() { git -C "$M" "$@"; }
echo "tree: $(g cat-file -t 953beac7) $(g rev-parse 953beac7)"
for p in "$PR/cure.patch" "$PR"/rows/*.patch; do
  g read-tree 953beac7
  if g apply --cached --check -v "$p" > "$IDX/out" 2>&1; then echo "ok    $(basename "$p")"; grep -i "offset\|fuzz" "$IDX/out" | sed 's/^/      /' || true; else echo "FAIL  $(basename "$p"): $(head -3 "$IDX/out" | tr '\n' ' ')"; fi
done
g read-tree 953beac7
g apply --cached --include=src/components/sheet/styles.css "$PHONE/slide.patch" && g apply --cached --check "$PR/cure.patch" && echo "ok    slide styles then cure, on the merge"
