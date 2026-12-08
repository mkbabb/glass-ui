#!/usr/bin/env bash
# Commits a git archive of <rev> (docs/ left out) onto an orphan branch <name> in the
# critic's tree, then tags it. Usage: stack.sh <rev> <name>
set -euo pipefail
MAIN=/Users/mkbabb/Programming/glass-ui
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api/trees/c1
REV=$1; NAME=$2
AR=/private/tmp/claude-504/s/988127592248/scratchpad/archive-$NAME.tar
test -d "$T/.git"
test -z "$(git -C "$T" status --porcelain)"
git -C "$T" checkout -q --orphan "b-$NAME"
git -C "$T" rm -r -q --cached -- . >/dev/null
# tracked files only are removed from the work tree; ignored dirs (dist, w-*, node_modules) stay
git -C "$MAIN" archive "$REV" -- . ':!docs' > "$AR"
# drop every file the previous branch tracked, then unpack the archive
git -C "$T" ls-files --others --exclude-standard -z | (cd "$T" && xargs -0 /bin/rm -f --)
tar -xf "$AR" -C "$T" && /bin/rm -f "$AR"
git -C "$T" add -A
git -C "$T" -c user.name=critic -c user.email=critic@local commit -q -m "archive of $REV (docs/ left out)"
git -C "$T" tag -f "$NAME" >/dev/null
git -C "$T" log --oneline -1
