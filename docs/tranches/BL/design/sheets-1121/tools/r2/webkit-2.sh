#!/usr/bin/env bash
# webkit-2.sh: round 2's second WebKit run: atlas's drawer under a mouse, on rel and the hand-over's
# two cuts and the cure.
#   guarded --exclusive webkit --timeout 15 -- bash tools/r2/webkit-2.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2
bash "$R/run.sh" webkit 5292 w-drawer drawermouse rel,h1,handover,cure
bash "$R/run.sh" webkit 5292 w-offopen offopen rel,offscrim
