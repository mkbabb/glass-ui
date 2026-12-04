#!/usr/bin/env bash
# gatetree.sh: trees/critic7g, a clone of trees/critic7 (its own git root) for the exits gate, so the
# gate's checkouts never meet the witness builds in critic7. node_modules links to the main
# checkout; the private Vite cache's two files go in untracked.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic7/lib.sh"
G="$TREES/critic7g"; PVC="$BL/driver/private-vite-cache"
[ ! -e "$G/node_modules" ] || { echo "refused: $G is set up" >&2; exit 9; }
[ -e "$G" ] || git clone -q --no-local "$T" "$G"

[ "$(git -C "$G" rev-parse --show-toplevel)" = "$G" ] || { echo "refused: not own root" >&2; exit 9; }
git -C "$G" checkout -q --detach; for b in rel mb; do git -C "$G" branch -q -f "$b" "origin/$b"; done
git -C "$G" checkout -q rel
cp "$T/.git/info/exclude" "$G/.git/info/exclude"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$G/node_modules"
cp "$PVC/rel-vite.config.ts" "$G/.rel-vite.config.ts"
cp "$PVC/rel-exits.config.ts" "$G/tests-visual/.rel-exits.config.ts"
git -C "$G" status --short | cat
git -C "$G" branch | cat
