#!/usr/bin/env bash
# runs-r6-webkit.sh: round 3 final's Playwright WebKit runs, each its own guarded run under the
# machine-wide WebKit lock and this lane's seat lock (seat.sh): the glide cells with the
# cadence cells on the stack, `cure4` and `shape4`; the real-time cells; BM-5's key, press
# and drag cells. Waits for the Chromium chain's pages first.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
G=/Users/mkbabb/.claude/guard/guarded
S="$L/tools/seat.sh"
R="$L/readings"
until [ -e "$L/trees/.built-r6" ]; do sleep 10; done
echo "start $(date '+%H:%M:%S')"
cd "$L/tools/witness" || exit 2
$G --exclusive webkit --timeout 30 -- bash "$S" node glide.mjs webkit --states stack,cure4,shape4 --out ../../readings/r6-glide-webkit.json > "$R/r6-glide-webkit.log" 2>&1
echo "glide webkit rc=$? $(date '+%H:%M:%S')"
$G --exclusive webkit --cpu-cores 0 --timeout 30 -- bash "$S" bash -c '
  node probe.mjs webkit --states stack,cure4,shape4 --cells set,stream20,display,uneven,resume,accel --out ../../readings/r6-probe-webkit.json > ../../readings/r6-probe-webkit.log 2>&1; echo "motion rc=$?"
  node probe.mjs webkit --states cure4 --cells back,backResize,hiddenResize,clampResize,resize,inplace,valuejs,edd,grab,keyAfterStream --out ../../readings/r6-probe-webkit-rest.json > ../../readings/r6-probe-webkit-rest.log 2>&1; echo "rest rc=$?"
  node probe.mjs webkit --states cure4,shape4 --cells stream20,display,uneven,resume,accel --repeat 2 --themes light,dark --out ../../readings/r6-probe-webkit-repeat.json > ../../readings/r6-probe-webkit-repeat.log 2>&1; echo "repeat rc=$?"'
echo "probes webkit rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --exclusive webkit --timeout 30 -- bash "$S" node probe.mjs webkit --cells layout,travel,form,press,pressfade,float,drift,tween,reduced,swipe,tap,readout,follow --states bm5cure4,bm5shape4 --out ../../readings/r6-bm5-webkit.json > "$R/r6-bm5-webkit.log" 2>&1
echo "bm5 webkit rc=$? $(date '+%H:%M:%S')"
echo "end $(date '+%H:%M:%S')"
