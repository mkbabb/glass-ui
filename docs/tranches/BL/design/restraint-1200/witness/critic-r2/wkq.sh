#!/bin/bash
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r2 || exit 1
for n in 1 2 3 4; do ~/.claude/guard/guarded --exclusive webkit --timeout 15 -- bash wk.sh $n; echo "wk $n $? $(date +%T)" >> ../../readings/critic-r2/wkq.log; done
