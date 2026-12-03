#!/usr/bin/env bash
# chain-d.sh: the round-5 critic's last browser set, read once, after chain-rest.sh was stopped (the Mac slept between
# short dark wakes, and its first step read 11 cells in 11 minutes). B-1's edges the build seat did not read (the five
# new cells, and emptyPressPadEnd in WebKit), on rc.3, the merge and 11.1.4, in two combinations (light with Reduce
# Motion off, dark with it on): Chromium, then the Reduce Motion check and the same cells in WebKit. One guarded step at
# a time (WebKit under --exclusive webkit); a refused or stopped step is logged and not retried.
set -euo pipefail
H=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-hover
R=$H/readings/critic-r5
S=$H/tools/critic-r5
G=/Users/mkbabb/.claude/guard/guarded
PW=/Users/mkbabb/Programming/glass-ui/node_modules/@playwright/test/cli.js
OUTS=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/critic-r5-pw
CL=$R/chain-d.log
step() {
    local name=$1; shift
    echo "$(date '+%H:%M:%S') start $name" >> "$CL"
    local rc=0
    "$@" > "$R/$name.log" 2>&1 < /dev/null || rc=$?
    echo "$(date '+%H:%M:%S') end $name exit $rc" >> "$CL"
}
D=emptyTwoSeats,emptyColumn,emptyMovedPress,facePressEndPad,emptyTouch,emptyPressPadEnd
echo "# $(date '+%Y-%m-%d %H:%M:%S') chain-d.sh" >> "$CL"
step probe-intentD-chromium "$G" --timeout 60 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intentD.json" "$D" rc3,merge,v1114 two
step rm-check-webkit "$G" --exclusive webkit --timeout 10 -- env ENGINE=webkit OUT="$OUTS/rm-webkit" REPORT="$R/rm-check-webkit.json" node "$PW" test -c "$S/rm-check.config.ts" --workers=1
step probe-intentD-webkit "$G" --exclusive webkit --timeout 60 -- node "$S/probe-intent.mjs" webkit "$R/webkit-intentD.json" "$D" rc3,merge,v1114 two
echo "$(date '+%H:%M:%S') chain-d done" >> "$CL"
