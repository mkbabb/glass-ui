#!/usr/bin/env bash
# chain-f.sh: Chromium's third pass again, alone (the first overlapped this seat's own light unit and
# type-check runs; its files are kept under readings/r9/c3/loaded/), then the whole suites on b9-cure
# and b9-base and their diff. One guarded run after another; a refused or stopped run is logged and
# not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r9/chain.log
R=$L/readings/r9/c3
mkdir -p $R/loaded
for f in $R/chromium-*.json $R/chromium.log; do [ -e "$f" ] && mv "$f" $R/loaded/; done
echo "$(date +%T) start pass-3 chromium again, alone" >> "$LOG"
$G --timeout 45 -- bash $L/tools/r9/engine-e.sh chromium > "$R/chromium.log" 2>&1
echo "$(date +%T) end pass-3 chromium again rc=$?" >> "$LOG"
for t in "b9-cure r9-cure" "b9-base r9-base"; do
  set -- $t
  echo "$(date +%T) start suites $1" >> "$LOG"
  $G --timeout 30 -- bash $L/tools/suites.sh $L/trees/$1 $2 > "$L/readings/r9/suites-$2.log" 2>&1
  echo "$(date +%T) end suites $1 rc=$?" >> "$LOG"
done
node $L/tools/r4/suite-diff.mjs $L/readings/suites/r9-base.vitest.json $L/readings/suites/r9-cure.vitest.json > $L/readings/r9/suite-diff.txt 2>&1
echo "$(date +%T) pass-3 chain done" >> "$LOG"
