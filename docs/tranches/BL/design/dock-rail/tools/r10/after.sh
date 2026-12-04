#!/usr/bin/env bash
# after.sh (round 10): after the browser chain, one guarded run: the whole unit suite and both
# type-checks on b10-cure (tools/suites.sh), compared by name (tools/r4/suite-diff.mjs) with round 9's
# run on b9-base, an archive of the same commit (49cc730ea) over the same node_modules link. A refused
# or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r10/chain.log
[ -d "$L/trees/b10-cure/.git" ] || { echo "no tree b10-cure" >> "$LOG"; exit 1; }
echo "$(date +%T) start suites b10-cure" >> "$LOG"
$G --timeout 30 -- bash $L/tools/suites.sh $L/trees/b10-cure r10-cure > "$L/readings/r10/suites-r10-cure.log" 2>&1
echo "$(date +%T) end suites b10-cure rc=$?" >> "$LOG"
node $L/tools/r4/suite-diff.mjs $L/readings/suites/r9-base.vitest.json $L/readings/suites/r10-cure.vitest.json > $L/readings/r10/suite-diff.txt 2>&1
echo "$(date +%T) after done" >> "$LOG"
