#!/usr/bin/env bash
# Round 2's shared helpers. Every git call that changes a tree goes through t(), which runs
# git -C only on a tree under trees/ that is its own git root.
set -euo pipefail
REC=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
TOOLS=$REC/tools/r2
OUTR=$REC/readings/r2
TREES=$REC/trees
T=$TREES/s2
REL=/Users/mkbabb/Programming/.glass-release-1120
MAIN=/Users/mkbabb/Programming/glass-ui
t() {
  local tree="$1"; shift
  case "$tree" in "$TREES"/*) ;; *) echo "t(): $tree is not under $TREES" >&2; return 2;; esac
  [ -d "$tree/.git" ] || { echo "t(): $tree has no .git" >&2; return 2; }
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "t(): $tree is not its own root" >&2; return 2; }
  git -C "$tree" -c user.name=lane -c user.email=lane@local "$@"
}
