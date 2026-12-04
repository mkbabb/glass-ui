#!/bin/bash
# Row 167's cells, one run at a time: base and cure, both engines, 1440 by mouse and 390 by touch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
for proj in chromium-desktop chromium-phone webkit-desktop webkit-phone; do
    for t in base r167; do
        bash "$L/run-cells.sh" "$t" "$proj" 5391 "r2-$t-r167-$proj" "sheet tap" || true
    done
done
echo done
