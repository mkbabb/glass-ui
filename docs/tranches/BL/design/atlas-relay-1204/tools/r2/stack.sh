#!/usr/bin/env bash
# stack.sh <patch>...: applies the patches in order in a scratch index read from trees/base's
# commit (release/11.2.0's head, docs/ left out), so no work tree is written. Prints each step.
set -uo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
B="$LANE/trees/r2-base"
[ -d "$B/.git" ] || { echo "no base tree"; exit 9; }
IDX="$LANE/trees/r2-base/.git/stack-index"
GIT_INDEX_FILE="$IDX" git -C "$B" read-tree HEAD
ok=1
for p in "$@"; do
  if GIT_INDEX_FILE="$IDX" git -C "$B" apply --cached "$p" 2>"$LANE/trees/r2-base/.git/stack-err"; then
    echo "  applies: $(basename "$(dirname "$p")")/$(basename "$p") ($(shasum -a 256 "$p" | cut -c1-8))"
  else
    echo "  FAILS:   $(basename "$(dirname "$p")")/$(basename "$p") ($(shasum -a 256 "$p" | cut -c1-8)): $(head -2 "$LANE/trees/r2-base/.git/stack-err" | tr '\n' ' ')"; ok=0
  fi
done
echo "  tree: $(GIT_INDEX_FILE="$IDX" git -C "$B" write-tree | cut -c1-8)"
[ $ok = 1 ]
