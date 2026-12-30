#!/bin/bash
# wk3.sh: the capped column in WebKit, three runs on this lane and one on the lanes ahead.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
for k in 1 2 3; do ONLY=capped node marks.mjs cure2 webkit; done > ../readings/capped-webkit.log 2>&1
ONLY=capped node marks.mjs ahead2 webkit >> ../readings/capped-webkit.log 2>&1
exit 0
