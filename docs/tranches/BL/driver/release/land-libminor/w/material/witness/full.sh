# full.sh: the tree's typecheck, package build and demo build, in that order.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material/trees/mm; test -d "$T/.git"; cd "$T"
npm run build; npm run typecheck; npm run demo:dist:build
