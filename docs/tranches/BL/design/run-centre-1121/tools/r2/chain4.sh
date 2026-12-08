#!/usr/bin/env bash
# chain4.sh: the round-2 witness on r2-7 (the room waits for the measure; the run's mark
# re-reads its seat when the room moves), each step its own guarded call, one after another.
# Chromium first while the WebKit lock is held elsewhere: batches a and b, the caps on the
# coarse contexts, round 1's row (r2-0) through the critique's cells; then the byte readings
# (they check refs out in the tree, so they run between the browser tests); then WebKit under
# --exclusive webkit: batches a and b, and round 1's row with the mark cells on four trees.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121
R=$L/readings/r2
G=$HOME/.claude/guard/guarded
CURE=r2-7
cd "$L" || exit 1
step() { echo "$(date '+%F %T') start $1" >> "$R/chain.log"; }
done_() { echo "$(date '+%F %T') end $1 exit $2" >> "$R/chain.log"; }
RED=caps,vcaps,narrow,nocur3,fitresize,resize2,vfit

step "chromium a $CURE"
$G --timeout 45 -- bash "$L/tools/r2/runs.sh" chromium a "$CURE" > "$R/chromium-a.run.log" 2>&1; done_ "chromium a $CURE" $?
step "chromium b $CURE"
$G --timeout 45 -- bash "$L/tools/r2/runs.sh" chromium b "$CURE" > "$R/chromium-b.run.log" 2>&1; done_ "chromium b $CURE" $?
step "chromium coarse caps $CURE"
SCENES=caps,rcaps,narrow TREES=base2,$CURE $G --timeout 30 -- node tools/r2/probe2.mjs chromium "readings/r2/chromium-coarse-caps-$CURE.json" dark-390-coarse-full,dark-375-coarse-full,light-360-coarse-full > "$R/chromium-coarse-caps-$CURE.log" 2>&1; done_ "chromium coarse caps $CURE" $?
step "chromium r2-0"
SCENES=$RED TREES=r2-0 $G --timeout 30 -- node tools/r2/probe2.mjs chromium readings/r2/chromium-r2-0.json dark-390-coarse-full,light-360-coarse-full,dark-1440-fine-full > "$R/chromium-r2-0.log" 2>&1; done_ "chromium r2-0" $?
step "bytes base2 $CURE"
bash "$L/tools/r2/bytes2.sh" base2 "$CURE" > "$R/bytes.run.log" 2>&1; done_ "bytes base2 $CURE" $?
step "webkit a $CURE"
$G --exclusive webkit --timeout 45 -- bash "$L/tools/r2/runs.sh" webkit a "$CURE" > "$R/webkit-a.run.log" 2>&1; done_ "webkit a $CURE" $?
step "webkit b $CURE"
$G --exclusive webkit --timeout 45 -- bash "$L/tools/r2/runs.sh" webkit b "$CURE" > "$R/webkit-b.run.log" 2>&1; done_ "webkit b $CURE" $?
step "webkit red"
$G --exclusive webkit --timeout 40 -- bash -c "SCENES=$RED TREES=r2-0 node tools/r2/probe2.mjs webkit readings/r2/webkit-r2-0.json light-390-fine-full,light-360-fine-reduce,dark-1440-fine-full,light-1440-fine-reduce > readings/r2/webkit-r2-0.log 2>&1; TREES=base2,r2-0,r2-6,$CURE node tools/r2/mark.mjs webkit readings/r2/mark-webkit.json light-1440-fine-full,dark-390-coarse-full,light-390-fine-full > readings/r2/mark-webkit.log 2>&1"; done_ "webkit red" $?
