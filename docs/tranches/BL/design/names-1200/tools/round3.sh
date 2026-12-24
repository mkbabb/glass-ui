#!/usr/bin/env bash
# round3.sh: the third round's gate. The new cells first, on the base and both cures, then every cell on the cure that lands.
# Each run waits for the disk flag to clear, then is tried once. WebKit runs are short and take the machine's lock.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; G=~/.claude/guard/guarded; cd "$S" || exit 1; L=readings/.round3.log; : > $L
clear() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done; }
c() { clear; $G --timeout 25 -- node tools/witness.mjs --build "$1" --eng chromium --only "$2" >> $L 2>&1; echo "exit $? $(date +%H:%M:%S) chromium $1 $2" >> $L; }
w() { clear; $G --exclusive webkit --timeout 10 -- node tools/witness.mjs --build "$1" --eng webkit --only "$2" >> $L 2>&1; echo "exit $? $(date +%H:%M:%S) webkit $1 $2" >> $L; }
clear; date >> $L; $G --timeout 30 -- tools/build.sh base base cure cure onpaths cure-paths >> $L 2>&1; e=$?; echo "exit $e build" >> $L; git -C trees/t checkout -q cure; [ $e = 0 ] || exit 1
NEW='^(ring-ease|detached/gap)'
c cure "$NEW"; w cure "$NEW"; c base '^ring-ease/(value|gaggle)/'; w base '^ring-ease/(value|gaggle)/'; echo NEWDONE >> $L
w cure-paths '^demo-ring'; w cure-paths '^(ring-ease|detached|config|demo-config|demo-skip)'
c cure-paths '.'
w cure-paths '^(names|press|capsule|slider|marks|metric|reveal|warp|easing|atlas-tests|active|reduce)'; w cure-paths '^ring/'
c cure '^(detached|config|demo-config)'; w cure '^(detached|config|demo-config)'
echo BROWSERSDONE >> $L
for r in cure onpaths; do l=$([ $r = cure ] && echo cure || echo cure-paths)
  clear; $G --timeout 30 -- tools/lib.sh $r $l >> $L 2>&1; echo "exit $? lib $l" >> $L
  $G --timeout 20 -- bash -c "cd '$S/trees/t' && node scripts/verify-export-types.mjs" > readings/package-$l.txt 2>&1; echo "exit $? verify:package $l" >> $L
  $G --timeout 15 -- tools/fixture.sh $l >> $L 2>&1; echo "exit $? fixture $l" >> $L
  clear; $G --timeout 40 -- tools/unit.sh $r $l >> $L 2>&1; echo "exit $? unit $l" >> $L; done
git -C trees/t checkout -q cure; echo ALLDONE >> $L
