#!/usr/bin/env bash
# mk-tree.sh <rev> <name> [<patch>...] (repin-leave round 7): archives <rev> of glass-ui
# without docs/ into trees/<name>, a plain directory made its own git root, links its
# node_modules to the main checkout's, commits the archive, then applies each patch with
# git apply (no fuzz) and commits it, so `git -C <tree> diff HEAD` reads this round's edits.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RL="$(cd "$HERE/../.." && pwd)"
MAIN=/Users/mkbabb/Programming/glass-ui
REV="$1"; NAME="$2"; shift 2
T="$RL/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T" >&2; exit 2; }
mkdir -p "$T"
git -C "$MAIN" archive --format=tar "$REV" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s "$MAIN/node_modules" "$T/node_modules"
git -C "$T" init -q
git -C "$T" add -A
git -C "$T" -c user.name=rl -c user.email=rl@local commit -q -m "archive $REV"
for P in "$@"; do
  git -C "$T" apply --whitespace=nowarn "$P"
  git -C "$T" add -A
  git -C "$T" -c user.name=rl -c user.email=rl@local commit -q -m "apply $(basename "$P")"
done
echo "$NAME: $(git -C "$T" log --oneline | tr '\n' ' ')"
