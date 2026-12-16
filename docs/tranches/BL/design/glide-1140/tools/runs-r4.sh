#!/usr/bin/env bash
# runs-r4.sh: the gate on the final row (`cure3`, the row `r13`) and the shape branch
# (`shape3`), one guarded run at a time: the units, the pages, then Chromium (the glide
# cells, the real-time cells on the GPU lane, BM-5's cells), then Playwright WebKit under
# the lock (the glide cells, the real-time cells, BM-5's key, press and drag cells). The
# stack's readings are round 2's r3 runs; the stack has not changed.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
G=/Users/mkbabb/.claude/guard/guarded
R="$L/readings"
echo "start $(date '+%H:%M:%S')"
$G --timeout 15 -- bash "$L/tools/units-r2.sh" cure3 shape3 > "$R/r4-units.log" 2>&1; echo "units rc=$? $(date '+%H:%M:%S')"
for spec in "witness cure3 cure3" "witness shape3 shape3" "bm5 r13 bm5cure3" "bm5 shape3 bm5shape3"; do
  set -- $spec
  $G --timeout 15 -- bash "$L/tools/$1/build.sh" "$2" "$3" >> "$R/r4-build.log" 2>&1; echo "build $3 rc=$?"
done
grep "^built" "$R/r4-build.log"
cd "$L/tools/witness" || exit 2
$G --timeout 20 -- node glide.mjs chromium --states stack,cure3,shape3 --out ../../readings/r4-glide-chromium.json > "$R/r4-glide-chromium.log" 2>&1
echo "glide chromium rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 45 -- bash -c '
  node probe.mjs chromium --states cure3 --out ../../readings/r4-probe-chromium.json > ../../readings/r4-probe-chromium.log 2>&1; echo "all rc=$?"
  node probe.mjs chromium --states cure3 --cells set,stream20,display,uneven --themes dark --out ../../readings/r4-probe-chromium-dark.json > ../../readings/r4-probe-chromium-dark.log 2>&1; echo "dark rc=$?"
  node probe.mjs chromium --states cure3 --cells stream20,display,uneven --repeat 8 --motion no --out ../../readings/r4-probe-chromium-repeat.json > ../../readings/r4-probe-chromium-repeat.log 2>&1; echo "repeat rc=$?"'
echo "probes chromium rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --timeout 40 -- node probe.mjs chromium --states bm5cure3,bm5shape3 --out ../../readings/r4-bm5-chromium.json > "$R/r4-bm5-chromium.log" 2>&1
echo "bm5 chromium rc=$? $(date '+%H:%M:%S')"
$G --timeout 20 -- node probe4.mjs chromium --states bm5cure3,bm5shape3 --out ../../readings/r4-bm5r4-chromium.json > "$R/r4-bm5r4-chromium.log" 2>&1
echo "bm5 r4 chromium rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/witness" || exit 2
$G --exclusive webkit --timeout 20 -- node glide.mjs webkit --states stack,cure3,shape3 --out ../../readings/r4-glide-webkit.json > "$R/r4-glide-webkit.log" 2>&1
echo "glide webkit rc=$? $(date '+%H:%M:%S')"
$G --exclusive webkit --cpu-cores 0 --timeout 45 -- bash -c '
  node probe.mjs webkit --states cure3 --out ../../readings/r4-probe-webkit.json > ../../readings/r4-probe-webkit.log 2>&1; echo "all rc=$?"
  node probe.mjs webkit --states cure3 --cells set,stream20,display,uneven --themes dark --out ../../readings/r4-probe-webkit-dark.json > ../../readings/r4-probe-webkit-dark.log 2>&1; echo "dark rc=$?"
  node probe.mjs webkit --states cure3 --cells stream20,display,uneven --repeat 4 --motion no --out ../../readings/r4-probe-webkit-repeat.json > ../../readings/r4-probe-webkit-repeat.log 2>&1; echo "repeat rc=$?"'
echo "probes webkit rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --exclusive webkit --timeout 30 -- node probe.mjs webkit --cells layout,travel,form,press,pressfade,float,drift,tween,reduced,swipe,tap,readout,follow --states bm5cure3,bm5shape3 --out ../../readings/r4-bm5-webkit.json > "$R/r4-bm5-webkit.log" 2>&1
echo "bm5 webkit rc=$? $(date '+%H:%M:%S')"
echo "end $(date '+%H:%M:%S')"
