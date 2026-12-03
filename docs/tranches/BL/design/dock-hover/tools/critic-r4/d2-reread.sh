#!/usr/bin/env bash
# d2-reread.sh: one more read of the one WebKit cell that failed in the light, reduce combination
# (390 · right-anchored collapse, D-2), on the merge and on 11.1.4, whose spec file is the same.
# Run it once under  guarded --exclusive webkit --timeout 20 -- tools/critic-r4/d2-reread.sh ; nothing is retried.
set -eu
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/critic-r4
R=$H/readings/critic-r4
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r4-pw
[ -n "${GUARDED_RUN:-}" ] || { echo "run this under guarded" >&2; exit 2; }

for t in merge:critic-r4:5423 v1114:critic-r4-1114:5425; do
    IFS=: read -r name dir port <<< "$t"; rc=0
    env TREE="$H/trees/$dir" PORT=$port SCHEME=light MOTION=reduce OUT="$OUTS/d2-$name" REPORT="$R/d2-webkit-$name-light-reduce.json" \
        node "$PW" test -c "$S/r1013.config.ts" --project webkit --workers=1 -g '390 · right-anchored collapse' \
        > "$R/d2-webkit-$name-light-reduce.log" 2>&1 || rc=$?
    echo "$name exit ${rc}"
done
exit 0
