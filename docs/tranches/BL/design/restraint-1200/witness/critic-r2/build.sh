#!/bin/bash
# builds the demo from the critic's own tree and compares it with the seat's
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200; T=$R/trees/c2; L=$R/readings/critic-r2; mkdir -p $L
cd $T || exit 1
~/.claude/guard/guarded --timeout 20 -- npm run demo:dist:build > $L/build-demo.log 2>&1; echo "demo $?" >> $L/steps.log
