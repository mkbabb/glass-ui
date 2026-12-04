#!/bin/bash
# The reads spec in Chromium, base and each cure tree, at 1440 and 390, one run at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
for proj in chromium-desktop chromium-phone; do
    for t in h r67 r218 r65; do
        bash "$L/cells.sh" "$t" "$proj" 5392 "reads-$t-$proj" "reads" || true
    done
done
echo done
