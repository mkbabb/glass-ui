#!/usr/bin/env bash
# chromium-2.sh: round 1's second Chromium run: the hand-over and the motion-off scrim on rel,
# each row's branch and the cure; the first run's rows again on the cure; atlas's drawer.
#   guarded --timeout 30 -- bash tools/chromium-2.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools
bash "$R/run.sh" chromium 5191 c2-handover handover,handmouse,atlasd rel,handover,cure
bash "$R/run.sh" chromium 5191 c2-offscrim offscrim rel,offscrim,cure
bash "$R/run.sh" chromium 5191 c2-cure wheel,armed cure
