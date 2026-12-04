#!/bin/bash
# seq4.sh: the exits spec's standing top and left Sheet by outside cells with the press moved
# to the far corner (critic-r4/r68-standing-outside.patch), both trees, one run at a time.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
log=$L/readings/c4/seq4.log
step() { echo "== $(date +%H:%M:%S) $1 $5" >> "$log"; bash "$L/critic-r4/$1" "${@:2}" >> "$log" 2>&1 || true; }
for t in st base; do
    for p in chromium-phone chromium-desktop webkit-desktop; do
        step exits.sh c4-$t $p 4717${#t} xf-$t-$p "standing · Sheet (top|left) by outside"
    done
done
echo "== $(date +%H:%M:%S) done" >> "$log"
