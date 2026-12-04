#!/usr/bin/env bash
# witness.sh <engine> <port> <out> <groups> <labels>: builds r6/app at each label that has no
# build yet in trees/sr6-dist (r6/build.sh), then serves and probes them (r6/run.sh). One
# browser run: the page's build is its serve step's.
#   guarded --timeout 30 -- bash r6/witness.sh chromium 5867 c-8 lostall rel4,mb5h,mb8
#   guarded --exclusive webkit --timeout 30 -- bash r6/witness.sh webkit 5868 w-8 lostall rel4,mb5h,mb8
set -euo pipefail
R6="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6"
DIST="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/sr6-dist"
need=""
for l in ${5//,/ }; do [ -f "$DIST/$l/index.html" ] || need="${need:+$need,}$l"; done
if [ -n "$need" ]; then bash "$R6/build.sh" "$need"; fi
bash "$R6/run.sh" "$1" "$2" "$3" "$4" "$5"
