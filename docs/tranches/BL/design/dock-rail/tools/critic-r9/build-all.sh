#!/usr/bin/env bash
# build-all.sh (the round-9 critic, a copy of the round-8 critic's): the round-7 critic's page (tools/critic-r8/slim) into each tree's
# slim-dist-r6, and the seat's round-4 page (slim-r4) into slim-dist for the rim cells, each from the
# tree's own source, each its own guarded run, one at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for spec in "$@"; do
  t=${spec%%:*}; k=${spec##*:}
  [ -d "$L/trees/$t/.git" ] || { echo "no tree $t"; continue; }
  echo "$(date +%T) build $t $k"; $G --light --timeout 15 -- bash $L/tools/critic-r9/build.sh $L/trees/$t $k 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
