#!/usr/bin/env bash
# rowtree.sh <name> [patch...]: clones trees/base into trees/<name> (its own git root,
# node_modules a symlink to the main checkout) and applies each patch as one commit, in
# order. No checkout is run anywhere; every git command names the tree's own root.
set -euo pipefail
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
T=$DIR/trees
name=$1; shift
src=$T/base
dst=$T/$name
[ "$(git -C "$src" rev-parse --show-toplevel)" = "$src" ] || { echo "refused: $src is not its own root" >&2; exit 9; }
[ ! -e "$dst" ] || { echo "refused: $dst exists" >&2; exit 9; }
git clone -q --no-hardlinks "$src" "$dst"
[ "$(git -C "$dst" rev-parse --show-toplevel)" = "$dst" ] || { echo "refused: $dst is not its own root" >&2; exit 9; }
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$dst/node_modules"
cp "$src/.rel-vite.config.ts" "$dst/.rel-vite.config.ts"
printf '.rel-vite.config.ts\nnode_modules\ntests/__bl\n' >> "$dst/.git/info/exclude"
for p in "$@"; do
    git -C "$dst" apply --index "$p"
    git -C "$dst" -c user.email=seat@local -c user.name=seat commit -q -m "$(basename "$p" .patch)"
done
echo "made $dst at $(git -C "$dst" log --oneline | head -1)"
