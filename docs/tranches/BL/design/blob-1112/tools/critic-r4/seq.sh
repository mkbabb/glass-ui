#!/usr/bin/env bash
# seq.sh: the round 4 critic's browser cells, one run at a time, each through the guard.
# Playwright WebKit first, under the machine-wide WebKit lock (queued early, since the
# lock is contended), then Chromium's default headless shell (the fall's own host: its
# WebGPU entry point has no adapter). A refusal or stop is logged and not retried.
set -u
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/blob-1112
G=$HOME/.claude/guard/guarded
P=$D/tools/critic-r4/probe-c4.mjs
R=$D/readings/critic-r4
LABELS=r4base,r4land

echo "webkit queued $(date '+%H:%M:%S')"
"$G" --exclusive webkit --timeout 20 -- "$D/tools/run.sh" "$P" webkit "$R/webkit.json" "$LABELS" \
    "mountPaused@light+fall,mountPaused@dark+fall,heldColor@light,heldColor@dark,slowPauseMid@light,hiddenPauseMid@light" > "$R/webkit.log" 2>&1
echo "webkit exit $? at $(date '+%H:%M:%S')"

echo "chromium queued $(date '+%H:%M:%S')"
"$G" --timeout 20 -- "$D/tools/run.sh" "$P" chromium "$R/chromium.json" "$LABELS" \
    "mountPaused@light,mountPaused@dark,heldColor@light,heldColor@dark,heldColor@light+reduce,slowPauseMid@light,hiddenPauseMid@light,hiddenPauseMid@dark" > "$R/chromium.log" 2>&1
echo "chromium exit $? at $(date '+%H:%M:%S')"
