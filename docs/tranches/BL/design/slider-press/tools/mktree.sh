#!/usr/bin/env bash
# mktree.sh <name> <ref>: an archive of release/11.2.0 at <ref> without docs/, in its own git
# root (trees/<name>, branch `base`), node_modules linked to the main checkout. The release
# checkout is read with git archive only.
set -euo pipefail
GU=/Users/mkbabb/Programming/glass-ui
name=$1 REF=$2
T=$GU/docs/tranches/BL/design/slider-press/trees/$name
SRC=/Users/mkbabb/Programming/.glass-release-1120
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
