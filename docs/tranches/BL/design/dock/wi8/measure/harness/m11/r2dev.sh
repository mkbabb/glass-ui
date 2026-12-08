#!/usr/bin/env bash
# r2dev.sh: MEASURE-11 part H5, the second resume (RU-202 as amended), Chromium: run INSIDE one guarded run with the
# dev server (.m10-tip's, 5594, m10/serve10.sh plant) up. Serves dist-m10 on 5591; trig8's select-touch cells on the dev
# server and on the build; the ground under w-segpair on the dev server (the build's is r2chrome's step 7). With them, two
# further Chromium reads on builds: g6-overflow on the keyboard cell (p4-hover-key at the sweep's 4 px and 2 px widths,
# a key's focus reaching with its ring room; tip and plant), and the films' second plant again with the moved frames
# counted (the wrap's length).
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"
cd "$H"
bash m11/serve11.sh dist-m10 5591 -- sh -c '
node m8/trig8.mjs 5594 m11-r2-dev --engine chromium --only select-touch 2>&1 | cut -c1-400
node m8/trig8.mjs 5591 m11-r2-build --engine chromium --only select-touch 2>&1 | cut -c1-400
python3 m11/devsel11.py ../logs/m8-trig-m11-r2-dev.chromium.json ../logs/m8-trig-m11-r2-build.chromium.json
node m11/ground11.mjs 5594 r2-dev --engine chromium 2>&1 | cut -c1-300
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; mkdir -p ../rows/m11-r2-g6key-tip ../rows/m11-plant-g6-overflow-key
for c in 327 329; do node probe.mjs $W dock-wi8 scenarios-m11/p11-key-cap$c.json --port 5591 --engine chromium --out ../rows/m11-r2-g6key-tip --no-strip 2>&1 | cut -c1-120; done
node m7/g6c.mjs ../rows/m11-r2-g6key-tip/*.chromium.*.rows.json 2>&1 | cut -c1-400
bash m11/serve11.sh dist-plant-g6-overflow 5592 -- sh -c "for c in 327 329; do node probe.mjs $W dock-wi8 scenarios-m11/p11-key-cap\$c.json --port 5592 --engine chromium --out ../rows/m11-plant-g6-overflow-key --no-strip 2>&1 | cut -c1-120; done; node m7/g6c.mjs ../rows/m11-plant-g6-overflow-key/*.chromium.*.rows.json 2>&1 | cut -c1-400"
T=$W/.m10-tip; node m11/inv11.mjs chromium "tip=$T/wdist-tip,v1122=$W/.m11-1122/wdist-v1122" ../logs/m11-h-inv-r2m.chromium.json --only pressmenu 2>&1 | cut -c1-900
bash m11/serve11.sh dist-plant-films-held 5592 -- sh -c "node m11/cells11.mjs 5592 m11-plant-films-held-exp --only films --q \"&lift=expanded\" 2>&1 | cut -c1-1200"'
