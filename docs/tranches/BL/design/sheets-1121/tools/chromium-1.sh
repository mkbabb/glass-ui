#!/usr/bin/env bash
# chromium-1.sh: round 1's Chromium run, one browser per probe call. The two rows' witnesses on
# rel and on each row's branch; the reads on rel.
#   guarded --timeout 40 -- bash tools/chromium-1.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools
bash "$R/run.sh" chromium 5191 c1-rows wheel,armed rel,wheel,armed
bash "$R/run.sh" chromium 5191 c1-reads scrim,frost,selform,footdock,plain,ha,clocks,creep,flick,atlasd,paints rel
