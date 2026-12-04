#!/usr/bin/env bash
# chain.sh (the round-14 critic): WebKit's parts, each its own short run under the machine's WebKit lock, then
# Chromium's, each its own browser run. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
R=$L/readings/critic-r14
LOG=$R/chain.log
for E in webkit chromium; do
  X=""; [ "$E" = webkit ] && X="--exclusive webkit"
  for part in ${PARTS:-c14 veil leak}; do
    echo "$(date +%T) queue $E $part" >> "$LOG"
    $G $X --timeout 20 -- bash "$L/tools/critic-r14/engine.sh" "$E" "$part" > "$R/$E-$part.log" 2>&1; echo "$(date +%T) $E $part rc=$?" >> "$LOG"
  done
done
echo "$(date +%T) chain done" >> "$LOG"
