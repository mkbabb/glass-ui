#!/bin/bash
# The stack (every built row) in Chromium, then the base and the stack in WebKit, one run at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
bash "$L/cells.sh" st chromium-desktop 5394 "st-chromium-desktop" "reads|sheet tap|shadow modal" || true
bash "$L/cells.sh" st chromium-phone 5394 "st-chromium-phone" "reads|sheet tap|shadow modal|ha sheet" || true
bash "$L/cells.sh" h chromium-phone 5394 "h-touch-chromium-phone" "a touch leaves no hover" || true
for t in h st; do
    bash "$L/cells.sh" "$t" webkit-desktop 5394 "$t-webkit-desktop" "reads|sheet tap" || true
    bash "$L/cells.sh" "$t" webkit-phone 5394 "$t-webkit-phone" "reads|sheet tap" || true
done
echo done
