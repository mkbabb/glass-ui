#!/usr/bin/env bash
# build-all.sh (round 8): the round-7 critic's page (tools/r8/slim, a copy of tools/critic-r7/slim)
# into each tree's slim-dist-r6, each from the tree's own source, each its own guarded run, one at a
# time: b8-cure (this round), b8-a (control A: the held times on the page's clock), b8-r7 (round 7's
# cure on b3939cbb8) and b8-base (b3939cbb8).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for t in "${@:-b8-cure b8-a b8-r7 b8-base}"; do
  for tk in $t; do
    [ -d "$L/trees/$tk/.git" ] || { echo "no tree $tk"; continue; }
    echo "$(date +%T) build $tk r6"; $G --timeout 15 -- bash $L/tools/r8/build.sh $L/trees/$tk r6 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
  done
done
echo "$(date +%T) builds done"
