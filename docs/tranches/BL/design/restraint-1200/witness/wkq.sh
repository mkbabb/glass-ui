#!/bin/bash
# wkq.sh: the WebKit runs, each its own hold of the lock.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
G=~/.claude/guard/guarded
$G --exclusive webkit --timeout 14 -- bash wk1.sh; echo "wk1 $? $(date +%T)" >> ../readings/wkq.log
for n in 1 2 3 4; do $G --exclusive webkit --timeout 14 -- bash wk2.sh $n; echo "wk2 $n $? $(date +%T)" >> ../readings/wkq.log; done
