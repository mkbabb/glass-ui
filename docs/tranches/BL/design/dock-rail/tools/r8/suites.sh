#!/usr/bin/env bash
# suites.sh (round 8): the whole unit suite and both type-checks on b8-base and b8-cure, each its
# own guarded run, one after the other (tools/suites.sh), compared by name (tools/r4/suite-diff.mjs).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
for t in "b8-cure r8-cure" "b8-base r8-base"; do
  set -- $t
  [ -d "$L/trees/$1/.git" ] || { echo "no tree $1"; continue; }
  echo "$(date +%T) suites $1"; $G --timeout 30 -- bash $L/tools/suites.sh $L/trees/$1 $2 2>&1 | grep -v ARMED; echo "$2 rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) done"
