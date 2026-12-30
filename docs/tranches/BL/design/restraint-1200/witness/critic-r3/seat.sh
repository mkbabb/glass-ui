#!/bin/bash
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r3 || exit 1
R=../../readings/critic-r3
node marks.mjs cure > $R/marks.log 2>&1; echo marks $?; node region.mjs cure > $R/region.log 2>&1; echo region $?; node ha.mjs cure new > $R/ha.log 2>&1; echo ha $?; node region.mjs ahead > $R/region-ahead.log 2>&1; echo ahead-region $?
