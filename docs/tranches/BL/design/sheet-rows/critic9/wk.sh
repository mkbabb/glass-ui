#!/usr/bin/env bash
# wk.sh: every WebKit run of the round-9 critic in one run under the WebKit lock: the witness
# cells (probes.sh webkit), then the webkit-phone gate's sheet cells on mb9.
#   guarded --exclusive webkit --timeout 45 -- bash critic9/wk.sh
set -euo pipefail
C9="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9"
echo "$(date +%T) webkit probes"
bash "$C9/probes.sh" webkit 7392 w
echo "$(date +%T) webkit-phone gate"
bash "$C9/gate.sh" webkit-phone g1 mb9
echo "$(date +%T) done"
