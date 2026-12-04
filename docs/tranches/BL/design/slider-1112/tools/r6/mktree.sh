#!/usr/bin/env bash
# mktree.sh: round 6's 11.2.0 tree. An archive of release/11.2.0 at f9115f69a with docs/ left
# out, in its own git root (trees/r6-20, branch `base`), node_modules linked to the main
# checkout. The release checkout is read with git archive only.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
T=$GU/docs/tranches/BL/design/slider-1112/trees/r6-20
SRC=/Users/mkbabb/Programming/.glass-release-1120
REF=f9115f69a
[ -e "$T" ] && { echo "exists: $T"; exit 0; }
[ -d "$SRC" ] || { echo "missing: $SRC"; exit 9; }
mkdir -p "$T"
git -C "$SRC" archive --format=tar "$REF" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s "$GU/node_modules" "$T/node_modules"
git -C "$T" init -q -b base
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "toplevel mismatch $T"; exit 1; }
git -C "$T" add -A >/dev/null
git -C "$T" -c user.name=lane -c user.email=lane@local commit -q -m "base: release/11.2.0 at $REF"
echo "made $T at $(git -C "$T" rev-parse --short HEAD) from $REF"
