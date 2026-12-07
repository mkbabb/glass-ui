#!/usr/bin/env bash
# webkit2.sh: round 2's Playwright WebKit runs, each its own short `guarded --exclusive webkit`
# call, one after another (one heavy run at a time). A refused or stopped call is logged and
# the next goes on; nothing is retried.
#   1. pop2.mjs: the popover witness (B1) on base2, r1on2, b1;
#   2. pop2.mjs on the 11.2.1 stack: land-r1 and land-cure (collapse and the idle window);
#   3. probe.mjs people=1, 3, 6 on base2 and b1;
#   4. probe.mjs hold=none on r1on2 and b1, two contexts a call (rc.5's RED is round 1's
#      readings/witness-webkit.json: no dock source changed between rc.5 and v11.2.0).
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission
R=$L/readings/r2
cd "$L" || exit 1
g() { ~/.claude/guard/guarded --exclusive webkit --timeout "$1" -- "${@:2}"; echo "exit $? at $(date +%H:%M:%S)"; }
SCENES=collapse-press,collapse-keyboard,idle-press g 20 node tools/pop2.mjs webkit "$R/pop-webkit.json" > "$R/pop-webkit.log" 2>&1
TREES=land-r1,land-cure SCENES=collapse-press,collapse-keyboard,idle-press g 15 node tools/pop2.mjs webkit "$R/pop-stack-webkit.json" light-1440-fine-full,dark-390-coarse-reduce > "$R/pop-stack-webkit.log" 2>&1
for n in 1 3 6; do
  TREES=base2,b1 DWELL=0 QUERY="people=$n&hold=none" g 15 node tools/probe.mjs webkit "$R/people$n-webkit.json" light-1440-fine-full,dark-390-coarse-full,light-390-coarse-reduce > "$R/people$n-webkit.log" 2>&1
done
i=0
for pair in light-1440-fine-full,light-390-coarse-full light-1440-fine-reduce,light-390-coarse-reduce dark-1440-fine-full,dark-390-coarse-reduce; do
  i=$((i + 1))
  TREES=r1on2,b1 QUERY="hold=none" g 20 node tools/probe.mjs webkit "$R/witness-webkit-$i.json" "$pair" > "$R/witness-webkit-$i.log" 2>&1
done
