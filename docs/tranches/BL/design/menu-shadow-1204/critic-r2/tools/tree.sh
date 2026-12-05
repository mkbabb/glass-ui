#!/usr/bin/env bash
# tree.sh <name> <commit> <tests|whole>: an archive of <commit> from the 11.2.0 release
# checkout, docs/ left out, its own git root under trees/<name>, node_modules a link to the
# main checkout's (never installed into); then the row's patch, its tests alone or whole,
# committed. Critic round 2.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menu-shadow-1204
REPO=/Users/mkbabb/Programming/.glass-release-1120
P=$L/rows/menu-shadow-1120.patch
NAME="$1"; COMMIT="$2"; HOW="$3"; T="$L/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$COMMIT, docs/ left out"
if [ "$HOW" = tests ]; then git -C "$T" apply -v --index --include='tests/*' "$P"; else git -C "$T" apply -v --index "$P"; fi
git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "row patch ($HOW, $(shasum -a 256 "$P" | cut -c1-8))"
echo "$T: $(git -C "$T" log --oneline | head -2 | tr '\n' ' ')"
