#!/usr/bin/env bash
# after.sh: WebKit's runs wait on the machine's WebKit lock. Part C (the reads on the cure as cut:
# the rim's copy, the fold, a reopen, the rim's cells under Reduce Motion) first, then part B (the
# chevron, the rail, the seat cells, the rim's streams), each its own guarded run through the
# lock. A refused or stopped run is logged and not retried.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
R=$L/readings/r7
bash "$L/tools/r7/chain-c.sh" webkit
bash "$L/tools/r7/chain.sh" "webkit B"
echo "$(date +%T) after done" | tee -a "$R/chain.log"
