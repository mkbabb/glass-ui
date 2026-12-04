#!/usr/bin/env bash
# chain-x.sh (round 14): after chain.sh is done, two cells more in each engine, WebKit's in one run under the
# WebKit lock and then Chromium's in one run: the change-back fold (engine-x.sh: the fold with the dock opened again
# two frames in) and the veil cells again with the host's own values in each row (probe-veil.mjs as it stands from
# 15:15, on b14-base and b14-cure, to readings/r14/<engine>-veil-host-{before,after3}.json). Then the cure's whole
# suite (tools/suites.sh). Each its own guarded run, one after another; a refused or stopped run is logged and not
# retried. (A first version, written 15:07, waited behind chain.sh and was stopped at 15:16 before it ran anything,
# to take the host cells.)
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
LOG=$L/readings/r14/chain.log
R=$L/readings/r14
until grep -q "chain done" "$LOG"; do sleep 5; done
cells() { # <engine>
  bash "$L/tools/r14/engine-x.sh" "$1"
  cd "$L/tools/r14" || exit 1
  echo "$(date +%T) $1 veil-host"
  REPS=2 node probe-veil.mjs "$1" "$R/$1-veil-host-before.json" b14-base,b14-cure; echo "rc=$?"
  VEIL_AFTER=3 REPS=2 node probe-veil.mjs "$1" "$R/$1-veil-host-after3.json" b14-base,b14-cure; echo "rc=$?"
}
export -f cells; export L R
echo "$(date +%T) queue webkit x" >> "$LOG"
$G --exclusive webkit --timeout 20 -- bash -c 'cells webkit' webkit > "$R/webkit-x.log" 2>&1; echo "$(date +%T) webkit x rc=$?" >> "$LOG"
echo "$(date +%T) queue chromium x" >> "$LOG"
$G --timeout 20 -- bash -c 'cells chromium' chromium > "$R/chromium-x.log" 2>&1; echo "$(date +%T) chromium x rc=$?" >> "$LOG"
echo "$(date +%T) start suite r14-cure" >> "$LOG"
$G --timeout 30 -- bash "$L/tools/suites.sh" "$L/trees/b14-cure" r14-cure > "$R/suite.log" 2>&1; echo "$(date +%T) end suite r14-cure rc=$?" >> "$LOG"
echo "$(date +%T) chain-x done" >> "$LOG"
