#!/usr/bin/env bash
# chain.sh: the round-2 witness batches one after another, each in its own guarded call
# (Chromium first while the WebKit lock is held elsewhere; WebKit under --exclusive webkit).
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
R=$L/readings/r2
G=$HOME/.claude/guard/guarded
for step in "chromium a" "chromium b" "webkit a" "webkit b"; do
  set -- $step
  ex=""; [ "$1" = webkit ] && ex="--exclusive webkit"
  echo "$(date '+%F %T') start $step" >> $R/chain.log
  $G $ex --timeout 45 -- bash $L/tools/r2/runs.sh "$1" "$2" r2-4 > $R/$1-$2.run.log 2>&1
  echo "$(date '+%F %T') end $step exit $?" >> $R/chain.log
done
