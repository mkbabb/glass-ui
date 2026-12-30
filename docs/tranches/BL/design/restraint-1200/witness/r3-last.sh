#!/bin/bash
# r3-last.sh: once the disk flag clears, the last witness page, the capped panel in Chromium with the new lines and the old, then one WebKit hold.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
G=~/.claude/guard/guarded; R=../readings; say() { echo "$1 $2 $(date +%T)" >> $R/r3-steps.log; }
for i in $(seq 1 360); do [ -e ~/.claude/guard/DISK-LOW ] || break; sleep 30; done
$G --timeout 10 -- node build.mjs ../trees/t cure5 > $R/build-cure5.log 2>&1; say cure5 $?
ONLY=capped $G --timeout 6 -- node marks.mjs cure5 > $R/capped-r3-chromium.log 2>&1; say capped $?
CAPPED=old ONLY=capped $G --timeout 6 -- node marks.mjs cure5 > $R/capped-r3-old-chromium.log 2>&1; say capped-old $?
$G --exclusive webkit --timeout 10 -- bash wk5.sh > $R/wk5.out 2>&1; say wk5 $?
