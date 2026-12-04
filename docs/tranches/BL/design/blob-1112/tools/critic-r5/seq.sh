#!/usr/bin/env bash
# seq.sh: the round 5 critic's browser cells, one run at a time, each through the guard.
# WebKit first (the lock is contended), then Chromium's headless shell. A refusal or stop is
# logged and that run is not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
P=$D/tools/critic-r5/probe-c5.mjs
R=$D/readings/critic-r5
echo "webkit queued $(date '+%H:%M:%S')"
"$G" --exclusive webkit --timeout 20 -- "$D/tools/run.sh" "$P" webkit "$R/webkit.json" r5base,r5land \
    "pairColor@light,pairColor@dark,slowPauseMid@light,hiddenPauseMid@light,propsPause@light,dragTail@light" > "$R/webkit.log" 2>&1
echo "webkit exit $? at $(date '+%H:%M:%S')"
echo "chromium queued $(date '+%H:%M:%S')"
"$G" --timeout 25 -- "$D/tools/run.sh" "$P" chromium "$R/chromium.json" r5base,r5land \
    "pairColor@light,pairColor@dark,pairColor@light+slow,pairColor@light+reduce,slowPauseMid@light,hiddenPauseMid@light,hiddenPauseMid@dark,heldColor@light,propsPause@light,dragTail@light" > "$R/chromium.log" 2>&1
echo "chromium exit $? at $(date '+%H:%M:%S')"
