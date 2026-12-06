#!/usr/bin/env bash
# tree.sh <name> <commit> [patch]: the critic's round-2 trees, as the record's tools/tree.sh.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
NAME="$1"; COMMIT="$2"; PATCH="${3:-}"; REPO=/Users/mkbabb/Programming/.glass-release-1120
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$(git -C "$REPO" log -1 --format='%h' "$COMMIT"), docs/ left out"
if [ -n "$PATCH" ]; then
  git -C "$T" apply --index "$PATCH"
  git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$(basename "$PATCH") ($(shasum -a 256 "$PATCH" | cut -c1-8))"
fi
echo "$T: $(git -C "$T" log --oneline | head -2 | tr '\n' ' ')"
