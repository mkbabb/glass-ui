#!/usr/bin/env bash
# The critic's real-time Chromium runs on the GPU lane, in turn. Run through:
#   guarded --cpu-cores 0 --timeout 40 -- bash witness/run-chromium-rt.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r2/witness || exit 2
R=../readings
node probe.mjs chromium --states c2stack,c2cure --cells resume,accel,timeline --repeat 2 --out $R/probe-critic-chromium.json > $R/probe-critic-chromium.log 2>&1; echo "critic rc=$?"
node probe.mjs chromium --states c2stack,c2cure --cells resume,accel --themes dark --motion no --out $R/probe-critic-chromium-dark.json > $R/probe-critic-chromium-dark.log 2>&1; echo "critic dark rc=$?"
node probe.mjs chromium --states c2cure,c2shapecure --cells set,stream20,display,uneven,backResize,hiddenResize,clampResize,inplace,grab,keyAfterStream --out $R/probe-lane-chromium.json > $R/probe-lane-chromium.log 2>&1; echo "lane rc=$?"
