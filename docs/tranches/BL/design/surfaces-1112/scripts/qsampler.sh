#!/bin/bash
# After the train queue (pid $1) ends: the single-sampler cell on the base and the cure, Chromium
# at 1440, then the stack's ha-sheet fling on the final row 167 cut at 390.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
while kill -0 "$1" 2> /dev/null; do sleep 20; done
bash "$L/cells.sh" h chromium-desktop 5396 "sampler-h-chromium-desktop" "samples the page once" || true
bash "$L/cells.sh" r64c chromium-desktop 5396 "sampler-r64c-chromium-desktop" "samples the page once" || true
bash "$L/cells.sh" st chromium-phone 5396 "st2-chromium-phone" "ha sheet|sheet tap" || true
echo done
