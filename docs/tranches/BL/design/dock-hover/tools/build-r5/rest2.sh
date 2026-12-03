#!/usr/bin/env bash
# rest2.sh: the rest of round 5's browser readings after rest.sh was stopped (it waited for the machine's one WebKit
# lock before each step, behind other sessions' runs). In priority order, each step its own guarded call (WebKit under
# --exclusive webkit), none retried, and none started after the deadline (08:15 on 2026-12-03); a step past it is
# logged as not run. Steps in readings/build-r5/chain-rest2.log.
#   1 emptyPressPad and emptyStillPress on the round-4 critic's page of its form (fixR4, read only), Chromium
#   2-3 the 10.1.3 spec in WebKit, light, Reduce Motion on (contextOptions): the merge, then 11.1.4
#   4 the fixR4 cells in WebKit
#   5-7 the spec in WebKit, dark: the merge with Reduce Motion off, then on, then 11.1.4 with it on
set -u
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
S=$H/tools/build-r5
R=$H/readings/build-r5
T=$H/trees
G=$HOME/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/r5-pw
export R S PW OUTS
DEADLINE=$(date -j -f '%Y-%m-%d %H:%M' '2026-12-03 08:15' +%s)
STEPS=$R/chain-rest2.log
step() { # step <name> <cmd...>
    local name=$1; shift
    if [ "$(date +%s)" -gt "$DEADLINE" ]; then echo "[$(date +%H:%M:%S)] not run $name: past the deadline" >> "$STEPS"; return 0; fi
    echo "[$(date +%H:%M:%S)] start $name" >> "$STEPS"
    "$@" > "$R/$name.log" 2>&1
    local rc=$?
    echo "[$(date +%H:%M:%S)] end $name exit $rc$(grep -m1 -o '^\[guarded\] REFUSED.*' "$R/$name.log" | sed 's/^/ /')" >> "$STEPS"
}
spec() { # spec <engine> <tree> <label> <port> <scheme> <motion> <timeout ms>
    env TREE="$2" PORT="$4" SCHEME="$5" MOTION="$6" TIMEOUT="$7" OUT="$OUTS/$1-$3-$5-$6" \
        REPORT="$R/r1013-$1-$3-$5-$6.json" node "$PW" test -c "$S/r1013.config.ts" --project "$1" --workers=1
}
WK=(--exclusive webkit)
echo "[$(date +%H:%M:%S)] rest2" >> "$STEPS"
step probe-fixR4-chromium "$G" --timeout 15 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intent-fixR4.json" emptyPressPad,emptyStillPress fixR4 all
step r1013-webkit-merge-light-reduce "$G" "${WK[@]}" --timeout 25 -- bash -c "$(declare -f spec); spec webkit '$T/r5-merge' merge 5475 light reduce 20000"
step r1013-webkit-v1114-light-reduce "$G" "${WK[@]}" --timeout 25 -- bash -c "$(declare -f spec); spec webkit '$T/r5-1114' v1114 5477 light reduce 20000"
step probe-fixR4-webkit "$G" "${WK[@]}" --timeout 15 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intent-fixR4.json" emptyPressPad,emptyStillPress fixR4 all
step r1013-webkit-merge-dark-no-preference "$G" "${WK[@]}" --timeout 20 -- bash -c "$(declare -f spec); spec webkit '$T/r5-merge' merge 5475 dark no-preference 60000"
step r1013-webkit-merge-dark-reduce "$G" "${WK[@]}" --timeout 25 -- bash -c "$(declare -f spec); spec webkit '$T/r5-merge' merge 5475 dark reduce 20000"
step r1013-webkit-v1114-dark-reduce "$G" "${WK[@]}" --timeout 25 -- bash -c "$(declare -f spec); spec webkit '$T/r5-1114' v1114 5477 dark reduce 20000"
echo "[$(date +%H:%M:%S)] rest2 done" >> "$STEPS"
