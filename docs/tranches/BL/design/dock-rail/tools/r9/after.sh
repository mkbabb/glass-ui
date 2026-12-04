#!/usr/bin/env bash
# after.sh (round 9): after the WebKit run, one guarded run at a time: Chromium's busy-page reopen
# (engine-b.sh), then the whole unit suite and both type-checks on b9-cure and b9-base
# (tools/suites.sh), compared by name (tools/r4/suite-diff.mjs). A refused or stopped run is logged
# and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r9/chain.log
echo "$(date +%T) start chromium-B" >> "$LOG"
$G --timeout 20 -- bash $L/tools/r9/engine-b.sh chromium > "$L/readings/r9/chromium-B.log" 2>&1
echo "$(date +%T) end chromium-B rc=$?" >> "$LOG"
for t in "b9-cure r9-cure" "b9-base r9-base"; do
  set -- $t
  [ -d "$L/trees/$1/.git" ] || { echo "no tree $1" >> "$LOG"; continue; }
  echo "$(date +%T) start suites $1" >> "$LOG"
  $G --timeout 30 -- bash $L/tools/suites.sh $L/trees/$1 $2 > "$L/readings/r9/suites-$2.log" 2>&1
  echo "$(date +%T) end suites $1 rc=$?" >> "$LOG"
done
node $L/tools/r4/suite-diff.mjs $L/readings/suites/r9-base.vitest.json $L/readings/suites/r9-cure.vitest.json > $L/readings/r9/suite-diff.txt 2>&1
echo "$(date +%T) after done" >> "$LOG"
