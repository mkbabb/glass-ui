#!/usr/bin/env bash
# tree.sh (round 11, a copy of round 10's) <name> <commit> <repo>: an archive of <commit> from <repo>, docs/ left out, made its own
# git root under trees/<name>, node_modules a link to the main checkout's (never installed into).
set -euo pipefail
LANE="$(cd "$(dirname "$0")/../.." && pwd)"
NAME="$1"; COMMIT="$2"; REPO="${3:-/Users/mkbabb/Programming/.glass-release-1120}"; NM="${4:-/Users/mkbabb/Programming/glass-ui/node_modules}"
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s "$NM" "$T/node_modules"
git -C "$T" init -q
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "$(git -C "$REPO" log -1 --format='%h %s' "$COMMIT" | cut -c1-60), docs/ left out"
echo "$T: $(git -C "$T" log -1 --format=%h)"
