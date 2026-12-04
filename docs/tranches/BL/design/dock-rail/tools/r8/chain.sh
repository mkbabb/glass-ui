#!/usr/bin/env bash
# chain.sh: round 8's browser runs, one guarded run after another: Chromium, then WebKit under the
# machine's WebKit lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r8/chain.log
for e in "${@:-chromium webkit}"; do
  for E in $e; do
    ex=(); [ "$E" = webkit ] && ex=(--exclusive webkit)
    echo "$(date +%T) start $E" >> "$LOG"
    $G ${ex[@]+"${ex[@]}"} --timeout 40 -- bash $L/tools/r8/engine.sh "$E" > "$L/readings/r8/$E.log" 2>&1
    echo "$(date +%T) end $E rc=$?" >> "$LOG"
  done
done
