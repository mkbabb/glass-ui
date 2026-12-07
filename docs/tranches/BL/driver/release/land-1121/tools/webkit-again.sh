#!/usr/bin/env bash
# webkit-again.sh: the second WebKit run, inside ONE guarded --exclusive webkit run. It reads again the reduced
# lane's c2-route cell (light, motion on), whose page load timed out in the first bundle, and the dwell fold's
# rateesc steps on the pages built before and after reduced row 02, with the leave-to-Escape time varied
# (tools/fold-rate-diag.mjs).
set -u
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
S=$LR/trees/stack
R=$LR/readings
test -d "$S/src" || { echo "no tree $S"; exit 2; }
node "$LR/tools/reduced/probe-lane.mjs" webkit "$R/reduced/c2route-webkit.json" stack c2-route light no-preference > "$R/reduced/c2route-webkit.log" 2>&1
echo "  rc=$? c2route-webkit.log $(date +%H:%M:%S)"
node "$LR/tools/fold-rate-diag.mjs" webkit "$R/fold/rate/diag-phase-webkit.json" "$S@slim-dist-06b5a13,$S@slim-dist-8767a02" 420,500 > "$R/fold/rate/diag-phase-webkit.log" 2>&1
echo "  rc=$? diag-phase-webkit.log $(date +%H:%M:%S)"
