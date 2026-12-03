#!/usr/bin/env bash
# reduce-read.sh: release-10-1-3.spec.ts whole in Chromium with Reduce Motion on as a context option
# (r1013-reduce.config.ts), light and dark, on the merge and on 11.1.4, whose spec file is the same.
# Run it once under  guarded --timeout 30 -- tools/critic-r4/reduce-read.sh ; nothing is retried.
set -eu
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r4
R=$H/readings/critic-r4
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r4-pw
[ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded" >&2; exit 2; }
for t in merge:critic-r4:5427 v1114:critic-r4-1114:5429; do
    IFS=: read -r name dir port <<< "$t"
    for scheme in light dark; do
        rc=0
        env TREE="$H/trees/$dir" PORT=$port SCHEME=$scheme MOTION=reduce OUT="$OUTS/reduce-$name-$scheme" \
            REPORT="$R/r1013ctx-chromium-$name-$scheme-reduce.json" \
            node "$PW" test -c "$S/r1013-reduce.config.ts" --project chromium --workers=1 \
            > "$R/r1013ctx-chromium-$name-$scheme-reduce.log" 2>&1 || rc=$?
        echo "[$(date +%H:%M:%S)] $name $scheme exit $rc"
    done
done
