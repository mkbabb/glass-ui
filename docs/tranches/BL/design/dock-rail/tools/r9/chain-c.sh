#!/usr/bin/env bash
# chain-c.sh <engine>...: round 9's second pass, one guarded run after another, WebKit under the
# machine's WebKit lock; then the whole suites on b9-cure and b9-base. A refused or stopped run is
# logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r9/chain.log
for E in "$@"; do
    ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
    echo "$(date +%T) start pass-2 $E" >> "$LOG"
    $G ${ex[@]+"${ex[@]}"} --timeout 45 -- bash $L/tools/r9/engine-c.sh "$E" > "$L/readings/r9/c2/$E.log" 2>&1
    echo "$(date +%T) end pass-2 $E rc=$?" >> "$LOG"
done
for t in "b9-cure r9-cure" "b9-base r9-base"; do
  set -- $t
  echo "$(date +%T) start suites $1" >> "$LOG"
  $G --timeout 30 -- bash $L/tools/suites.sh $L/trees/$1 $2 > "$L/readings/r9/suites-$2.log" 2>&1
  echo "$(date +%T) end suites $1 rc=$?" >> "$LOG"
done
node $L/tools/r4/suite-diff.mjs $L/readings/suites/r9-base.vitest.json $L/readings/suites/r9-cure.vitest.json > $L/readings/r9/suite-diff.txt 2>&1
echo "$(date +%T) pass-2 chain done" >> "$LOG"
