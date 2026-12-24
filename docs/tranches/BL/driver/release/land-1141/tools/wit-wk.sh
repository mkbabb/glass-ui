#!/usr/bin/env bash
# The witnesses in WebKit: rows 1 to 3 and the rest read, red on v11.4.0 and on the four rows
# alone, green on the head.
set -euo pipefail
ON=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/readings/wk.on; touch "$ON"; trap 'rm -f "$ON"' EXIT; sleep 8
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/tools/leg.sh
G="after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its"
R="held press let it go|a wheel in a glide's tail|glided it"
"$L" head head webkit 2287,2370 webkit,webkit-dark-reduce "$G" release-10-1-3.spec.ts release-10-1-2.spec.ts
"$L" row3 row3 webkit 2287,2370 webkit "$R" release-10-1-2.spec.ts
"$L" base base webkit 2287,2370 webkit "$G" release-10-1-3.spec.ts release-10-1-2.spec.ts
