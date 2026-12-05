#!/usr/bin/env bash
# stack.sh <patch>...: applies the patches in order with git apply --cached in a scratch index read
# from the critic's base tree's commit (a1f55e7a0, docs/ left out); no work tree is written.
set -uo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
B="$LANE/trees/critic-r1-base"; [ -d "$B/.git" ] || { echo "no base"; exit 9; }
IDX="$B/.git/stack-index"
GIT_INDEX_FILE="$IDX" git -C "$B" read-tree HEAD
for p in "$@"; do
  if out=$(GIT_INDEX_FILE="$IDX" git -C "$B" apply --cached "$p" 2>&1); then echo "  applies: ${p#/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/} ($(shasum -a 256 "$p" | cut -c1-8))"
  else echo "  FAILS:   ${p#/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/} ($(shasum -a 256 "$p" | cut -c1-8)): $(echo "$out" | head -2 | tr '\n' ' ')"; fi
done
echo "  tree: $(GIT_INDEX_FILE="$IDX" git -C "$B" write-tree | cut -c1-8)"
