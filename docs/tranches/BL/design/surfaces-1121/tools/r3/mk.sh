#!/bin/bash
# mk.sh <name>: a tree of release/11.2.0 with round 2's ten rows committed one a row, in
# LANDING's order, so a later row is the diff between two commits.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121
NAME="$1"
"$LANE/tools/mktree.sh" release/11.2.0 "$NAME"
T=$LANE/trees/$NAME
test -d "$T/src"
for r in ssr nonmodal-focus 83 82 O-100 O-213 80 227 181 185; do
  git -C "$T" apply "$LANE/rows/$r.patch"
  git -C "$T" add -A
  git -C "$T" -c user.email=seat@local -c user.name=seat commit -q -m "row $r"
done
git -C "$T" diff --stat HEAD~10 HEAD | tail -1
git -C "$T" diff HEAD~10 HEAD > "$LANE/cache/r3-tenrows.diff"
cmp <(git -C "$T" diff HEAD~10 HEAD) "$LANE/cure.patch" && echo "ten rows = cure.patch"
