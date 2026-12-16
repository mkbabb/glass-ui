#!/usr/bin/env bash
# runs-webkit.sh: this lane's Playwright WebKit runs for round 2, one at a time, each its own
# guarded run under the machine-wide WebKit lock (one browser per run): the glide cells on
# the stack, the cure and the shape branch; the real-time cells (probes-webkit.sh, with no
# CPU cap, since they read frame timing); then BM-5's key, press and drag cells.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
G=/Users/mkbabb/.claude/guard/guarded
cd "$L/tools/witness" || exit 2
echo "start $(date '+%H:%M:%S')"
$G --exclusive webkit --timeout 20 -- node glide.mjs webkit --states stack,cure2,shape2 --out ../../readings/r3-glide-webkit.json > "$L/readings/r3-glide-webkit.log" 2>&1
echo "glide webkit rc=$? $(date '+%H:%M:%S')"
$G --exclusive webkit --cpu-cores 0 --timeout 45 -- bash probes-webkit.sh
echo "probes webkit rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --exclusive webkit --timeout 30 -- node probe.mjs webkit --cells layout,travel,form,press,pressfade,float,drift,tween,reduced,swipe,tap,readout,follow --states bm5stack,bm5cure2,bm5shape2 --out ../../readings/r3-bm5-webkit.json > "$L/readings/r3-bm5-webkit.log" 2>&1
echo "bm5 webkit rc=$? $(date '+%H:%M:%S')"
