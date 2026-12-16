#!/usr/bin/env bash
# probes-chromium.sh: the real-time cells in Chromium on the GPU lane, one browser per run,
# run in turn: every cell in light with and without Reduce Motion; the motion cells in dark;
# the stream cells eight times more on the lane without Reduce Motion. Run through the guard:
#   guarded --cpu-cores 0 --timeout 45 -- bash probes-chromium.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/tools/witness || exit 2
R=../../readings
node probe.mjs chromium --states stack,cure2 --out $R/r3-probe-chromium.json > $R/r3-probe-chromium.log 2>&1; echo "all rc=$?"
node probe.mjs chromium --states stack,cure2 --cells set,stream20,display,uneven --themes dark --out $R/r3-probe-chromium-dark.json > $R/r3-probe-chromium-dark.log 2>&1; echo "dark rc=$?"
node probe.mjs chromium --states cure2 --cells stream20,display,uneven --repeat 8 --motion no --out $R/r3-probe-chromium-repeat.json > $R/r3-probe-chromium-repeat.log 2>&1; echo "repeat rc=$?"
