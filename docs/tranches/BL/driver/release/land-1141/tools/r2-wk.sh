#!/usr/bin/env bash
# Round 2's witnesses in WebKit, inside one guarded --exclusive webkit call.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; L=$D/tools/leg.sh
ON=$D/readings/wk.on; touch "$ON"; trap 'rm -f "$ON"' EXIT; sleep 8
A="after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its|a rotation"
"$L" head r2all webkit 2287,2370 webkit,webkit-dark-reduce "$A" release-10-1-3.spec.ts release-10-1-2.spec.ts
for t in r2was r2plant r2base; do "$L" $t $t webkit 2287,2370 webkit "a rotation" release-10-1-2.spec.ts; done
