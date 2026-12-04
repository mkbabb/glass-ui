#!/bin/bash
# mktree.sh <name>: a plain tree of b3939cbb8 (release/11.2.0) without docs/, its own git root.
set -euo pipefail
REPO=/Users/mkbabb/Programming/glass-ui
REF=b3939cbb8
NAME="$1"
DIR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112/trees/$NAME
test -d "$REPO"
test ! -e "$DIR"
mkdir -p "$DIR"
git -C "$REPO" archive --format=tar "$REF" -- . ':(exclude)docs' | tar -x -C "$DIR"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$DIR/node_modules"
git -C "$DIR" init -q
test "$(git -C "$DIR" rev-parse --show-toplevel)" = "$DIR"
git -C "$DIR" add -A
git -C "$DIR" -c user.email=critic@local -c user.name=critic commit -q -m "base $REF"
echo "made $DIR at $REF"
