#!/usr/bin/env bash
# reduce-1114.sh: reduce-read.sh's run on 11.1.4, light only, the control for the merge's light run
# (reduce-read.sh was stopped after that run). Run it once under  guarded --timeout 30 -- tools/critic-r4/reduce-1114.sh
set -eu
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r4
R=$H/readings/critic-r4
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r4-pw
[ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded" >&2; exit 2; }
rc=0
env TREE="$H/trees/critic-r4-1114" PORT=5429 SCHEME=light MOTION=reduce OUT="$OUTS/reduce-v1114-light" \
    REPORT="$R/r1013ctx-chromium-v1114-light-reduce.json" \
    node "$PW" test -c "$S/r1013-reduce.config.ts" --project chromium --workers=1 \
    > "$R/r1013ctx-chromium-v1114-light-reduce.log" 2>&1 || rc=$?
echo "[$(date +%H:%M:%S)] v1114 light exit $rc"
