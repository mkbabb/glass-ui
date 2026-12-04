#!/usr/bin/env bash
# gatetree.sh: trees/sr9g, a clone of trees/sr9 (its own git root) for the exits gate, so the
# gate's checkouts never meet the witness builds in sr9. Branches rel and mb9. node_modules links
# to the main checkout; the private Vite cache's two files go in untracked.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
G="$TREES/sr9g"; PVC="$BL/driver/private-vite-cache"
[ ! -e "$G" ] || { echo "refused: $G exists" >&2; exit 9; }
git clone -q --no-local "$T" "$G"
[ "$(git -C "$G" rev-parse --show-toplevel)" = "$G" ] || { echo "refused: not own root" >&2; exit 9; }
git -C "$G" checkout -q --detach; for b in rel mb9; do git -C "$G" branch -q -f "$b" "origin/$b"; done
git -C "$G" checkout -q mb9
cp "$T/.git/info/exclude" "$G/.git/info/exclude"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$G/node_modules"
cp "$PVC/rel-vite.config.ts" "$G/.rel-vite.config.ts"
cp "$PVC/rel-exits.config.ts" "$G/tests-visual/.rel-exits.config.ts"
echo "sr9g on $(git -C "$G" branch --show-current) $(git -C "$G" rev-parse --short 'HEAD^{tree}'); status: $(git -C "$G" status --porcelain | wc -l | tr -d ' ') changes"
git -C "$G" branch | cat
