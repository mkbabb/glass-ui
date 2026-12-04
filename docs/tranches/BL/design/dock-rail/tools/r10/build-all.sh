#!/usr/bin/env bash
# build-all.sh (round 10, after the round-9 critic's): the witness page (tools/r10/slim, a copy of
# tools/critic-r9/slim) into each named tree's slim-dist-r6, from the tree's own source, each its own
# guarded light run (a page build that starts no browser), one at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for t in "$@"; do
  [ -d "$L/trees/$t/.git" ] || { echo "no tree $t"; continue; }
  echo "$(date +%T) build $t r6"; $G --light --timeout 15 -- bash $L/tools/r10/build.sh $L/trees/$t r6 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) builds done"
