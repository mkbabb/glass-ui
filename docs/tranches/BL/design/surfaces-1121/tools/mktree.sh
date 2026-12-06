#!/bin/bash
# mktree.sh <ref> <name>: a plain tree from a ref of the release worktree, without docs/, as its own git root.
set -euo pipefail
REPO=/Users/mkbabb/Programming/.glass-release-1120
REF="$1"
NAME="$2"
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/trees/$NAME
test -d "$REPO"
test "$(git -C "$REPO" rev-parse --show-toplevel)" = "$REPO"
test ! -e "$DIR"
mkdir -p "$DIR"
git -C "$REPO" archive --format=tar "$REF" -- . ':(exclude)docs' | tar -x -C "$DIR"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$DIR/node_modules"
git -C "$DIR" init -q
test "$(git -C "$DIR" rev-parse --show-toplevel)" = "$DIR"
git -C "$DIR" add -A
git -C "$DIR" -c user.email=seat@local -c user.name=seat commit -q -m "base $REF $(git -C "$REPO" rev-parse --short "$REF")"
echo "made $DIR at $(git -C "$REPO" rev-parse --short "$REF")"
