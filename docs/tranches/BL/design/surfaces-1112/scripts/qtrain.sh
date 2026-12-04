#!/bin/bash
# After the WebKit queue (pid $1) ends: the train stack (tree ov) in Chromium at both forms.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
while kill -0 "$1" 2> /dev/null; do sleep 20; done
bash "$L/cells.sh" ov chromium-phone 5395 "ov-chromium-phone" "reads|sheet tap|shadow modal|ha sheet" || true
bash "$L/cells.sh" ov chromium-desktop 5395 "ov-chromium-desktop" "reads|sheet tap|shadow modal" || true
echo done
