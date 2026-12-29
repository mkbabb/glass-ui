#!/bin/bash
# wk.sh: under guarded --exclusive webkit. The round 3 inks in WebKit, on the lane's own builds, then this critic's probe on its build.
cd "$(dirname "$0")"
for t in dark light; do env THEMES=$t WIDTHS=1440 node hosts-wk.mjs cure webkit > wk-hosts-cure-$t.log 2>&1; echo "$(date +%T) cure $t $? $(tail -1 wk-hosts-cure-$t.log)"; done
env THEMES=dark WIDTHS=1440 node hosts-wk.mjs ahead webkit > wk-hosts-ahead-dark.log 2>&1; echo "$(date +%T) ahead dark $? $(tail -1 wk-hosts-ahead-dark.log)"
env THEMES=dark ONLY=cmds,opaquemenu node probe.mjs cure webkit > wk-probe-dark.log 2>&1; echo "$(date +%T) probe $? $(tail -1 wk-probe-dark.log)"
