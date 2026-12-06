#!/usr/bin/env bash
# The critic's round-3 helpers. Every git call that changes a tree goes through k(), which runs
# git -C only on a tree under trees/ that is its own git root.
set -euo pipefail
REC=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
CR=$REC/critic/r3
TREES=$REC/trees
K=$TREES/k3
DIST=$TREES/k3-dist
REL=/Users/mkbabb/Programming/.glass-release-1120
MAIN=/Users/mkbabb/Programming/glass-ui
k() {
  local tree="$1"; shift
  case "$tree" in "$TREES"/*) ;; *) echo "k(): $tree is not under $TREES" >&2; return 2;; esac
  [ -d "$tree/.git" ] || { echo "k(): $tree has no .git" >&2; return 2; }
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "k(): $tree is not its own root" >&2; return 2; }
  git -C "$tree" -c user.name=critic -c user.email=critic@local "$@"
}
