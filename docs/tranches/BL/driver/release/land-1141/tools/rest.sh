#!/usr/bin/env bash
# The head's readings, then the gate's eight Chromium parts, one run at a time.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
bash "$D/tools/head.sh" head2 build typecheck pack demo eager verify vitest browser
for p in chromium-phone chromium-desktop; do for i in 1 2 3 4; do
    "$D/tools/yield.sh" --timeout 60 --cpu-cores 0 -- bash "$D/tools/x-project.sh" "$p" "$i"
done; done
echo "done $(date +%T)"
