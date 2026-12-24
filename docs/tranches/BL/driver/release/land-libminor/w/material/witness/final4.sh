# final4.sh: round 4's last readings on the built tree, one after another.
set -uo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material; W=$F/witness; T=$F/trees/mm; G=~/.claude/guard/guarded; test -d "$T/.git"
$G -- node "$W/r4.mjs" chromium > "$F/readings/r4-chromium.log" 2>&1
$G -- node "$W/r3.mjs" chromium > "$F/readings/r3-chromium.log" 2>&1
$G -- node "$W/measure.mjs" cure chromium > "$F/readings/cure-chromium.log" 2>&1
$G -- bash "$W/full.sh" > "$F/readings/build-cure.log" 2>&1; echo "build $?"
cd "$T"
$G -- npx vitest run --maxWorkers=2 > "$F/readings/vitest-cure.log" 2>&1
$G -- npm run test:browser > "$F/readings/vitest-browser-cure.log" 2>&1 || true
$G --light -- npm run verify:package > "$F/readings/package-cure.log" 2>&1
$G --cpu-cores 0 -- npm run perf:count > "$F/readings/count-gate-r4.txt" 2>&1; echo "count $?"
$G -- node "$W/capture.mjs" "$T/dist-demo" after > "$F/readings/capture-after.log" 2>&1
echo done
