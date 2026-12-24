#!/usr/bin/env bash
# Round 3, on the final head: the remaining readings, both spec files whole and rows 1 to 3's
# cells in four Chromium projects, then the gate's eight Chromium parts, one run at a time.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
while pgrep -f "r3-sweep.sh" >/dev/null; do sleep 3; done
rm -f /Users/mkbabb/Programming/.glass-release-1141/tests-visual/w.config.ts
bash "$D/tools/head.sh" head6 build typecheck pack demo eager verify vitest browser
for p in chromium-phone chromium-desktop; do for i in 1 2 3 4; do
    "$D/tools/yield.sh" --timeout 60 --cpu-cores 0 -- bash "$D/tools/x-project.sh" "$p" "$i"
done; done
A="after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its|a rotation"
Y="$D/tools/yield.sh --timeout 40 --cpu-cores 0 --"
$Y "$D/tools/leg.sh" head r3all chromium - chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce "$A" release-10-1-3.spec.ts release-10-1-2.spec.ts
$Y "$D/tools/leg.sh" head r3whole chromium - chromium-headless-new "." release-10-1-3.spec.ts release-10-1-2.spec.ts
echo "all done $(date +%T)"
