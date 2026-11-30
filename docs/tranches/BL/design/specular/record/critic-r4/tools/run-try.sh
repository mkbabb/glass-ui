#!/usr/bin/env bash
# run-try.sh <engine>: crit4.mjs's creation cells and the build seat's btnstate.mjs (dark
# plain) with the cure served as "base" and the trial tree (trees/critic-r4-try: the state
# light riding the registered --specular-intensity) as "cure". Under the guard and seatlock.
set -u
E=$1
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular; T=$S/trees; R=$S/record/critic-r4; H=$R/tools
B=$T/critic-r4-cure/dist-demo; C=$T/critic-r4-try/dist-demo
cd /Users/mkbabb/Programming/glass-ui
echo "start $(date +%T)"
node $H/serve2.mjs $B $C $H/crit4.mjs --engine $E --cells create --out $R/crit4-$E-try2.json; echo "crit4 exit $? $(date +%T)"
node $H/serve2.mjs $B $C $S/harness/r3/btnstate.mjs --engine $E --grounds dark-plain --out $R/btn-$E-try2.json; echo "btnstate exit $? $(date +%T)"
