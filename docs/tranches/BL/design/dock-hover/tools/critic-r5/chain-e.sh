#!/usr/bin/env bash
# chain-e.sh: the round-5 critic's last set, read once, after the Mac woke at 12:02 (lid). The 10.1.3 spec in WebKit in
# dark with Reduce Motion on, on the merge and on 11.1.4 (contextOptions, tools/build-r5/r1013.config.ts, cells cut to
# 20 s as the build seat ran them); the Chromium intent and cure cells the stopped runs did not reach; then the spec in
# WebKit in dark with Reduce Motion off on the merge. One guarded step at a time (WebKit under --exclusive webkit); a
# refused or stopped step is logged and not retried.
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
CL=$R/chain-e.log
step() {
    local name=$1; shift
    echo "$(date '+%H:%M:%S') start $name" >> "$CL"
    local rc=0
    "$@" > "$R/$name.log" 2>&1 < /dev/null || rc=$?
    echo "$(date '+%H:%M:%S') end $name exit $rc" >> "$CL"
}
spec() { # spec <tree> <label> <port> <scheme> <motion> <timeout ms>: the env and command, every path absolute
    echo "env TREE=$1 PORT=$3 SCHEME=$4 MOTION=$5 TIMEOUT=$6 OUT=$OUTS/webkit-$2-$4-$5 REPORT=$R/r1013-webkit-$2-$4-$5.json node $PW test -c $H/tools/build-r5/r1013.config.ts --project webkit --workers=1"
}
WK=(--exclusive webkit)
B=stillPress,stillPressSeat,ef300,fe300,scrollFaceEnd,pressMoved,stillFace,emptyScroll
CURE=vRest,vFace,refold,along
echo "# $(date '+%Y-%m-%d %H:%M:%S') chain-e.sh" >> "$CL"
step r1013-webkit-merge-dark-reduce "$G" "${WK[@]}" --timeout 25 -- $(spec "$M" merge 5581 dark reduce 20000)
step r1013-webkit-v1114-dark-reduce "$G" "${WK[@]}" --timeout 25 -- $(spec "$V" v1114 5582 dark reduce 20000)
step probe-intentB-chromium "$G" --timeout 30 -- node "$S/probe-intent.mjs" chromium "$R/chromium-intentB.json" "$B" rc3,merge,v1114 all
step probe-cureB-chromium "$G" --timeout 20 -- node "$S/probe.mjs" chromium "$R/chromium-cureB.json" "$CURE" rc3,merge,v1114 all
step r1013-webkit-merge-dark-no-preference "$G" "${WK[@]}" --timeout 20 -- $(spec "$M" merge 5583 dark no-preference 60000)
echo "$(date '+%H:%M:%S') chain-e done" >> "$CL"
