#!/usr/bin/env bash
# runs-chromium.sh: round 2's builds and Chromium runs, one at a time, each its own guarded
# run: the shape branch's glide page, BM-5's page on the cure and the shape branch, then
# the glide cells on the stack, the cure and the shape branch, then BM-5's round-3 and
# round-4 cells there.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140
G=/Users/mkbabb/.claude/guard/guarded
echo "start $(date '+%H:%M:%S')"
$G --timeout 15 -- bash "$L/tools/witness/build.sh" shape2 shape2 > "$L/readings/r3-build.log" 2>&1; echo "build shape2 rc=$?"
$G --timeout 15 -- bash "$L/tools/bm5/build.sh" r13 bm5cure2 >> "$L/readings/r3-build.log" 2>&1; echo "build bm5cure2 rc=$?"
$G --timeout 15 -- bash "$L/tools/bm5/build.sh" shape2 bm5shape2 >> "$L/readings/r3-build.log" 2>&1; echo "build bm5shape2 rc=$?"
grep "^built" "$L/readings/r3-build.log"
cd "$L/tools/witness" || exit 2
$G --timeout 20 -- node glide.mjs chromium --states stack,cure2,shape2 --out ../../readings/r3-glide-chromium.json > "$L/readings/r3-glide-chromium.log" 2>&1
echo "glide chromium rc=$? $(date '+%H:%M:%S')"
cd "$L/tools/bm5" || exit 2
$G --timeout 40 -- node probe.mjs chromium --states bm5stack,bm5cure2,bm5shape2 --out ../../readings/r3-bm5-chromium.json > "$L/readings/r3-bm5-chromium.log" 2>&1
echo "bm5 chromium rc=$? $(date '+%H:%M:%S')"
$G --timeout 20 -- node probe4.mjs chromium --states bm5stack,bm5cure2,bm5shape2 --out ../../readings/r3-bm5r4-chromium.json > "$L/readings/r3-bm5r4-chromium.log" 2>&1
echo "bm5 r4 chromium rc=$? $(date '+%H:%M:%S')"
