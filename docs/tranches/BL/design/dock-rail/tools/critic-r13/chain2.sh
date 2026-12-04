#!/usr/bin/env bash
# chain2.sh (the round-13 critic): the rest of this critic's browser reads, after the first chain was stopped while
# its WebKit `rest` part waited 10 minutes on the machine's WebKit lock (no browser had started). Chromium first, one
# guarded run per part, then every WebKit part in one guarded --exclusive webkit run (webkit-all.sh). A refused or
# stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/critic-r13/chain.log
R=$L/readings/critic-r13
mkdir -p $R/alt
echo "$(date +%T) chain2 (the first chain stopped by me while its webkit rest part waited on the lock)" >> "$LOG"
c() { local P="$1" S="$2" rc; echo "$(date +%T) start chromium $P" >> "$LOG"; $G --timeout 30 -- bash "$L/tools/critic-r13/$S" chromium "$P" > "$3" 2>&1; rc=$?; echo "$(date +%T) end chromium $P rc=$rc" >> "$LOG"; }
c rest engine.sh $R/chromium-rest.log
c idle engine-alt.sh $R/alt/chromium-idle.log
c leak engine-alt.sh $R/alt/chromium-leak.log
c fade engine-alt.sh $R/alt/chromium-fade.log
c veil engine-alt.sh $R/alt/chromium-veil.log
echo "$(date +%T) start webkit rest, alt leak, fade, veil" >> "$LOG"
$G --exclusive webkit --timeout 40 -- bash "$L/tools/critic-r13/webkit-all.sh" > $R/webkit-all.log 2>&1; rc=$?
echo "$(date +%T) end webkit all rc=$rc" >> "$LOG"
echo "$(date +%T) chain2 done" >> "$LOG"
