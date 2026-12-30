#!/usr/bin/env bash
# On the final head, one run at a time: the suites, the boxes that scroll, the gate's eight
# Chromium parts, and the pixel comparison.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; W=/Users/mkbabb/Programming/.glass-release-1142
"$D/tools/head.sh" head5 demo eager vitest verify browser
cd "$W" && "$D/tools/yield.sh" --timeout 30 --cpu-cores 0 -- node "$D/tools/scroll.mjs" chromium "$D/trees/base" "$W" > "$D/readings/scroll.chromium.txt" 2>&1
for p in chromium-phone chromium-desktop; do for i in 1 2 3 4; do
    "$D/tools/yield.sh" --timeout 40 --cpu-cores 0 -- bash "$D/tools/x-project.sh" "$p" "$i"
done; done
cd "$W" && "$D/tools/yield.sh" --timeout 30 --cpu-cores 0 -- node "$D/tools/pixels.mjs" chromium "$D/trees/base" "$W" "$D/readings/pixels.chromium.json" > "$D/readings/pixels.chromium.log" 2>&1

echo "done $(date '+%T')" >> "$D/readings/cr-rest.log"
