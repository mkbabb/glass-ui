#!/bin/bash
# After the sampler queue (pid $1) ends: the single-sampler cell on its cure in WebKit at 1440.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
while kill -0 "$1" 2> /dev/null; do sleep 20; done
bash "$L/cells.sh" r64c webkit-desktop 5397 "sampler-r64c-webkit-desktop" "samples the page once" || true
echo done
