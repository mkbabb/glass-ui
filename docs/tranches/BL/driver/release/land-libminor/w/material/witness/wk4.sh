# wk4.sh: round 4's WebKit cells, one browser after another under the one lock. The later builds take the Playwright that pins them.
set -uo pipefail
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material
R() { perl -e 'alarm shift; exec @ARGV' 300 "$@"; }
R node $F/witness/r4.mjs webkit > $F/readings/r4-webkit-2311.log 2>&1
PW=/Users/mkbabb/Programming/gregg/node_modules TAG=-2370 R node $F/witness/r4.mjs webkit > $F/readings/r4-webkit-2370.log 2>&1
