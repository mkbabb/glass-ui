#!/usr/bin/env bash
# Round 2: the head's readings, then the gate's eight Chromium parts, one run at a time, once
# the witnesses are done.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
while pgrep -f "land-1141/tools/r2-cr.sh" >/dev/null; do sleep 3; done
bash "$D/tools/head.sh" head4 build typecheck pack demo eager verify vitest browser
for p in chromium-phone chromium-desktop; do for i in 1 2 3 4; do
    "$D/tools/yield.sh" --timeout 60 --cpu-cores 0 -- bash "$D/tools/x-project.sh" "$p" "$i"
done; done
echo "done $(date +%T)"
