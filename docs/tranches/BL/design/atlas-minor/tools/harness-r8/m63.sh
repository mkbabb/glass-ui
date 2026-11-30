#!/usr/bin/env bash
# m63.sh (round 7 critic): M-6 and M-3 alone on the head (trees/c7-m63), in Chromium: build, serve
# inside this guarded call, and the builder's card cells and the head beside it.
#   ~/.claude/guard/guarded --timeout 15 -- ./m63.sh
set -euo pipefail
HERE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/harness-c7
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/trees
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/data-c7
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/logs-c7
[ -d "$T/c7-m63/.git" ]
"$HERE/build-tree.sh" "$T/c7-m63" > "$L/build-c7-m63.log" 2>&1
"$HERE/serve.sh" "$T/c7-m63" 5496 > "$L/serve-c7-m63.log" 2>&1 &
"$HERE/serve.sh" "$T/c7-base" 5491 > "$L/serve-c7-base-m63.log" 2>&1 &
for p in 5496 5491; do for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done; done
cd "$HERE" && node probe.mjs chromium 5496 "$D/m63-chromium.json" cards-table-390,cards-grid-390,vcards-shrink-390,sticky-1440
cd "$HERE" && node probe.mjs chromium 5491 "$D/m63-base-chromium.json" cards-table-390,cards-grid-390
rm -f /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor/tools/logs-c7/ch-step
