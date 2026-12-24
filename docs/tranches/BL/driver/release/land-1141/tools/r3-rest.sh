#!/usr/bin/env bash
# Round 3: the head's readings, then the gate's eight Chromium parts, one run at a time, once
# the sweep is done.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
while pgrep -f "tools/r3-sweep.sh" >/dev/null; do sleep 3; done
bash "$D/tools/head.sh" head5 build typecheck pack demo eager
echo "sizes done $(date +%T)"
