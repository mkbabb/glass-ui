#!/usr/bin/env bash
# webkit-cells.sh: the still cell in Playwright WebKit in one hold of the WebKit lock, run by
# the caller under `guarded --exclusive webkit`: the base and the cure at the desktop form, the
# cure at the phone form.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-press
bash "$D/tools/critic-r3/cells.sh" base webkit-desktop
bash "$D/tools/critic-r3/cells.sh" cure webkit-desktop webkit-phone
