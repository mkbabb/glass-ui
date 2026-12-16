#!/usr/bin/env bash
# The critic's first WebKit run: the critic's seeking cells on the stack, the cure and the cure
# on the corners lane; then the lane's own seeking cells (a) to (f) on the cure and on shape.
# Run through: guarded --exclusive webkit --timeout 40 -- bash witness/run-webkit-1.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r2/witness || exit 2
R=../readings
node glide.mjs webkit --states c2stack,c2cure,c2shapecure --cells resume,accel,dropped --out $R/glide-critic-webkit.json > $R/glide-critic-webkit.log 2>&1; echo "critic rc=$?"
node glide.mjs webkit --states c2cure,c2shapecure --cells set,stream,display,linked,presets --out $R/glide-lane-webkit.json > $R/glide-lane-webkit.log 2>&1; echo "lane rc=$?"
