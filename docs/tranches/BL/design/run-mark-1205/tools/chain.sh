#!/usr/bin/env bash
# chain.sh: the round's browser reads, one guarded run each, in order: Chromium (mark on base and
# cure, atlas on rc.3, type on base and cure), then Playwright WebKit with the machine's one WebKit
# lock, one run per tree and set so each holds the lock briefly. A refused or stopped run is
# logged and the chain goes on to the next; nothing is retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-mark-1205
G=/Users/mkbabb/.claude/guard/guarded
LOG=$L/readings/chain.log
cd /tmp || exit 2
step() { echo "$(date '+%H:%M:%S') start $*" >> $LOG; "$@" >> $LOG 2>&1; echo "$(date '+%H:%M:%S') rc=$? $*" >> $LOG; }
step $G --timeout 30 -- $L/tools/engine.sh chromium b,c mark
step $G --timeout 10 -- $L/tools/engine.sh chromium r3 atlas
step $G --timeout 10 -- $L/tools/engine.sh chromium b,c type
step $G --exclusive webkit --timeout 25 -- $L/tools/engine.sh webkit c mark
step $G --exclusive webkit --timeout 25 -- $L/tools/engine.sh webkit b mark
step $G --exclusive webkit --timeout 10 -- $L/tools/engine.sh webkit r3 atlas
step $G --exclusive webkit --timeout 10 -- $L/tools/engine.sh webkit b,c type
echo "$(date '+%H:%M:%S') chain done" >> $LOG
