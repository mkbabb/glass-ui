#!/usr/bin/env bash
# runs-r5-chromium.sh: round 3's units, type check, pages and Chromium runs, one guarded run
# at a time, each browser run under the seat lock (seat.sh): the glide cells with the
# cadence cells on the stack, the row (`cure4`) and the row on the corners lane (`shape4`);
# the real-time cells on the GPU lane; BM-5's round-3 and round-4 cells.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
G=/Users/mkbabb/.claude/guard/guarded
S="$L/tools/seat.sh"
R="$L/readings"
echo "start $(date '+%H:%M:%S')"
$G --timeout 15 -- bash "$L/tools/units-r5.sh" cure4 shape4 > "$R/r5-units.log" 2>&1; echo "units rc=$? $(date '+%H:%M:%S')"
$G --timeout 15 -- bash "$L/tools/typecheck.sh" cure4 r5-typecheck-cure4 > /dev/null 2>&1; echo "typecheck rc=$? $(date '+%H:%M:%S')"
git -C "$L/trees/t" checkout -q cure4
: > "$R/r5-build.log"
for spec in "witness stack stack" "witness cure4 cure4" "witness shape4 shape4" "bm5 cure4 bm5cure4" "bm5 shape4 bm5shape4"; do
  set -- $spec
  $G --timeout 15 -- bash "$L/tools/$1/build.sh" "$2" "$3" >> "$R/r5-build.log" 2>&1; echo "build $3 rc=$?"
done
grep "^built" "$R/r5-build.log"
touch "$L/trees/.built-r5"
cd "$L/tools/witness" || exit 2
$G --timeout 30 -- bash "$S" node glide.mjs chromium --states stack,cure4,shape4 --out ../../readings/r5-glide-chromium.json > "$R/r5-glide-chromium.log" 2>&1
echo "glide chromium rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 30 -- bash "$S" node probe.mjs chromium --states stack,cure4,shape4 --cells set,stream20,display,uneven,resume,accel --out ../../readings/r5-probe-chromium.json > "$R/r5-probe-chromium.log" 2>&1
echo "probe chromium motion rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 30 -- bash "$S" node probe.mjs chromium --states cure4,shape4 --cells back,backResize,hiddenResize,clampResize,resize,inplace,valuejs,edd,grab,keyAfterStream --out ../../readings/r5-probe-chromium-rest.json > "$R/r5-probe-chromium-rest.log" 2>&1
echo "probe chromium rest rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 30 -- bash "$S" bash -c '
  node probe.mjs chromium --states stack,cure4 --cells set,stream20,display,uneven,resume,accel --themes dark --out ../../readings/r5-probe-chromium-dark.json > ../../readings/r5-probe-chromium-dark.log 2>&1; echo "dark rc=$?"
  node probe.mjs chromium --states cure4 --cells stream20,display,uneven,resume,accel --repeat 6 --motion no --out ../../readings/r5-probe-chromium-repeat.json > ../../readings/r5-probe-chromium-repeat.log 2>&1; echo "repeat rc=$?"'
echo "probe chromium dark+repeat rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --timeout 40 -- bash "$S" node probe.mjs chromium --states bm5cure4,bm5shape4 --out ../../readings/r5-bm5-chromium.json > "$R/r5-bm5-chromium.log" 2>&1
echo "bm5 chromium rc=$? $(date '+%H:%M:%S')"
$G --timeout 20 -- bash "$S" node probe4.mjs chromium --states bm5cure4,bm5shape4 --out ../../readings/r5-bm5r4-chromium.json > "$R/r5-bm5r4-chromium.log" 2>&1
echo "bm5 r4 chromium rc=$? $(date '+%H:%M:%S')"
echo "end $(date '+%H:%M:%S')"
