#!/bin/bash
# wk1.sh: one hold of the WebKit lock: marks.mjs, then region.mjs, a browser each.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
node marks.mjs cure2 webkit > ../readings/marks-cure2-webkit.log 2>&1
node region.mjs cure2 webkit > ../readings/region-cure2-webkit.log 2>&1
exit 0
