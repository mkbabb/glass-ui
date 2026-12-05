#!/usr/bin/env bash
# tree.sh (the round-17 critic, a copy of tools/critic-r16/tree.sh) <name> <commit> [patch]: an archive of
# <commit> from the release checkout, docs/ left out, its own git root under trees/<name>,
# node_modules a link to the main checkout's (never installed into); with [patch] applied and committed.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
NAME="$1"; COMMIT="$2"; PATCH="${3:-}"; REPO=/Users/mkbabb/Programming/.glass-release-1120
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$(git -C "$REPO" log -1 --format='%h' "$COMMIT"), docs/ left out"
if [ -n "$PATCH" ]; then
  git -C "$T" apply --index "$PATCH"
  git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$(basename "$PATCH")"
fi
echo "$T: $(git -C "$T" log --oneline | head -2 | tr '\n' ' ')"
