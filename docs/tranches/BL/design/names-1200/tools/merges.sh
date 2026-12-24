#!/usr/bin/env bash
# merges.sh: this lane's cure.patch over each neighbour's cure.patch on v11.4.0 + upkeep-minor, three-way, in a scratch index of trees/t.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; D=$(dirname "$S"); T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 1
export GIT_INDEX_FILE=$S/readings/.idx
for l in a11y-minor defaults-minor material-minor parts-minor scroll-1200 overlay-1200 paths-1200; do
  p=$D/$l/cure.patch; [ -f "$p" ] || { echo "$l: no cure.patch"; continue; }
  git -C "$T" read-tree base
  if ! o=$(git -C "$T" apply --cached --3way "$p" 2>&1); then echo "$l ($(stat -f %Sm -t '%d %b %H:%M' "$p")): does not go on this base by itself: $(echo "$o" | grep -c 'with conflicts') conflicted, $(echo "$o" | grep '^error' | head -2 | tr '\n' ' ')"; continue; fi
  o=$(git -C "$T" apply --cached --3way "$S/cure.patch" 2>&1); r=$?
  echo "$l ($(stat -f %Sm -t '%d %b %H:%M' "$p")): $([ $r = 0 ] && echo clean || echo "exit $r") $(echo "$o" | grep -i "with conflicts" | sed 's/Applied patch to //;s/ with conflicts.//' | tr '\n' ' ') $(echo "$o" | grep '^error' | head -4 | tr '\n' ' ')"
done; rm -f "$GIT_INDEX_FILE"
