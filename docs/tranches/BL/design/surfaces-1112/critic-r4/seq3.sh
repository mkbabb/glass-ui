#!/bin/bash
# seq3.sh: where the exits spec's (4, 4) press lands on a top and a left Sheet, both trees;
# then the spec's standing top and left by outside cells at 1440, one run at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
log=$L/readings/c4/seq3.log
step() { echo "== $(date +%H:%M:%S) $1 $5" >> "$log"; bash "$L/critic-r4/$1" "${@:2}" >> "$log" 2>&1 || true; }
for t in st base; do
    for p in chromium-phone chromium-desktop webkit-desktop; do
        step run.sh c4-$t $p 4716${#t} corner-$t-$p "c4 corner"
    done
done
step exits.sh c4-st chromium-desktop 47152 xo-st-chromium-desktop "standing · Sheet (top|left) by outside"
step exits.sh c4-st webkit-desktop 47152 xo-st-webkit-desktop "standing · Sheet (top|left) by outside"
step exits.sh c4-base chromium-desktop 47151 xo-base-chromium-desktop "standing · Sheet (top|left) by outside"
step exits.sh c4-base webkit-desktop 47151 xo-base-webkit-desktop "standing · Sheet (top|left) by outside"
echo "== $(date +%H:%M:%S) done" >> "$log"
