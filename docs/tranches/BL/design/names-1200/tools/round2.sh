#!/usr/bin/env bash
# round2.sh: the second round's gate on the base, on round 1's cure (its new cells only) and on the cure.
# Each run waits for the disk flag to clear, then is tried once. WebKit runs are short and take the machine's lock.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; G=~/.claude/guard/guarded; cd "$S" || exit 1; L=readings/.round2.log; : > $L
clear() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done; }
c() { clear; $G --timeout 25 -- node tools/witness.mjs --build "$1" --eng chromium --only "$2" >> $L 2>&1; echo "exit $? $(date +%H:%M:%S) chromium $1 $2" >> $L; }
w() { clear; $G --exclusive webkit --timeout 10 -- node tools/witness.mjs --build "$1" --eng webkit --only "$2" >> $L 2>&1; echo "exit $? $(date +%H:%M:%S) webkit $1 $2" >> $L; }
NEW='^(detached|atlas-tests|reduce)'
[ "${SKIP_BUILD:-}" ] || { clear; date >> $L; $G --timeout 30 -- tools/build.sh base base round1 cure-r1 cure cure >> $L 2>&1; e=$?; echo "exit $e build" >> $L; [ $e = 0 ] || exit 1; }
c base '^detached'; c cure-r1 '^detached'; c cure "$NEW"; c base '^reduce'
w base '^detached'; w cure-r1 '^detached'; w cure "$NEW"; w base '^reduce'
c cure '^(?!detached|atlas-tests|reduce)'
for g in '^(names|press|capsule|slider|marks|metric|reveal|warp|easing)' '^(config|demo-config|demo-skip)' '^ring/' '^demo-ring'; do w cure "$g"; done
clear; $G --timeout 30 -- tools/lib.sh cure cure >> $L 2>&1; echo "exit $? lib" >> $L
$G --timeout 20 -- bash -c "cd '$S/trees/t' && node scripts/verify-export-types.mjs" > readings/package-cure.txt 2>&1; echo "exit $? verify:package" >> $L
$G --timeout 15 -- tools/fixture.sh cure >> $L 2>&1; echo "exit $? fixture" >> $L
clear; $G --timeout 40 -- tools/unit.sh cure cure >> $L 2>&1; echo "exit $? unit" >> $L
echo ALLDONE >> $L
