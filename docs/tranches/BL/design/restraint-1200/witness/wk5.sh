#!/bin/bash
# wk5.sh: Home Assistant's folds with the lines of its letter and value.js's capped column three times, in WebKit, over the last witness page.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
node ha.mjs cure5 new webkit > ../readings/ha-cure4-webkit.log 2>&1; a=$?
for k in 1 2 3; do ONLY=capped node marks.mjs cure5 webkit; done > ../readings/capped-r3-webkit.log 2>&1
echo "wk5 $a $? $(date +%T)" >> ../readings/wkq3.log
