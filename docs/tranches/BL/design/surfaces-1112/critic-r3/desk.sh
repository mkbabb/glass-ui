#!/bin/bash
# desk.sh: the 1440 runs left after the round 3 queue stopped, one at a time.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
R=$L/critic-r3/run.sh
for spec in "c3-st chromium-desktop 5391 st-chromium-desktop" "c3-base chromium-desktop 5392 base-chromium-desktop" "c3-base webkit-desktop 5392 base-webkit-desktop"; do
    set -- $spec
    echo "== $(date +%H:%M:%S) $4"
    "$R" "$1" "$2" "$3" "$4"
done
echo "== $(date +%H:%M:%S) done"
