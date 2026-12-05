#!/usr/bin/env bash
# chain.sh: the round-2 critic's runs, one guarded run at a time, on trees k2b (544f552aa) and
# k2c (k2b with both patches). A refused or stopped run is logged and not retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
G=/Users/mkbabb/.claude/guard/guarded
LOG=$L/critic/readings/r2c-chain.log
cd "$L" || exit 2
step() { echo "$(date '+%H:%M:%S') start $*" >> "$LOG"; "$@" >> "$LOG" 2>&1; echo "$(date '+%H:%M:%S') rc=$? $*" >> "$LOG"; }
for t in k2b k2c; do step $G --timeout 10 -- $L/tools/slim/build.sh $t; done
step $G --exclusive webkit --timeout 10 -- $L/critic/r2/engine.sh webkit k2b,k2c type
step $G --timeout 10 -- $L/critic/r2/engine.sh chromium k2b,k2c type
step $G --timeout 30 -- $L/critic/r2/engine.sh chromium k2b,k2c mark
step $G --exclusive webkit --timeout 30 -- $L/critic/r2/engine.sh webkit k2c mark
step $G --exclusive webkit --timeout 30 -- $L/critic/r2/engine.sh webkit k2b mark
echo "$(date '+%H:%M:%S') chain done" >> "$LOG"
