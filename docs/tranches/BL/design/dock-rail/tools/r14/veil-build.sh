#!/usr/bin/env bash
# veil-build.sh (round 14, B3): the cure's type-checks, then the pages the veil reads need, each its own
# guarded light run, one at a time: the lane's witness page (tools/r10/slim, slim-dist-r6) on b14-cure and
# b14-pre, and the capsule lane's critic-r3 page (copied to tools/r14/veilcap/slim, slim-dist) on b14-base,
# b14-pre and b14-cure, each from the tree's own source.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
G=~/.claude/guard/guarded
R=$L/readings/r14
C=$L/trees/b14-cure
cd "$C" || exit 1
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.src.json 2>&1 | grep -v -E 'ARMED|^\s*$' | tail -6; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-src.txt"
echo "$(date +%T) cure tsc-src $(tail -1 "$R/cure.tsc-src.txt")"
{ $G --light --timeout 15 -- node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json 2>&1 | grep -E 'error TS' | head -10; echo "rc=${PIPESTATUS[0]}"; } > "$R/cure.tsc-test.txt"
echo "$(date +%T) cure tsc-test $(tail -1 "$R/cure.tsc-test.txt")"
for t in b14-cure b14-pre; do
  echo "$(date +%T) build $t r6"; $G --light --timeout 15 -- bash $L/tools/r10/build.sh $L/trees/$t r6 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done
for t in b14-base b14-pre b14-cure; do
  echo "$(date +%T) build $t veilcap"; $G --light --timeout 15 -- bash $L/tools/r14/veilcap/build.sh $L/trees/$t 2>&1 | grep -v ARMED | tail -3; echo "rc=${PIPESTATUS[0]}"
done
echo "$(date +%T) veil builds done"
