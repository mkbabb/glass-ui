#!/bin/bash
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r3 || exit 1
R=../../readings/critic-r3
node masks.mjs ahead webkit > $R/masks-webkit.log 2>&1; node masks.mjs cure webkit >> $R/masks-webkit.log 2>&1
node attack.mjs cure webkit > $R/attack-webkit.log 2>&1
echo done >> $R/attack-webkit.log
