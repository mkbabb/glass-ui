#!/usr/bin/env bash
# run-extra.sh <engine>: round 2's state.mjs (the seats) and the whole page at rest, base
# against cure, on both pages, through serve2.mjs, one probe at a time.
set -u
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular
T=$S/trees; R=$S/record/critic-r3; H=$R/tools; E=$1
node $H/serve2.mjs $T/critic-r3-base/dist-demo $T/critic-r3-cure/dist-demo $S/harness/r2/state.mjs --engine $E --out $R/state-$E.json; echo "state exit $?"
for sp in 1 3; do node $H/serve2.mjs $T/critic-r3-base/dist-demo $T/critic-r3-cure/dist-demo $H/restdiff.mjs --engine $E --sp $sp --out $R/restdiff-sp$sp-$E.json; echo "restdiff sp$sp exit $?"; done
