#!/usr/bin/env bash
# chain-browser.sh <chromium|webkit>: the round-5 critic's browser readings, one guarded step at a time (WebKit under
# --exclusive webkit), each logged to readings/critic-r5/<step>.log, with its start, end and exit in chain-<engine>.log.
# chromium: the three witness pages, vue-tsc on the merge again (vue-tsc's own binary, stdin closed), the Reduce Motion
#   check, the intent probe (19 cells) and the cure probe (13 cells), on rc.3, the merge and 11.1.4, light and dark,
#   Reduce Motion off and on.
# webkit: the Reduce Motion check, the same two probes, then the 10.1.3 spec in dark (Reduce Motion on for the merge
#   and 11.1.4, off for the merge), carried in contextOptions (tools/build-r5/r1013.config.ts).
# A refused or stopped step is logged and not retried.
set -euo pipefail
E=${1:?usage: chain-browser.sh chromium|webkit}
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
R=$H/readings/critic-r5
S=$H/tools/critic-r5
T=$H/trees
G=/Users/mkbabb/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r5-pw
M=$T/critic-r5
C=$T/critic-r5-rc3
V=$T/critic-r5-1114
for t in "$M" "$C" "$V"; do [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "not a tree's top: $t" >&2; exit 2; }; done
CL=$R/chain-$E.log
step() {
    local name=$1; shift
    echo "$(date '+%H:%M:%S') start $name" >> "$CL"
    local rc=0
    "$@" > "$R/$name.log" 2>&1 < /dev/null || rc=$?
    echo "$(date '+%H:%M:%S') end $name exit $rc" >> "$CL"
}
INTENT=scroll,scrollEnd,flick,stillPress,ef300,fe300,scrollFaceEnd,emptyScroll,pressMoved,stillFace,stillPressSeat,emptyStillPress,emptyPressPad,emptyPressPadEnd,emptyTwoSeats,emptyColumn,emptyMovedPress,facePressEndPad,emptyTouch
CURE=rest,slow,restSearch,crossEF,crossFE,face,tap,touchHover,pressDesk,vRest,vFace,refold,along
echo "# $(date '+%Y-%m-%d %H:%M:%S') chain-browser.sh $E" >> "$CL"
X=()
if [ "$E" = chromium ]; then
    step build-page-merge "$G" --timeout 15 -- "$S/build-witness.sh" "$M" "$T/critic-r5-page-merge"
    step build-page-rc3 "$G" --timeout 15 -- "$S/build-witness.sh" "$C" "$T/critic-r5-page-rc3"
    step build-page-1114 "$G" --timeout 15 -- "$S/build-witness.sh" "$V" "$T/critic-r5-page-1114"
    step vue-tsc-merge-2 "$G" --light --timeout 8 -- bash -c "set -euo pipefail; cd '$M' && for p in tsconfig.json tsconfig.test.json; do echo \"== vue-tsc --noEmit -p \$p\"; rc=0; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p \$p || rc=\$?; echo \"exit \$rc\"; done"
else
    X=(--exclusive webkit)
fi
step "rm-check-$E" "$G" ${X[@]+"${X[@]}"} --timeout 5 -- env ENGINE="$E" OUT="$OUTS/rm-$E" REPORT="$R/rm-check-$E.json" node "$PW" test -c "$S/rm-check.config.ts" --workers=1
step "probe-intent-$E" "$G" ${X[@]+"${X[@]}"} --timeout 45 -- node "$S/probe-intent.mjs" "$E" "$R/$E-intent.json" "$INTENT" rc3,merge,v1114 all
step "probe-cure-$E" "$G" ${X[@]+"${X[@]}"} --timeout 40 -- node "$S/probe.mjs" "$E" "$R/$E-cure.json" "$CURE" rc3,merge,v1114 all
if [ "$E" = webkit ]; then
    spec() { # spec <tree> <label> <port> <scheme> <motion> <timeout ms>: the env and command, every path absolute
        echo "env TREE=$1 PORT=$3 SCHEME=$4 MOTION=$5 TIMEOUT=$6 OUT=$OUTS/webkit-$2-$4-$5 REPORT=$R/r1013-webkit-$2-$4-$5.json node $PW test -c $H/tools/build-r5/r1013.config.ts --project webkit --workers=1"
    }
    step r1013-webkit-merge-dark-reduce "$G" "${X[@]}" --timeout 25 -- $(spec "$M" merge 5581 dark reduce 20000)
    step r1013-webkit-v1114-dark-reduce "$G" "${X[@]}" --timeout 25 -- $(spec "$V" v1114 5582 dark reduce 20000)
    step r1013-webkit-merge-dark-no-preference "$G" "${X[@]}" --timeout 20 -- $(spec "$M" merge 5583 dark no-preference 60000)
fi
echo "$(date '+%H:%M:%S') chain-browser $E done" >> "$CL"
