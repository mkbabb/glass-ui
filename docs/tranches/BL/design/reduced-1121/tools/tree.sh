#!/usr/bin/env bash
# tree.sh <name> <commit> [patch...]: an archive of <commit> from the 11.2.0 release checkout, docs/ left out,
# its own git root under trees/<name>, node_modules a link to the main checkout's (never installed into);
# each [patch] applied and committed in order.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
NAME="$1"; COMMIT="$2"; shift 2; REPO=/Users/mkbabb/Programming/.glass-release-1120
T="$LANE/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$REPO" archive --format=tar "$COMMIT" ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
git -C "$T" add -A -- . ":(exclude)node_modules"
git -C "$T" -c user.name=reduced -c user.email=reduced@local commit -qm "$(git -C "$REPO" log -1 --format='%h' "$COMMIT"), docs/ left out"
for P in "$@"; do
  git -C "$T" apply --index "$P"
  git -C "$T" -c user.name=reduced -c user.email=reduced@local commit -qm "$(basename "$P")"
done
echo "$T: $(git -C "$T" log --oneline | head -3 | tr '\n' ' ')"
