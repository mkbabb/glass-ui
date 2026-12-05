#!/usr/bin/env bash
# webkit-chain.sh: the round 3 WebKit legs in one hold of the WebKit lock, run by the caller
# under `guarded --exclusive webkit`: the still cell on the base (webkit-desktop) and on the
# cure (webkit-desktop, webkit-phone), then the two consumer specs' own rest assertions on the
# base and the cure, with the critic's round 2 tool as it is and with the round 3 copy that
# leaves the page's image-thumb fixture out of keyframes' "every thumb".
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
bash "$D/tools/r3/cells.sh" base webkit-desktop
bash "$D/tools/r3/cells.sh" cure webkit-desktop webkit-phone
bash "$D/tools/r3/run.sh" webkit "$D/tools/critic-r2/sitespec.mjs" "$D/readings/r3/w-sitespec.json" base,cure
bash "$D/tools/r3/run.sh" webkit "$D/tools/r3/sitespec.mjs" "$D/readings/r3/w-sitespec-noi.json" base,cure
