#!/usr/bin/env bash
# build-all.sh (critic round 7): the witness pages, each its own guarded run, one at a time, from
# each tree's own source (tools/critic-r7/build.sh, a copy of round 7's): r6 is the round-6
# critic's page with this critic's two additions (slim/, into slim-dist-r6), r4 the seat's round-4
# page (slim-r4/, into slim-dist), c the round-3 critic's page (slim-c/, into slim-dist-c), rim the
# round-4 page's rim mount alone, for atlas's line.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for tk in "cr7-cure r6" "cr7-cure r4" "cr7-cure c" "cr7-base r6" "cr7-base r4" "cr7-o29 rim"; do
  set -- $tk
  [ -d "$L/trees/$1/.git" ] || { echo "no tree $1"; continue; }
  echo "$(date +%T) build $1 $2"; $G --timeout 15 -- bash $L/tools/critic-r7/build.sh $L/trees/$1 $2 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
