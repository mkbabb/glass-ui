#!/usr/bin/env bash
# chain.sh (round 3): the witnesses for rows 06 and 07 and the critic's B1 to B3, base (r3b) against the cure (r3c),
# light and dark, under Reduce Motion and with motion: Chromium in one guarded run, then WebKit in two short runs under
# the machine's WebKit lock. One run at a time; a refusal or a stop is logged and the chain goes no further.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121
G=~/.claude/guard/guarded; R=$L/readings/r3b
VT=c2-kf,c2-named,c-vtd,vt-rerank,vt-zoom,vt-cb,c2-route,route-bare
CTL=c2-fade,c-ctl,toggle,toggle-still,menurow,pair,cb,field,tab,trig
cd "$L/tools/r3" || exit 1
run() { # <label> <guard args...> -- <cmd...>
  local label=$1; shift
  echo "$(date '+%F %T') $label queued"
  "$@" > "$R/$label.log" 2>&1; local rc=$?
  echo "$(date '+%F %T') $label rc=$rc"
  [ $rc = 0 ] || { echo "$(date '+%F %T') $label did not finish (rc $rc); the chain stops"; exit $rc; }
}
run chromium $G --timeout 25 -- node probe.mjs chromium "$R/chromium.json" r3b,r3c "$VT,$CTL" light,dark reduce,no-preference
run webkit-vt $G --exclusive webkit --timeout 20 -- node probe.mjs webkit "$R/webkit-vt.json" r3b,r3c "$VT" light,dark reduce,no-preference
run webkit-ctl $G --exclusive webkit --timeout 20 -- node probe.mjs webkit "$R/webkit-ctl.json" r3b,r3c "$CTL" light,dark reduce,no-preference
echo "$(date '+%F %T') chain done"
