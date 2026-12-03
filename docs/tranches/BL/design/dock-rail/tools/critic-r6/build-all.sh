#!/usr/bin/env bash
# build-all.sh: the critic's witness builds, one guarded run at a time.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$L/tools/critic-r6
G=~/.claude/guard/guarded
for t in cr6-cure cr6-base; do
  echo "$(date +%T) build $t r6"; $G --timeout 15 -- bash $C/build.sh $L/trees/$t $C/slim slim-dist-r6; echo "rc=$?"
done
echo "$(date +%T) build cr6-cure c"; $G --timeout 15 -- bash $C/build.sh $L/trees/cr6-cure $L/tools/r4/slim-c slim-dist-c; echo "rc=$?"
echo "$(date +%T) builds done"
