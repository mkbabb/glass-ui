#!/usr/bin/env bash
# webkit-2.sh: round 1's second Playwright WebKit run, under the exclusive lock: the
# motion-off scrim and the hand-over's mouse half on rel, each row's branch and the cure; the
# first run's rows on the cure; the frost on a see-through plate on rel.
#   guarded --exclusive webkit --timeout 30 -- bash tools/webkit-2.sh
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheets-1121/tools
bash "$R/run.sh" webkit 5192 w2-rows offscrim,handmouse rel,offscrim,handover,cure
bash "$R/run.sh" webkit 5192 w2-cure wheel,armed cure
bash "$R/run.sh" webkit 5192 w2-frost frost2 rel
