#!/usr/bin/env bash
# webkit.sh: round 2's Playwright WebKit run, one browser per probe call, under the exclusive lock.
#   guarded --exclusive webkit --timeout 30 -- bash tools/r2/webkit.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2
bash "$R/run.sh" webkit 5292 w-off off rel,o1,offscrim,cure
bash "$R/run.sh" webkit 5292 w-lean lean,handmouse rel,h1,handover,cure
bash "$R/run.sh" webkit 5292 w-armed armed rel,armed,cure
bash "$R/run.sh" webkit 5292 w-wheel wheel rel,wheel,cure
