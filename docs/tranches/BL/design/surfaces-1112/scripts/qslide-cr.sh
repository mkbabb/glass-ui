#!/bin/bash
# The slide cells (rows 65, 71 and 207) in Chromium on the cure trees, one run at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
for proj in chromium-desktop chromium-phone; do
    for t in r65 r71 s207; do
        bash "$L/cells.sh" "$t" "$proj" 5393 "slide-$t-$proj" "rows 65 and 207" || true
    done
done
echo done
