#!/usr/bin/env bash
# chain-rest.sh: after chain-browser.sh chromium. The guard stopped its intent probe at 45 minutes (exit 124), after
# two machine-wide pauses of 15 minutes each (the guard's and the zone's logs are silent through both); scroll,
# scrollEnd and flick were read (chromium-intent-stopped.json). This reads the intent cells it did not reach, once, in
# two shorter runs, B-1's edges first in both engines (the Mac sleeps between short dark wakes through the round),
# then the rest of the WebKit set: the intent cells in two more runs, the cure cells, and the 10.1.3 spec in dark. One guarded step at a time (WebKit under --exclusive webkit); a refused or stopped step is
# logged and not retried.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
R=$H/readings/critic-r5
S=$H/tools/critic-r5
T=$H/trees
G=/Users/mkbabb/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r5-pw
M=$T/critic-r5
V=$T/critic-r5-1114
for t in "$M" "$V"; do [ "$(git -C "$t" rev-parse --show-toplevel)" = "$t" ] || { echo "not a tree's top: $t" >&2; exit 2; }; done
CL=$R/chain-rest.log
step() {
    local name=$1; shift
    echo "$(date '+%H:%M:%S') start $name" >> "$CL"
    local rc=0
    "$@" > "$R/$name.log" 2>&1 < /dev/null || rc=$?
    echo "$(date '+%H:%M:%S') end $name exit $rc" >> "$CL"
}
A=emptyStillPress,emptyPressPad,emptyPressPadEnd,emptyTwoSeats,emptyColumn,emptyMovedPress,facePressEndPad,emptyTouch,emptyScroll
B=stillPress,stillPressSeat,ef300,fe300,scrollFaceEnd,pressMoved,stillFace
C=scroll,scrollEnd,flick
CURE=rest,slow,restSearch,crossEF,crossFE,face,tap,touchHover,pressDesk,vRest,vFace,refold,along
WK=(--exclusive webkit)
echo "# $(date '+%Y-%m-%d %H:%M:%S') chain-rest.sh" >> "$CL"
step probe-intentA-chromium "$G" --timeout 30 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intentA.json" "$A" rc3,merge,v1114 all
step rm-check-webkit "$G" "${WK[@]}" --timeout 5 -- env ENGINE=webkit OUT="$OUTS/rm-webkit" REPORT="$R/rm-check-webkit.json" node "$PW" test -c "$S/rm-check.config.ts" --workers=1
step probe-intentA-webkit "$G" "${WK[@]}" --timeout 30 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intentA.json" "$A" rc3,merge,v1114 all
step probe-intentB-chromium "$G" --timeout 30 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intentB.json" "$B" rc3,merge,v1114 all
step probe-intentB-webkit "$G" "${WK[@]}" --timeout 30 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intentB.json" "$B" rc3,merge,v1114 all
step probe-intentC-webkit "$G" "${WK[@]}" --timeout 20 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intentC.json" "$C" rc3,merge,v1114 all
step probe-cure-webkit "$G" "${WK[@]}" --timeout 40 -- node "$S/probe.mjs" webkit "$R/webkit-cure.json" "$CURE" rc3,merge,v1114 all
spec() { # spec <tree> <label> <port> <scheme> <motion> <timeout ms>: the env and command, every path absolute
    echo "env TREE=$1 PORT=$3 SCHEME=$4 MOTION=$5 TIMEOUT=$6 OUT=$OUTS/webkit-$2-$4-$5 REPORT=$R/r1013-webkit-$2-$4-$5.json node $PW test -c $H/tools/build-r5/r1013.config.ts --project webkit --workers=1"
}
step r1013-webkit-merge-dark-reduce "$G" "${WK[@]}" --timeout 25 -- $(spec "$M" merge 5581 dark reduce 20000)
step r1013-webkit-v1114-dark-reduce "$G" "${WK[@]}" --timeout 25 -- $(spec "$V" v1114 5582 dark reduce 20000)
step r1013-webkit-merge-dark-no-preference "$G" "${WK[@]}" --timeout 20 -- $(spec "$M" merge 5583 dark no-preference 60000)
echo "$(date '+%H:%M:%S') chain-rest done" >> "$CL"
