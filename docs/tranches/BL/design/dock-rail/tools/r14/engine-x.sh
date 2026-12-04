#!/usr/bin/env bash
# engine-x.sh <chromium|webkit> (round 14): one cell more after the chain, the fold with the dock opened again two
# frames in (round 10's `fold-refold`: REFOLD=2), so a seat that ends where it started is read taking up the strength
# its copy shows, now that the strength is a filter. 2 reads on b14-r12 and b14-cure, the painted read, to
# readings/r14/. Run under guarded (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
E="$1"
cd "$L/tools/r14/painted" || exit 1
echo "$(date +%T) $E fold-refold"
REFOLD=2 REPS=2 node probe.mjs "$E" "$L/readings/r14/$E-fold-refold.json" fold b14-r12,b14-cure; echo "rc=$?"
