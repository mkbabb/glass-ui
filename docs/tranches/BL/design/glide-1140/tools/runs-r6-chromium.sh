#!/usr/bin/env bash
# runs-r6-chromium.sh: round 3's final units, type check, pages and Chromium runs, as
# runs-r5-chromium.sh, on the row's last form, into readings/r6-*; with more repeats of the
# real-time streams on the row and on the corners lane.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
G=/Users/mkbabb/.claude/guard/guarded
S="$L/tools/seat.sh"
R="$L/readings"
echo "start $(date '+%H:%M:%S')"
rm -f "$L/trees/.built-r6"
$G --timeout 15 -- bash "$L/tools/units-r6.sh" cure4 shape4 > "$R/r6-units.log" 2>&1; echo "units rc=$? $(date '+%H:%M:%S')"
$G --timeout 15 -- bash "$L/tools/typecheck.sh" cure4 r6-typecheck-cure4 > /dev/null 2>&1; echo "typecheck rc=$? $(date '+%H:%M:%S')"
git -C "$L/trees/t" checkout -q cure4
: > "$R/r6-build.log"
for spec in "witness cure4 cure4" "witness shape4 shape4" "bm5 cure4 bm5cure4" "bm5 shape4 bm5shape4"; do
  set -- $spec
  $G --timeout 15 -- bash "$L/tools/$1/build.sh" "$2" "$3" >> "$R/r6-build.log" 2>&1; echo "build $3 rc=$?"
done
grep "^built" "$R/r6-build.log"
touch "$L/trees/.built-r6"
cd "$L/tools/witness" || exit 2
$G --timeout 30 -- bash "$S" node glide.mjs chromium --states stack,cure4,shape4 --out ../../readings/r6-glide-chromium.json > "$R/r6-glide-chromium.log" 2>&1
echo "glide chromium rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 30 -- bash "$S" node probe.mjs chromium --states stack,cure4,shape4 --cells set,stream20,display,uneven,resume,accel --out ../../readings/r6-probe-chromium.json > "$R/r6-probe-chromium.log" 2>&1
echo "probe chromium motion rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 30 -- bash "$S" node probe.mjs chromium --states cure4,shape4 --cells back,backResize,hiddenResize,clampResize,resize,inplace,valuejs,edd,grab,keyAfterStream --out ../../readings/r6-probe-chromium-rest.json > "$R/r6-probe-chromium-rest.log" 2>&1
echo "probe chromium rest rc=$? $(date '+%H:%M:%S')"
$G --cpu-cores 0 --timeout 30 -- bash "$S" bash -c '
  node probe.mjs chromium --states stack,cure4 --cells set,stream20,display,uneven,resume,accel --themes dark --out ../../readings/r6-probe-chromium-dark.json > ../../readings/r6-probe-chromium-dark.log 2>&1; echo "dark rc=$?"
  node probe.mjs chromium --states cure4,shape4 --cells stream20,display,uneven,resume,accel --repeat 4 --themes light,dark --out ../../readings/r6-probe-chromium-repeat.json > ../../readings/r6-probe-chromium-repeat.log 2>&1; echo "repeat rc=$?"'
echo "probe chromium dark+repeat rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --timeout 40 -- bash "$S" node probe.mjs chromium --states bm5cure4,bm5shape4 --out ../../readings/r6-bm5-chromium.json > "$R/r6-bm5-chromium.log" 2>&1
echo "bm5 chromium rc=$? $(date '+%H:%M:%S')"
$G --timeout 20 -- bash "$S" node probe4.mjs chromium --states bm5cure4,bm5shape4 --out ../../readings/r6-bm5r4-chromium.json > "$R/r6-bm5r4-chromium.log" 2>&1
echo "bm5 r4 chromium rc=$? $(date '+%H:%M:%S')"
echo "end $(date '+%H:%M:%S')"
