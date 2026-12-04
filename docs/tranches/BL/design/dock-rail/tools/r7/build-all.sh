#!/usr/bin/env bash
# build-all.sh: round 7's witness builds, each its own guarded run, one at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for t in b7-cure b7-r6 b7-base; do for k in r6 r4; do
  echo "$(date +%T) build $t $k"; $G --timeout 15 -- bash $L/tools/r7/build.sh $L/trees/$t $k 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done; done
echo "$(date +%T) builds done"
