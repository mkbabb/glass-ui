#!/usr/bin/env bash
# chromium.sh: round 2's Chromium run (Playwright's headless shell), one browser per probe call.
#   guarded --timeout 40 -- bash tools/r2/chromium.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools/r2
bash "$R/run.sh" chromium 5291 c-off off,offopen rel,o1,offscrim,cure
bash "$R/run.sh" chromium 5291 c-lean lean,leantouch,strip,handmouse rel,h1,handover,cure
bash "$R/run.sh" chromium 5291 c-hand handover,atlasd,drawermouse,flick rel,h1,handover,cure
bash "$R/run.sh" chromium 5291 c-armed armed rel,armed,cure
bash "$R/run.sh" chromium 5291 c-wheel wheel rel,wheel,cure
