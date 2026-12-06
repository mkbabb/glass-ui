#!/usr/bin/env bash
# Round 3's helpers. The tree is trees/k2, the round-2 critic's archive of release/11.2.0 at
# 24cb192d1 (the permission check refused its removal; it is the same base, so round 3 reuses
# it and adds branches). Every git call that changes a tree goes through s(), which runs
# git -C only on a tree under trees/ that is its own git root.
set -euo pipefail
REC=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121
R3=$REC/tools/r3
RD=$REC/readings/r3
TREES=$REC/trees
T=$TREES/k2
DIST=$TREES/k2-dist
REL=/Users/mkbabb/Programming/.glass-release-1120
MAIN=/Users/mkbabb/Programming/glass-ui
s() {
  local tree="$1"; shift
  case "$tree" in "$TREES"/*) ;; *) echo "s(): $tree is not under $TREES" >&2; return 2;; esac
  [ -d "$tree/.git" ] || { echo "s(): $tree has no .git" >&2; return 2; }
  [ "$(git -C "$tree" rev-parse --show-toplevel)" = "$tree" ] || { echo "s(): $tree is not its own root" >&2; return 2; }
  git -C "$tree" -c user.name=sheets-r3 -c user.email=sheets-r3@local "$@"
}
