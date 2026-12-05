#!/usr/bin/env bash
# tree.sh <name> [commit] [patch...]: an archive of <commit> (default: release/11.2.0's head in
# its worktree), docs/ left out, made its own git root under trees/<name>, node_modules a link
# to the main checkout's (never installed into). Each patch is applied and committed in order.
set -euo pipefail
LANE="$(cd "$(dirname "$0")/.." && pwd)"
REPO=/Users/mkbabb/Programming/.glass-release-1120
NM=/Users/mkbabb/Programming/glass-ui/node_modules
NAME="$1"; COMMIT="${2:-release/11.2.0}"; shift; [ $# -gt 0 ] && shift
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
[ -d "$REPO" ] || { echo "no repo $REPO"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s "$NM" "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "$(git -C "$REPO" log -1 --format='%h %s' "$COMMIT" | cut -c1-60), docs/ left out"
git -C "$T" tag base
for p in "$@"; do
  git -C "$T" apply --whitespace=nowarn "$p"
  git -C "$T" add -A -- . ":(exclude)node_modules"
  git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "$(basename "$p")"
done
echo "$T: $(git -C "$T" log --format=%h | tr '\n' ' ')"
