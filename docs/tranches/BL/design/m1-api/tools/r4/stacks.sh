#!/usr/bin/env bash
# stacks.sh: each row that does not apply alone, applied over v1121 on the rows LANDING's Stack column names (with
# their own stacks), on a scratch index; into readings/r4/stacks.txt.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
idx=/private/tmp/claude-504/s/988127592248/scratchpad/stack4-idx
row() { ls "$D"/rows/$1-*.patch; }
check() { # row, stack rows...
  local r=$1; shift
  GIT_INDEX_FILE=$idx git -C "$T" read-tree v1121
  for s in "$@" "$r"; do GIT_INDEX_FILE=$idx git -C "$T" apply --cached "$(row "$s")" 2>/dev/null || { echo "  $r on $*: FAILS at $s"; return; }; done
  echo "  $r on $*: applies"
}
{
  echo "stacks $(date '+%F %T'), rows4 $(git -C "$T" rev-parse --short rows4)"
  check 02 01
  check 04 03
  check 05 01 02
  check 09 01 02 05 08
  check 10 01 02 05 08 09
  check 11 01 02 05 08 09 10
  check 14 01 02 05
  check 16 01 02 05
  check 17 01 02 05 16
} | tee "$D/readings/r4/stacks.txt"
