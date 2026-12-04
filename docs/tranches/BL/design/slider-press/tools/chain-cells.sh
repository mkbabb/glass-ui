#!/usr/bin/env bash
# chain-cells.sh: the still cell on the base (cure's spec) at the desktop forms, then on the
# cure at all four forms, one run at a time.
set -uo pipefail
C=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press/tools/cells.sh
"$C" base webkit-desktop
"$C" cure webkit-desktop
"$C" cure webkit-phone
"$C" base chromium-desktop
"$C" cure chromium-desktop
"$C" cure chromium-phone
echo CHAIN-DONE
