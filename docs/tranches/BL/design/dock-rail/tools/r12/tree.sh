#!/usr/bin/env bash
# tree.sh (round 12, after round 11's) <name> <commit> [patch...]: an archive of <commit> from release/11.2.0's
# checkout, docs/ left out, made its own git root under trees/<name>, node_modules a link to the main
# checkout's (never installed into). Each patch is applied and committed in turn.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
REPO=/Users/mkbabb/Programming/.glass-release-1120
NM=/Users/mkbabb/Programming/glass-ui/node_modules
NAME="$1"; COMMIT="$2"; shift 2
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
[ "$(git -C "$REPO" rev-parse --show-toplevel)" = "$REPO" ] || { echo "not the release checkout"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s "$NM" "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root"; exit 1; }
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "$(git -C "$REPO" log -1 --format='%h %s' "$COMMIT" | cut -c1-60), docs/ left out"
for p in "$@"; do
  git -C "$T" apply --whitespace=nowarn "$p"
  git -C "$T" add -A -- . ":(exclude)node_modules"
  git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "$(basename "$(dirname "$p")")/$(basename "$p") ($(shasum -a 256 "$p" | cut -c1-8))"
done
echo "$T: $(git -C "$T" log --format=%h | tr '\n' ' ')"
