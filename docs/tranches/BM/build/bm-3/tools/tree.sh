#!/usr/bin/env bash
# tree.sh <name> <ref>: an archive of <ref> from the main repository, docs/ left out, its own
# git root under trees/<name>, node_modules a link to the main checkout's (never installed into).
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
REPO=/Users/mkbabb/Programming/glass-ui
NAME="$1"; REF="$2"
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$REF" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s "$REPO/node_modules" "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
git -C "$T" add -A -- . ':(exclude)node_modules'
git -C "$T" -c user.name=builder -c user.email=builder@local commit -qm "$REF ($(git -C "$REPO" rev-parse --short "$REF^{commit}")), docs/ left out"
git -C "$T" tag base
echo "$T: $(git -C "$T" log --oneline | head -1)"
