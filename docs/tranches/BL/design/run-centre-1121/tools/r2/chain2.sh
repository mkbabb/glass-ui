#!/usr/bin/env bash
# chain2.sh: the round-2 witness on r2-6, each step its own guarded call, one after another:
# Chromium batch b, the caps on the coarse contexts in Chromium (where r2-4 read the touch
# slop's right-to-left scroll width) with the narrow scene at 360 coarse, then WebKit batches a and b under --exclusive webkit.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
R=$L/readings/r2
G=$HOME/.claude/guard/guarded
step() { echo "$(date '+%F %T') start $1" >> $R/chain.log; }
done_() { echo "$(date '+%F %T') end $1 exit $2" >> $R/chain.log; }
step "chromium b r2-6"
$G --timeout 45 -- bash $L/tools/r2/runs.sh chromium b r2-6 > $R/chromium-b.run.log 2>&1; done_ "chromium b r2-6" $?
step "chromium coarse caps r2-6"
( cd $L && SCENES=caps,rcaps,narrow TREES=base2,r2-6 $G --timeout 30 -- node tools/r2/probe2.mjs chromium readings/r2/chromium-coarse-caps-r2-6.json dark-390-coarse-full,dark-375-coarse-full,light-360-coarse-full > readings/r2/chromium-coarse-caps-r2-6.log 2>&1 ); done_ "chromium coarse caps r2-6" $?
step "webkit a r2-6"
$G --exclusive webkit --timeout 45 -- bash $L/tools/r2/runs.sh webkit a r2-6 > $R/webkit-a.run.log 2>&1; done_ "webkit a r2-6" $?
step "webkit b r2-6"
$G --exclusive webkit --timeout 45 -- bash $L/tools/r2/runs.sh webkit b r2-6 > $R/webkit-b.run.log 2>&1; done_ "webkit b r2-6" $?
