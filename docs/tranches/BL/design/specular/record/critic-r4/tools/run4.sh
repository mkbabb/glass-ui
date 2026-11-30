#!/usr/bin/env bash
# run4.sh <engine> [grounds for btnstate]: crit4.mjs (this seat's cells), then the build
# seat's harness/r3/btnstate.mjs (B1 and B2) unchanged, each under serve2.mjs (both trees
# served, servers stopped on exit). Run under the guard inside seatlock.py; a WebKit run
# under `guarded --exclusive webkit`.
set -u
E=$1; G=${2:-dark-plain,light-busy}
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular; T=$S/trees; R=$S/record/critic-r4; H=$R/tools
B=$T/critic-r4-base/dist-demo; C=$T/critic-r4-cure/dist-demo
cd /Users/mkbabb/Programming/glass-ui
echo "start $(date +%T)"
node $H/serve2.mjs $B $C $H/crit4.mjs --engine $E --out $R/crit4-$E.json; echo "crit4 exit $? $(date +%T)"
node $H/serve2.mjs $B $C $S/harness/r3/btnstate.mjs --engine $E --grounds $G --out $R/btn-$E.json; echo "btnstate exit $? $(date +%T)"
