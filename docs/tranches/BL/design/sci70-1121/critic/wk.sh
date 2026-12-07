#!/usr/bin/env bash
# wk.sh: every WebKit read of the critic's round, in one hold of the WebKit lock: the lane's three
# browser tests on the cure, the base and v11.2.0 snapshots, then the static-dock look (look.mjs).
set -uo pipefail
K=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sci70-1121/critic
cd "$K" || exit 1
./btests.sh webkit cure bite bite1120
echo "=== $(date +%T) look webkit"
node look.mjs webkit readings/look 2>&1 | tail -8
echo "=== $(date +%T) wk done"
