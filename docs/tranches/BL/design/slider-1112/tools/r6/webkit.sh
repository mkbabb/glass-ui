#!/usr/bin/env bash
# webkit.sh: round 6's Playwright WebKit cells, in one run of the WebKit lock (taps only):
# the round-5 critic's wkf on the heads and both rounds' cures, its wtap on round 6's cures,
# then the round-4 critic's pdef, tap and taphover and the round-3 critic's vjs on round 6's
# cures. Each probe launches one browser at a time. Run under guarded --exclusive webkit.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
O=$D/record/r6
"$D/tools/r6/run.sh" r5 webkit "$O/w-6kf.json" h6k,c6k,x20k,b12k,c12k,x12k wkf
"$D/tools/r6/run.sh" r5 webkit "$O/w-6tap.json" x20d,x12d wtap
"$D/tools/r6/run.sh" r4 webkit "$O/w-6r4.json" x20,x12 pdef,tap,taphover
"$D/tools/r6/run.sh" r3 webkit "$O/w-6vjs.json" x20,x12 vjs
