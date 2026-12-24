# final.sh: round 3's last readings on the built tree, one after another.
set -uo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material; W=$F/witness; T=$F/trees/mm; G=~/.claude/guard/guarded; test -d "$T/.git"
rm -f "$F/readings/base-chromium/rows-r3-letters.json" "$F/readings/cure-chromium/rows-r3-letters.json"
$G -- node "$W/r3.mjs" chromium > "$F/readings/r3-chromium.log" 2>&1
TAG=r3-field ONLY=field $G -- node "$W/measure.mjs" cure chromium > "$F/readings/cure-chromium-field.log" 2>&1
cd "$T"
$G -- npx vitest run --maxWorkers=2 > "$F/readings/vitest-cure.log" 2>&1
$G -- npm run test:browser > "$F/readings/vitest-browser-cure.log" 2>&1 || true
$G --light -- npm run verify:package > "$F/readings/package-cure.log" 2>&1
$G -- node "$W/capture.mjs" "$T/dist-demo" after > "$F/readings/capture-after.log" 2>&1
echo done
