#!/usr/bin/env bash
# The witnesses in Chromium: rows 1 to 3 and the rest read, red on v11.4.0 and on the four rows
# alone, green on the head.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/tools/leg.sh
G="after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its"
R="held press let it go|a wheel in a glide's tail|glided it"
"$L" head head chromium - chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce "$G" release-10-1-3.spec.ts release-10-1-2.spec.ts
"$L" row3 row3 chromium - chromium-headless-new,coarse-touch "$R" release-10-1-2.spec.ts
"$L" base base chromium - chromium-headless-new,coarse-touch "$G" release-10-1-3.spec.ts release-10-1-2.spec.ts
