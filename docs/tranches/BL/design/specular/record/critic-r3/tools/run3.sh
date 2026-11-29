#!/usr/bin/env bash
# run3.sh <engine>: crit3.mjs on four grounds, then round 1's witness.mjs (harness/witness.mjs)
# on the cure in dark plain and light busy and on the base in dark plain. Each under
# serve2.mjs (both trees served, servers stopped on exit). Run under the guard, inside
# seatlock.py; a WebKit run under `guarded --exclusive webkit`.
set -u
E=$1
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular; T=$S/trees; R=$S/record/critic-r3; H=$R/tools
B=$T/critic-r3-base/dist-demo; C=$T/critic-r3-cure/dist-demo
echo "start $(date -u +%FT%TZ)"
node $H/serve2.mjs $B $C $H/crit3.mjs --engine $E --out $R/crit3-$E.json; echo "crit3 exit $? $(date -u +%T)"
for tg in cure:dark-plain cure:light-busy base:dark-plain; do t=${tg%%:*}; g=${tg##*:}
  node $H/serve2.mjs $B $C $H/witness-one.mjs --tree $t --engine $E --grounds $g --out $R/witness-$t-$E-$g.json; echo "witness $t $g exit $? $(date -u +%T)"; done
