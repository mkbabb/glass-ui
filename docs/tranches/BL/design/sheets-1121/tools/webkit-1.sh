#!/usr/bin/env bash
# webkit-1.sh: round 1's Playwright WebKit run (one browser per probe call), under the guard's
# exclusive WebKit lock. The two rows' witnesses on rel and each row's branch; the reads on rel.
#   guarded --exclusive webkit --timeout 30 -- bash tools/webkit-1.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools
bash "$R/run.sh" webkit 5192 w1-rows wheel,armed rel,wheel,armed
bash "$R/run.sh" webkit 5192 w1-reads scrim,frost,selform,footdock,plain,ha,clocks rel
