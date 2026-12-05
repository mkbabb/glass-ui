#!/usr/bin/env bash
# tree.sh <name> <commit> [patch...]: the round-2 critic's tree. An archive of <commit> from the
# release checkout, docs/ left out, its own git root under trees/critic-r2-<name>, node_modules a
# link to the main checkout's; each patch applied with git apply --index and committed in order.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-relay-1204
NAME="$1"; COMMIT="$2"; shift 2; REPO=/Users/mkbabb/Programming/.glass-release-1120
T="$LANE/trees/critic-r2-$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
echo node_modules >> "$T/.git/info/exclude"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
git -C "$T" add -A .
git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$(git -C "$REPO" log -1 --format='%h' "$COMMIT"), docs/ left out"
for PATCH in "$@"; do
  git -C "$T" apply --index "$PATCH"
  git -C "$T" -c user.name=critic -c user.email=critic@local commit -qm "$(basename "$PATCH") ($(shasum -a 256 "$PATCH" | cut -c1-8))"
done
echo "$T: $(git -C "$T" log --oneline | head -9 | tr '\n' ' ') tree $(git -C "$T" rev-parse HEAD^{tree} | cut -c1-8)"
